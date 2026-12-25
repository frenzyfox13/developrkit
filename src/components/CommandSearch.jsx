// ============================================================================
// CommandSearch Modal (Ctrl+K / ⌘K) — DeveloprKit
// Unified global search across:
//   - All Navigation Sections (DIRECTORY_TABS)
//   - 30 Full Themes (STARTER_THEMES)          -> pill: Theme
//   - 50 Tailwind UI Blocks (UI_BLOCKS)         -> pill: UI Block
//   - 16 Curated Font Pairings (STARTER_PAIRINGS)-> pill: Font
//   - 12 Curated Color Palettes (CURATED_PALETTES)-> pill: Palette
//   - 35 Directory Sites (DIRECTORY_SITES)      -> pill: Directory (+ Open ↗)
//   - 13 AI Agent Skills (AGENT_SKILLS)         -> pill: AI Skill
//   - 10 Studio Tools & 11 Interactive Lab items -> pill: Tool / Lab
//   - 2 MIT Illustration Packs (unDraw / Fluent 3D) -> pill: Illustration
// Supports full ↑↓ / Enter / Esc keyboard navigation.
// ============================================================================

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  ArrowRight,
  ExternalLink,
  Compass,
  Sparkles,
  LayoutGrid,
  Type,
  Palette,
  Wrench,
  Bot,
  Cpu,
  AtSign,
  ArrowLeftRight,
  X,
} from 'lucide-react';
import { DIRECTORY_TABS } from '../data/tabs.js';
import { STARTER_THEMES } from '../data/themes.js';
import { UI_BLOCKS } from '../data/uiBlocks.js';
import { DIRECTORY_SITES } from '../data/directorySites.js';
import { AGENT_SKILLS } from '../data/agentSkills.js';
import { LAB_COMPONENTS } from '../data/labComponents.js';
import { OSS_ALTERNATIVES } from '../data/alternatives.js';
// import curatedXEntries from '../data/curatedX.json'; // Hidden with X Curated tab
import { STARTER_PAIRINGS } from '../galleries/FontPairingsGallery.jsx';
import { CURATED_PALETTES } from '../galleries/ColorPalettesGallery.jsx';

const RESOURCE_BADGE_STYLES = {
  Theme:
    'border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-900/60 dark:bg-violet-950/40 dark:text-violet-300',
  'UI Block':
    'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-900/60 dark:bg-sky-950/40 dark:text-sky-300',
  Font:
    'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-300',
  Palette:
    'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300',
  Directory:
    'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300',
  'AI Skill':
    'border-cyan-200 bg-cyan-50 text-cyan-700 dark:border-cyan-900/60 dark:bg-cyan-950/40 dark:text-cyan-300',
  Tool: 'border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-300',
  Lab: 'border-fuchsia-200 bg-fuchsia-50 text-fuchsia-700 dark:border-fuchsia-900/60 dark:bg-fuchsia-950/40 dark:text-fuchsia-300',
  'Curated X':
    'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-900/60 dark:bg-sky-950/40 dark:text-sky-300',
  Alternative:
    'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300',
  Illustration:
    'border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-900/60 dark:bg-orange-950/40 dark:text-orange-300',
};

const RESOURCE_ICONS = {
  Theme: Sparkles,
  'UI Block': LayoutGrid,
  Font: Type,
  Palette: Palette,
  Directory: Compass,
  'AI Skill': Bot,
  Tool: Wrench,
  Lab: Cpu,
  'Curated X': AtSign,
  Alternative: ArrowLeftRight,
  Illustration: Sparkles,
};

export default function CommandSearch({
  isOpen,
  activeTab,
  onClose,
  onOpenRadar,
  onSelectTab,
  onSelectResource,
}) {
  const [query, setQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const inputRef = useRef(null);

  // Filter sections by label, description, or keywords (including Live Radar drawer)
  const filteredTabs = useMemo(() => {
    const clean = query.trim().toLowerCase();
    const allSections = [
      ...DIRECTORY_TABS,
      {
        id: 'radar-drawer',
        label: 'Live Design Radar (Newsroom Drawer)',
        description:
          'WorldMonitor-style multi-stream news feed across GitHub UI, Show HN, Product Hunt, Codrops, CSS-Tricks & DEV.to.',
        keywords: [
          'radar',
          'news',
          'newsroom',
          'feed',
          'worldmonitor',
          'codrops',
          'css-tricks',
          'smashing',
          'product hunt',
          'show hn',
        ],
      },
    ];

    if (!clean) return allSections;

    return allSections.filter(
      (tab) =>
        tab.label.toLowerCase().includes(clean) ||
        tab.description.toLowerCase().includes(clean) ||
        tab.keywords.some((kw) => kw.includes(clean))
    );
  }, [query]);

  // Unified search across Themes, UI Blocks, Fonts, Palettes & Directory Sites
  const filteredResources = useMemo(() => {
    const clean = query.trim().toLowerCase();
    if (!clean) return [];

    const results = [];

    // 1. All 30 Full Themes (Themes 2.0)
    STARTER_THEMES.forEach((theme) => {
      const hay =
        `${theme.name} ${theme.industry || ''} ${theme.category} ${theme.mode} ${theme.tagline} ${theme.bestFor || ''} ${theme.fonts.heading} ${theme.fonts.body}`.toLowerCase();
      if (hay.includes(clean)) {
        results.push({
          id: `theme-${theme.id}`,
          kind: 'Theme',
          tabId: 'themes',
          searchValue: theme.name,
          title: theme.name,
          subtitle: `${theme.industry || theme.category} · ${theme.mode} · ${theme.fonts.heading}`,
        });
      }
    });

    // 2. All UI Blocks (Buttons, Loaders, Cards, Navbars, AI Chats, Auth, Testimonials & Sections)
    UI_BLOCKS.forEach((block) => {
      const hay =
        `${block.title} ${block.category} ${block.description}`.toLowerCase();
      if (hay.includes(clean)) {
        results.push({
          id: `block-${block.id}`,
          kind: 'UI Block',
          tabId: 'blocks',
          searchValue: block.title,
          title: block.title,
          subtitle: `${block.category} — ${block.description}`,
        });
      }
    });

    // 3. All 16 Curated Font Pairings
    STARTER_PAIRINGS.forEach((pair) => {
      const hay =
        `${pair.heading} ${pair.body} ${pair.vibe} ${pair.note}`.toLowerCase();
      if (hay.includes(clean)) {
        results.push({
          id: `font-${pair.id}`,
          kind: 'Font',
          tabId: 'fonts',
          searchValue: pair.heading,
          title: `${pair.heading} + ${pair.body}`,
          subtitle: `${pair.vibe} · ${pair.note}`,
        });
      }
    });

    // 4. All 12 Curated Color Palettes
    CURATED_PALETTES.forEach((palette) => {
      const hay =
        `${palette.name} ${palette.colors.join(' ')}`.toLowerCase();
      if (hay.includes(clean)) {
        results.push({
          id: `palette-${palette.id}`,
          kind: 'Palette',
          tabId: 'palettes',
          searchValue: palette.name,
          title: palette.name,
          subtitle: palette.colors.join(' · '),
        });
      }
    });

    // 5. All 35 Directory Sites
    DIRECTORY_SITES.forEach((site) => {
      const hay =
        `${site.name} ${site.category} ${site.description} ${site.url} ${site.tags.join(' ')} ${site.aiReady ? 'ai mcp' : ''}`.toLowerCase();
      if (hay.includes(clean)) {
        results.push({
          id: `dir-${site.id}`,
          kind: 'Directory',
          tabId: 'directory',
          searchValue: site.name,
          title: site.name,
          subtitle: `${site.category} · ${site.description}`,
          url: site.url,
          pricing: site.pricing,
          aiReady: site.aiReady,
        });
      }
    });

    // 6. All 19 AI Agent Skills (SKILL.md packs)
    AGENT_SKILLS.forEach((skill) => {
      const hay =
        `${skill.name} ${skill.domain || ''} ${skill.category} ${skill.source || ''} ${skill.summary} ${skill.tags.join(' ')} ${skill.compatibleWith.join(' ')}`.toLowerCase();
      if (hay.includes(clean)) {
        results.push({
          id: `skill-${skill.id}`,
          kind: 'AI Skill',
          tabId: 'skills',
          searchValue: skill.name,
          title: skill.name,
          subtitle: `${skill.domain || skill.category} · ${skill.summary}`,
        });
      }
    });

    // 7. Built-in Color & Theme Studio Tools
    [
      {
        id: 'tool-shades',
        title: 'Tailwind 50–950 Shade Generator',
        subtitle: 'Compute perceptual OKLCH & HSL 50–950 scales and export CSS / Tailwind config.',
        searchValue: 'shade',
      },
      {
        id: 'tool-contrast',
        title: 'WCAG 2.1 Contrast Checker',
        subtitle: 'Check AA/AAA contrast ratios with live preview and one-click Auto-Fix.',
        searchValue: 'contrast',
      },
      {
        id: 'tool-mesh',
        title: 'Mesh Gradient & 16 CSS Pattern Craft Presets',
        subtitle: 'Create mesh gradients with SVG noise or browse 16 CSS/Tailwind background patterns.',
        searchValue: 'mesh gradient pattern',
      },
      {
        id: 'tool-wave',
        title: 'SVG Wave & Section Divider Generator',
        subtitle: 'Build multi-layer cubic-bezier SVG section waves and export JSX/SVG.',
        searchValue: 'wave divider',
      },
      {
        id: 'tool-clamp',
        title: 'CSS clamp() Fluid Calculator',
        subtitle: 'Calculate responsive fluid px/rem typography with Tailwind clamp output.',
        searchValue: 'clamp fluid',
      },
      {
        id: 'tool-bezier',
        title: 'Cubic-Bezier Easing Studio',
        subtitle: 'Edit easing curves visually and compare transitions against linear.',
        searchValue: 'bezier easing',
      },
      {
        id: 'tool-og',
        title: 'OG Image (1200×630) & Social Card Maker',
        subtitle: 'Design 1200×630 OpenGraph / Twitter cards on canvas and export PNG + <meta> tags.',
        searchValue: 'og opengraph social',
      },
      {
        id: 'tool-favicon',
        title: 'Instant Favicon Maker',
        subtitle: 'Create SVG and 32×32 PNG favicons with live 16px/32px/64px previews.',
        searchValue: 'favicon',
      },
      {
        id: 'tool-mocks',
        title: 'SVG Avatar Pack & SaaS Mock Data Studio',
        subtitle: 'Generate deterministic SVG avatars (zero broken URLs) and JSON/TypeScript mock datasets.',
        searchValue: 'mock avatar',
      },
    ].forEach((tool) => {
      if (`${tool.title} ${tool.subtitle}`.toLowerCase().includes(clean)) {
        results.push({
          id: tool.id,
          kind: 'Tool',
          tabId: 'tools',
          searchValue: tool.searchValue,
          title: tool.title,
          subtitle: tool.subtitle,
        });
      }
    });

    // 8. Interactive Lab (WebGL/3D & Motion Playground)
    LAB_COMPONENTS.forEach((item) => {
      const hay =
        `${item.name} ${item.category} ${item.description} webgl 3d shader`.toLowerCase();
      if (hay.includes(clean)) {
        results.push({
          id: `lab-${item.id}`,
          kind: 'Lab',
          tabId: 'lab',
          searchValue: item.name,
          title: item.name,
          subtitle: `${item.category} · ${item.description}`,
        });
      }
    });

    // 9. Curated from X (temporarily hidden until direct X post links are added)
    // curatedXEntries.forEach((entry) => {
    //   const hay =
    //     `${entry.title} @${entry.creatorHandle} ${entry.category} ${(entry.tags || []).join(' ')}`.toLowerCase();
    //   if (hay.includes(clean)) {
    //     results.push({
    //       id: `curated-x-${entry.id}`,
    //       kind: 'Curated X',
    //       tabId: 'curated-x',
    //       searchValue: entry.creatorHandle,
    //       title: entry.title,
    //       subtitle: `@${entry.creatorHandle} · ${entry.category}`,
    //       url: entry.xPostUrl,
    //     });
    //   }
    // });

    // 9b. Open-Source Alternatives (Paid -> OSS)
    OSS_ALTERNATIVES.forEach((alt) => {
      const hay =
        `${alt.paidName} ${alt.ossName} ${alt.license} ${alt.category} ${alt.whySwitch} open source alternative`.toLowerCase();
      if (hay.includes(clean)) {
        results.push({
          id: `alt-${alt.slug}`,
          kind: 'Alternative',
          tabId: 'alternatives',
          searchValue: alt.ossName,
          title: `${alt.paidName} → ${alt.ossName}`,
          subtitle: `${alt.category} · ${alt.license} · ${alt.whySwitch}`,
          url: alt.ossUrl,
        });
      }
    });

    // 10. Illustrations & 3D Assets inside SVG Icons tab
    [
      {
        id: 'illus-undraw',
        title: 'unDraw Full Scenes (MIT)',
        subtitle: 'Illustrations · Open-source SVG scenes with live brand color picker & JSX export.',
        searchValue: 'undraw illustration',
        extra: 'undraw illustration scene svg brand color vector',
      },
      {
        id: 'illus-soft3d',
        title: 'Soft 3D Icons (1,000 MIT)',
        subtitle: 'Illustrations · Multicolor gradient soft 3D SVGs from withicons via jsDelivr.',
        searchValue: 'soft 3d',
        extra: 'soft3d soft 3d withicons gradient svg',
      },
      {
        id: 'illus-clay',
        title: 'Clay 3D Icons (1,000 MIT)',
        subtitle: 'Illustrations · Tactile clay-style 3D SVGs from withicons via jsDelivr.',
        searchValue: 'clay 3d',
        extra: 'clay 3d withicons tactile svg',
      },
      {
        id: 'illus-3d',
        title: '3D Fluent Objects (Microsoft MIT)',
        subtitle: 'Illustrations · High-res 3D PNG objects with PNG download, CDN URL & <img> JSX.',
        searchValue: '3d fluent',
        extra: '3d illustration fluent object png',
      },
    ].forEach((illus) => {
      if (`${illus.title} ${illus.subtitle} ${illus.extra}`.toLowerCase().includes(clean)) {
        results.push({
          id: illus.id,
          kind: 'Illustration',
          tabId: 'icons',
          searchValue: illus.searchValue,
          title: illus.title,
          subtitle: illus.subtitle,
        });
      }
    });

    return results.slice(0, 20);
  }, [query]);

  // Combined flat list for ↑↓ / Enter keyboard navigation
  const combinedResults = useMemo(() => {
    const tabEntries = filteredTabs.map((tab) => ({ type: 'tab', item: tab }));
    const resEntries = filteredResources.map((res) => ({
      type: 'resource',
      item: res,
    }));
    return [...tabEntries, ...resEntries];
  }, [filteredTabs, filteredResources]);

  // Reset query and focus input whenever modal opens
  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setHighlightedIndex(0);

    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 10);

    return () => clearTimeout(timer);
  }, [isOpen]);

  // Keep highlighted index in bounds as results change
  useEffect(() => {
    if (highlightedIndex >= combinedResults.length) {
      setHighlightedIndex(0);
    }
  }, [combinedResults.length, highlightedIndex]);

  const activateEntry = (entry) => {
    if (!entry) return;
    if (entry.type === 'tab') {
      if (entry.item.id === 'radar-drawer') {
        if (onOpenRadar) onOpenRadar();
      } else {
        onSelectTab(entry.item.id);
      }
    } else if (entry.type === 'resource') {
      if (onSelectResource) {
        onSelectResource(entry.item.tabId, entry.item.searchValue);
      } else {
        onSelectTab(entry.item.tabId);
      }
    }
    onClose();
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }

    if (combinedResults.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHighlightedIndex((prev) => (prev + 1) % combinedResults.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlightedIndex(
        (prev) => (prev - 1 + combinedResults.length) % combinedResults.length
      );
    } else if (event.key === 'Enter') {
      event.preventDefault();
      activateEntry(combinedResults[highlightedIndex]);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-zinc-950/50 px-4 pt-16 backdrop-blur-sm sm:pt-20"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Quick command search"
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
        onClick={(event) => event.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* ------------------------------------------------------------------
            Search Input Row
           ------------------------------------------------------------------ */}
        <div className="flex items-center gap-2.5 border-b border-zinc-200 px-3.5 py-3 dark:border-zinc-800">
          <Search className="h-4 w-4 shrink-0 text-zinc-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search themes, blocks, fonts, palettes, or directory sites..."
            className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none dark:text-zinc-100 dark:placeholder:text-zinc-500"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-zinc-200 p-1 text-zinc-400 transition-colors hover:text-zinc-700 dark:border-zinc-800 dark:hover:text-zinc-200"
            aria-label="Close search"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* ------------------------------------------------------------------
            Matching Sections + Unified Resource Results
           ------------------------------------------------------------------ */}
        <div className="max-h-96 overflow-y-auto p-2">
          {combinedResults.length === 0 ? (
            <div className="px-3 py-6 text-center text-xs text-zinc-500 dark:text-zinc-400">
              No resources match &ldquo;{query}&rdquo;. Try Linear, Bento, Playfair, Mobbin, or MCP.
            </div>
          ) : (
            <div className="space-y-3">
              {filteredTabs.length > 0 && (
                <div>
                  <div className="px-2 pb-1.5 pt-1 text-[11px] font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    Jump to Section
                  </div>
                  <ul className="space-y-1">
                    {filteredTabs.map((tab, index) => {
                      const isHighlighted = index === highlightedIndex;
                      const isCurrent = tab.id === activeTab;

                      return (
                        <li key={tab.id}>
                          <button
                            type="button"
                            onMouseEnter={() => setHighlightedIndex(index)}
                            onClick={() =>
                              activateEntry({ type: 'tab', item: tab })
                            }
                            className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left transition-colors ${
                              isHighlighted
                                ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100'
                                : 'text-zinc-700 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-900/60'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-semibold">
                                  {tab.label}
                                </span>
                                {isCurrent && (
                                  <span className="rounded border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
                                    Active
                                  </span>
                                )}
                              </div>
                              <p className="mt-0.5 truncate text-xs text-zinc-500 dark:text-zinc-400">
                                {tab.description}
                              </p>
                            </div>
                            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {filteredResources.length > 0 && (
                <div>
                  <div className="px-2 pb-1.5 pt-1 text-[11px] font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    Matching Resources ({filteredResources.length})
                  </div>
                  <ul className="space-y-1">
                    {filteredResources.map((res, resIdx) => {
                      const combinedIdx = filteredTabs.length + resIdx;
                      const isHighlighted = combinedIdx === highlightedIndex;
                      const Icon = RESOURCE_ICONS[res.kind] || Sparkles;
                      const pillStyle =
                        RESOURCE_BADGE_STYLES[res.kind] ||
                        RESOURCE_BADGE_STYLES.Theme;

                      return (
                        <li key={res.id}>
                          <div
                            onMouseEnter={() => setHighlightedIndex(combinedIdx)}
                            className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2 transition-colors ${
                              isHighlighted
                                ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100'
                                : 'text-zinc-700 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-900/60'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() =>
                                activateEntry({ type: 'resource', item: res })
                              }
                              className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                            >
                              <Icon className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span className="truncate text-xs font-semibold">
                                    {res.title}
                                  </span>
                                  <span
                                    className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-medium ${pillStyle}`}
                                  >
                                    {res.kind}
                                  </span>
                                  {res.aiReady && (
                                    <span className="rounded border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
                                      AI/MCP
                                    </span>
                                  )}
                                </div>
                                <p className="mt-0.5 truncate text-xs text-zinc-500 dark:text-zinc-400">
                                  {res.subtitle}
                                </p>
                              </div>
                            </button>

                            {res.url ? (
                              <a
                                href={res.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(event) => event.stopPropagation()}
                                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-500 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
                                title={`Open ${res.title} in new tab`}
                                aria-label={`Open ${res.title} in new tab`}
                              >
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                            ) : (
                              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        {/* ------------------------------------------------------------------
            Keyboard Shortcut Footer Hints
           ------------------------------------------------------------------ */}
        <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-50/70 px-3.5 py-2 text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400">
          <span>Use ↑↓ to move, Enter to jump</span>
          <span className="font-mono">Esc to close</span>
        </div>
      </div>
    </div>
  );
}
