#!/usr/bin/env python3
"""
============================================================================
Multi-Site Live Design & Tool Radar Sync — DeveloprKit (Chunk 6)
Uses ONLY the Python 3 standard library (zero pip installs required).

Fetches 10-15 recent items from 7 trusted web & UI communities:
  1. Codrops RSS
  2. CSS-Tricks RSS
  3. Smashing Magazine RSS
  4. Product Hunt RSS/Atom
  5. DEV.to CSS/Design API
  6. Hacker News Show HN API
  7. GitHub Trending Tailwind / UI Component Repos API

Normalizes, strips HTML, deduplicates by URL, sorts newest-first, and writes:
  public/live-feed.json

Customize feed URLs, timeouts, or item caps in the constants below.
============================================================================
"""

from __future__ import annotations

import hashlib
import html
import json
import re
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from pathlib import Path

USER_AGENT = "DeveloprKit-Radar/1.0 (+https://github.com/frenzyfox13/developrkit)"
REQUEST_TIMEOUT = 15
ITEMS_PER_SOURCE = 15
SUMMARY_MAX_LEN = 140

# Exclude off-theme launches (crypto proofs, Linux desktop apps, invoices, etc.)
EXCLUDED_TOPIC_PATTERNS = re.compile(
    r"\b("
    r"crypto|zk-?proof|zero-?knowledge|blockchain|solidity|web3|defi|nft|tokenomics|"
    r"bitcoin|ethereum|solana|wallet|smart contract|"
    r"linux desktop|gnome|kde|hyprland|wayland|arch linux|nixos|systemd|kernel|"
    r"invoice matching|accounts payable|erp|tax return|bookkeeping|payroll|"
    r"bible study|cricket|elf64|c11|gridfinity|3d print|garmin|mutation testing|"
    r"tree of life|archaeon|humanoid"
    r")\b",
    re.IGNORECASE,
)


def is_on_theme(item: dict) -> bool:
    """Keep Live Radar focused on UI, web design, CSS, motion, and dev tools."""
    haystack = f"{item.get('title', '')} {item.get('summary', '')}"
    return not EXCLUDED_TOPIC_PATTERNS.search(haystack)

ROOT_DIR = Path(__file__).resolve().parent.parent
OUTPUT_PATH = ROOT_DIR / "public" / "live-feed.json"

RSS_SOURCES = [
    {
        "source": "Codrops",
        "tag": "UI & Motion",
        "url": "https://tympanus.net/codrops/feed/",
    },
    {
        "source": "CSS-Tricks",
        "tag": "CSS",
        "url": "https://css-tricks.com/feed/",
    },
    {
        "source": "Smashing",
        "tag": "Design & UX",
        "url": "https://www.smashingmagazine.com/feed/",
    },
    {
        "source": "Product Hunt",
        "tag": "Launch",
        "url": "https://www.producthunt.com/feed",
    },
]

DEVTO_URL = f"https://dev.to/api/articles?tag=css&per_page={ITEMS_PER_SOURCE}"
SHOW_HN_URL = (
    f"https://hn.algolia.com/api/v1/search_by_date?tags=show_hn&hitsPerPage={ITEMS_PER_SOURCE}"
)
GITHUB_URL = (
    "https://api.github.com/search/repositories?"
    + urllib.parse.urlencode(
        {
            "q": "topic:tailwindcss stars:>300",
            "sort": "updated",
            "per_page": ITEMS_PER_SOURCE,
        }
    )
)


# ============================================================================
# Text, Date & HTTP Helpers
# ============================================================================

def clean_summary(raw_text: str, max_len: int = SUMMARY_MAX_LEN) -> str:
    """Strip HTML tags, decode entities, collapse whitespace, and cap length."""
    if not raw_text:
        return ""
    unescaped = html.unescape(raw_text)
    without_tags = re.sub(r"<[^>]+>", " ", unescaped)
    collapsed = re.sub(r"\s+", " ", without_tags).strip()
    if len(collapsed) <= max_len:
        return collapsed
    return collapsed[: max_len - 3].rstrip() + "..."


def clean_title(raw_title: str) -> str:
    """Decode HTML entities and normalize whitespace in titles."""
    if not raw_title:
        return "Untitled"
    return re.sub(r"\s+", " ", html.unescape(raw_title)).strip()


def normalize_date(raw_date: str) -> str:
    """Parse RFC 2822 or ISO 8601 date strings into UTC ISO-8601 format."""
    if not raw_date:
        return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

    text = raw_date.strip()

    # Try ISO 8601 first (handles trailing Z and timezone offsets)
    try:
        iso_candidate = text[:-1] + "+00:00" if text.endswith("Z") else text
        dt = datetime.fromisoformat(iso_candidate)
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        return dt.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    except ValueError:
        pass

    # Try RFC 2822 (standard RSS pubDate)
    try:
        dt = parsedate_to_datetime(text)
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        return dt.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    except (TypeError, ValueError):
        return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def make_id(url: str) -> str:
    """Create a short deterministic item ID from its canonical URL."""
    return hashlib.sha1(url.encode("utf-8")).hexdigest()[:12]


def fetch_bytes(url: str, accept: str = "*/*") -> bytes:
    """Fetch a remote URL with clean User-Agent and timeout."""
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": USER_AGENT,
            "Accept": accept,
        },
    )
    with urllib.request.urlopen(req, timeout=REQUEST_TIMEOUT) as response:
        return response.read()


def make_item(title: str, url: str, source: str, tag: str, date_str: str, summary: str) -> dict:
    """Normalize a feed entry into DeveloprKit's live-feed schema."""
    clean_url = url.strip()
    return {
        "id": make_id(clean_url),
        "title": clean_title(title),
        "url": clean_url,
        "source": source,
        "tag": tag,
        "date": normalize_date(date_str),
        "summary": clean_summary(summary),
    }


# ============================================================================
# Per-Source Fetchers (Each safely isolated so one failure never halts sync)
# ============================================================================

def _find_text(element: ET.Element, tag_names: list[str]) -> str:
    """Find text across plain XML or namespaced Atom child tags."""
    for child in element:
        local_name = child.tag.split("}")[-1].lower()
        if local_name in tag_names and child.text:
            return child.text.strip()
    return ""


def _find_atom_link(element: ET.Element) -> str:
    """Extract href from Atom <link> tags or text from RSS <link> tags."""
    for child in element:
        local_name = child.tag.split("}")[-1].lower()
        if local_name == "link":
            href = child.attrib.get("href", "").strip()
            rel = child.attrib.get("rel", "alternate").strip()
            if href and rel in ("alternate", ""):
                return href
            if child.text and child.text.strip():
                return child.text.strip()
    return ""


def fetch_rss_or_atom(source_cfg: dict) -> list[dict]:
    """Fetch and parse an RSS 2.0 or Atom feed."""
    items: list[dict] = []
    raw = fetch_bytes(
        source_cfg["url"],
        accept="application/rss+xml, application/atom+xml, application/xml, text/xml",
    )
    root = ET.fromstring(raw)

    # Collect either RSS <item> elements or Atom <entry> elements
    entries = [
        el
        for el in root.iter()
        if el.tag.split("}")[-1].lower() in ("item", "entry")
    ]

    for entry in entries[:ITEMS_PER_SOURCE]:
        title = _find_text(entry, ["title"])
        link = _find_atom_link(entry)
        if not link:
            continue
        pub_date = _find_text(entry, ["pubdate", "published", "updated", "date"])
        summary = _find_text(entry, ["description", "summary", "content"])
        items.append(
            make_item(
                title=title,
                url=link,
                source=source_cfg["source"],
                tag=source_cfg["tag"],
                date_str=pub_date,
                summary=summary,
            )
        )

    return items


def fetch_devto() -> list[dict]:
    """Fetch recent CSS/UI articles from the DEV.to public JSON API."""
    raw = fetch_bytes(DEVTO_URL, accept="application/json")
    data = json.loads(raw.decode("utf-8"))
    items: list[dict] = []

    for article in data[:ITEMS_PER_SOURCE]:
        url = article.get("url")
        if not url:
            continue
        tags = article.get("tag_list") or []
        tag = f"#{tags[0]}" if isinstance(tags, list) and tags else "CSS"
        items.append(
            make_item(
                title=article.get("title", ""),
                url=url,
                source="DEV.to",
                tag=tag,
                date_str=article.get("published_at", ""),
                summary=article.get("description", ""),
            )
        )

    return items


def fetch_show_hn() -> list[dict]:
    """Fetch recent Show HN launches from the Algolia Hacker News API."""
    raw = fetch_bytes(SHOW_HN_URL, accept="application/json")
    data = json.loads(raw.decode("utf-8"))
    hits = data.get("hits", [])
    items: list[dict] = []

    for hit in hits[:ITEMS_PER_SOURCE]:
        object_id = hit.get("objectID", "")
        url = hit.get("url") or (
            f"https://news.ycombinator.com/item?id={object_id}" if object_id else ""
        )
        if not url:
            continue
        title = hit.get("title", "").replace("Show HN:", "").strip() or hit.get("title", "")
        points = hit.get("points") or 0
        summary = hit.get("story_text") or f"Show HN launch with {points} points on Hacker News."
        items.append(
            make_item(
                title=title,
                url=url,
                source="Show HN",
                tag="Launch",
                date_str=hit.get("created_at", ""),
                summary=summary,
            )
        )

    return items


def fetch_github_ui() -> list[dict]:
    """Fetch recently updated popular Tailwind & UI component GitHub repos."""
    raw = fetch_bytes(GITHUB_URL, accept="application/vnd.github+json")
    data = json.loads(raw.decode("utf-8"))
    repos = data.get("items", [])
    items: list[dict] = []

    for repo in repos[:ITEMS_PER_SOURCE]:
        url = repo.get("html_url")
        if not url:
            continue
        stars = repo.get("stargazers_count", 0)
        tag = f"★ {stars:,}" if stars else "Open Source"
        items.append(
            make_item(
                title=repo.get("full_name", repo.get("name", "")),
                url=url,
                source="GitHub UI",
                tag=tag,
                date_str=repo.get("updated_at", ""),
                summary=repo.get("description") or "Open-source Tailwind CSS & UI repository.",
            )
        )

    return items


# ============================================================================
# Main Orchestrator
# ============================================================================

def main() -> None:
    collected: list[dict] = []

    for cfg in RSS_SOURCES:
        try:
            batch = fetch_rss_or_atom(cfg)
            collected.extend(batch)
            print(f"[OK] {cfg['source']}: {len(batch)} items")
        except Exception as exc:  # noqa: BLE001 - isolate per-source network errors
            print(f"[WARN] {cfg['source']} failed: {exc}")

    api_fetchers = [
        ("DEV.to", fetch_devto),
        ("Show HN", fetch_show_hn),
        ("GitHub UI", fetch_github_ui),
    ]

    for name, fetcher in api_fetchers:
        try:
            batch = fetcher()
            collected.extend(batch)
            print(f"[OK] {name}: {len(batch)} items")
        except Exception as exc:  # noqa: BLE001 - isolate per-source network errors
            print(f"[WARN] {name} failed: {exc}")

    # Filter out off-theme entries & deduplicate by URL while preserving newest
    deduped_by_url: dict[str, dict] = {}
    skipped_off_theme = 0
    for item in collected:
        if not is_on_theme(item):
            skipped_off_theme += 1
            continue
        url = item["url"]
        if url not in deduped_by_url:
            deduped_by_url[url] = item

    print(f"[FILTER] Skipped {skipped_off_theme} off-theme items")

    sorted_items = sorted(
        deduped_by_url.values(),
        key=lambda entry: entry["date"],
        reverse=True,
    )

    payload = {
        "updatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "count": len(sorted_items),
        "items": sorted_items,
    }

    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT_PATH.write_text(
        json.dumps(payload, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )
    print(f"Wrote {len(sorted_items)} unique items to {OUTPUT_PATH}")


if __name__ == "__main__":
    main()
