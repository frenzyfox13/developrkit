// ============================================================================
// Static SEO Prerender & Sitemap Generator — DeveloprKit
// Pure Node ESM (zero extra dependencies). Runs right after `vite build`:
//   node scripts/build_registry.mjs && vite build && node scripts/prerender_seo.mjs
//
// Reads freshly built dist/index.html and writes crawlable static HTML pages:
//   - dist/alternatives/<slug>/index.html  (24 swaps + 3 Starter Stacks)
//   - dist/themes/<slug>/index.html        (30 full themes)
//   - dist/skills/<slug>/index.html        (23 AI skills)
//   - dist/lab/<slug>/index.html           (25 Lab components)
// Also emits dist/sitemap.xml containing the homepage + every generated URL.
// ============================================================================

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { OSS_ALTERNATIVES, STARTER_STACKS } from '../src/data/alternatives.js';
import { STARTER_THEMES } from '../src/data/themes.js';
import { AGENT_SKILLS } from '../src/data/agentSkills.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const DIST_INDEX_PATH = path.join(DIST_DIR, 'index.html');
const DIST_SITEMAP_PATH = path.join(DIST_DIR, 'sitemap.xml');
const REGISTRY_JSON_PATH = path.join(ROOT_DIR, 'public', 'r', 'registry.json');

const SITE_URL = 'https://developrkit.netlify.app';
const TODAY = new Date().toISOString().slice(0, 10);

/** Escape special characters for safe HTML text & attribute values. */
function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Escape closing script sequences safely inside JSON-LD script tags. */
function safeJsonLd(obj) {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

/** Trim description cleanly to ~140-160 characters without cutting mid-word. */
function clampDescription(text, maxLen = 158) {
  const clean = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > 100 ? sliced.slice(0, lastSpace) : sliced).trim()}…`;
}

/** Build the ordered list of every page to pre-render. */
function collectSeoPages(labItems) {
  const pages = [];

  // 1. Open-Source Alternatives (24 Paid -> OSS swaps)
  for (const item of OSS_ALTERNATIVES) {
    const slug = item.slug;
    const title = `Best Open-Source ${item.paidName} Alternative (${item.ossName}) — 2026 | DeveloprKit`;
    const description = clampDescription(
      `${item.ossName} is a free, open-source (${item.license}) alternative to ${item.paidName}. ${item.whySwitch}`
    );
    pages.push({
      section: 'alternatives',
      slug,
      path: `/alternatives/${slug}`,
      priority: '0.9',
      title,
      description,
      heading: `${item.ossName} — Open-Source ${item.paidName} Alternative`,
      summary: item.whySwitch,
      metaLine: `${item.category} · ${item.license}${item.language ? ` · ${item.language}` : ''}${item.selfHostable ? ' · Self-hostable' : ''}`,
      externalUrl: item.ossUrl,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: item.ossName,
        applicationCategory: item.category,
        operatingSystem: 'Web, Cross-platform',
        license: item.license,
        url: `${SITE_URL}/alternatives/${slug}`,
        description,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
    });
  }

  // 2. Starter Stacks (3 curated alternative recipes)
  for (const stack of STARTER_STACKS) {
    const slug = stack.slug;
    const title = `${stack.title} — Free Open-Source Stack | DeveloprKit`;
    const description = clampDescription(
      `${stack.subtitle}. ${stack.outcome}`
    );
    pages.push({
      section: 'alternatives',
      slug,
      path: `/alternatives/${slug}`,
      priority: '0.8',
      title,
      description,
      heading: stack.title,
      summary: `${stack.subtitle}. ${stack.outcome}`,
      metaLine: `Open-Source Starter Stack · ${stack.items.length} curated swaps`,
      externalUrl: `${SITE_URL}/alternatives/${slug}`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: title,
        url: `${SITE_URL}/alternatives/${slug}`,
        description,
      },
    });
  }

  // 3. Full Themes (30 DESIGN.md + CSS Vars themes)
  for (const theme of STARTER_THEMES) {
    const slug = theme.id;
    const title = `${theme.name} — Free UI Theme (DESIGN.md + CSS Vars) | DeveloprKit`;
    const description = clampDescription(
      `${theme.tagline || `${theme.name} ${theme.mode} UI design system`} Copy DESIGN.md, SKILL.md, Tailwind v4 tokens, and CSS variables free.`
    );
    pages.push({
      section: 'themes',
      slug,
      path: `/themes/${slug}`,
      priority: '0.8',
      title,
      description,
      heading: `${theme.name} UI Theme`,
      summary:
        theme.tagline ||
        `Ready-to-copy ${theme.mode} design system for ${theme.industry || theme.category} apps.`,
      metaLine: `${theme.industry || theme.category} · ${theme.mode} mode · DESIGN.md + CSS Vars`,
      externalUrl: `${SITE_URL}/themes/${slug}`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: title,
        url: `${SITE_URL}/themes/${slug}`,
        description,
      },
    });
  }

  // 4. AI Skills (23 SKILL.md packs)
  for (const skill of AGENT_SKILLS) {
    const slug = skill.id;
    const title = `${skill.name} — AI Frontend Skill (SKILL.md) | DeveloprKit`;
    const description = clampDescription(
      `${skill.summary} Install via CLI or copy SKILL.md for Cursor, Claude Code, Codex, and Antigravity.`
    );
    pages.push({
      section: 'skills',
      slug,
      path: `/skills/${slug}`,
      priority: '0.8',
      title,
      description,
      heading: skill.name,
      summary: skill.summary,
      metaLine: `${skill.domain || skill.category} · AI Agent Skill (SKILL.md)`,
      externalUrl: `${SITE_URL}/skills/${slug}`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: title,
        url: `${SITE_URL}/skills/${slug}`,
        description,
      },
    });
  }

  // 5. Interactive Lab Components (25 React + Tailwind components from public/r/registry.json)
  for (const comp of labItems) {
    const slug = comp.name;
    const titleName = comp.title || comp.name;
    const title = `${titleName} — Interactive React & Tailwind Component | DeveloprKit`;
    const description = clampDescription(
      `${comp.description} Copy zero-dependency React JSX or install via shadcn CLI from DeveloprKit.`
    );
    pages.push({
      section: 'lab',
      slug,
      path: `/lab/${slug}`,
      priority: '0.8',
      title,
      description,
      heading: titleName,
      summary: comp.description,
      metaLine: 'Interactive Lab · MIT · React + Tailwind',
      externalUrl: `${SITE_URL}/lab/${slug}`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: titleName,
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Web',
        license: 'MIT',
        url: `${SITE_URL}/lab/${slug}`,
        description,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
    });
  }

  return pages;
}

/** Replace title, meta description, OG/Twitter tags, canonical, JSON-LD & fallback root HTML. */
function renderPageHtml(templateHtml, page) {
  const canonicalUrl = `${SITE_URL}${page.path}`;
  const safeTitle = escapeHtml(page.title);
  const safeDesc = escapeHtml(page.description);
  const safeCanonical = escapeHtml(canonicalUrl);

  let html = templateHtml;

  // Replace <title>
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);

  // Replace <meta name="description">
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${safeDesc}" />`
  );

  // Replace OG & Twitter tags cleanly (remove existing ones we override first)
  html = html.replace(
    /<meta\s+property="og:(title|description|url|type)"[\s\S]*?\/>/gi,
    ''
  );
  html = html.replace(
    /<meta\s+name="twitter:(title|description|card)"[\s\S]*?\/>/gi,
    ''
  );
  html = html.replace(/<link\s+rel="canonical"[\s\S]*?\/>/gi, '');

  const seoHeadBlock = [
    `    <link rel="canonical" href="${safeCanonical}" />`,
    `    <meta property="og:type" content="website" />`,
    `    <meta property="og:url" content="${safeCanonical}" />`,
    `    <meta property="og:title" content="${safeTitle}" />`,
    `    <meta property="og:description" content="${safeDesc}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${safeTitle}" />`,
    `    <meta name="twitter:description" content="${safeDesc}" />`,
    `    <script type="application/ld+json">${safeJsonLd(page.jsonLd)}</script>`,
  ].join('\n');

  html = html.replace('</head>', `${seoHeadBlock}\n  </head>`);

  // Semantic fallback inside <div id="root"> so crawlers read real content without JS
  const fallbackHtml = `<div id="root"><main style="max-width:720px;margin:64px auto;padding:0 24px;font-family:Inter,system-ui,sans-serif;line-height:1.6;"><h1>${escapeHtml(page.heading)}</h1><p>${escapeHtml(page.summary)}</p><p style="font-size:13px;color:#52525b;">${escapeHtml(page.metaLine)}</p><p><a href="${safeCanonical}">Open in DeveloprKit</a></p></main></div>`;
  html = html.replace('<div id="root"></div>', fallbackHtml);

  return html;
}

/** Build a clean, valid XML sitemap for Google Search Console & crawlers. */
function buildSitemapXml(pages) {
  const urls = [
    { loc: `${SITE_URL}/`, priority: '1.0', lastmod: TODAY },
    ...pages.map((page) => ({
      loc: `${SITE_URL}${page.path}`,
      priority: page.priority,
      lastmod: TODAY,
    })),
  ];

  const entries = urls
    .map(
      (u) =>
        `  <url>\n    <loc>${escapeHtml(u.loc)}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}

async function main() {
  const templateHtml = await fs.readFile(DIST_INDEX_PATH, 'utf8');
  const registry = JSON.parse(await fs.readFile(REGISTRY_JSON_PATH, 'utf8'));
  const labItems = (registry.items || []).filter((item) => item.type === 'registry:ui');
  const pages = collectSeoPages(labItems);

  for (const page of pages) {
    const outDir = path.join(DIST_DIR, page.section, page.slug);
    await fs.mkdir(outDir, { recursive: true });
    const rendered = renderPageHtml(templateHtml, page);
    await fs.writeFile(path.join(outDir, 'index.html'), rendered, 'utf8');
  }

  const sitemapXml = buildSitemapXml(pages);
  await fs.writeFile(DIST_SITEMAP_PATH, sitemapXml, 'utf8');

  console.log(
    `[prerender_seo] Generated ${pages.length} static SEO pages (${OSS_ALTERNATIVES.length} alternatives + ${STARTER_STACKS.length} stacks + ${STARTER_THEMES.length} themes + ${AGENT_SKILLS.length} skills + ${labItems.length} lab) + dist/sitemap.xml (${pages.length + 1} URLs)`
  );
}

main().catch((error) => {
  console.error('[prerender_seo] Failed:', error);
  process.exit(1);
});

