// ============================================================================
// Navigation Tabs Registry — DeveloprKit
// Single source of truth for the 6 main resource tabs and Ctrl+K search items.
// Add, rename, or reorder gallery tabs here and both App.jsx and
// CommandSearch.jsx will automatically stay in sync.
// ============================================================================

export const DIRECTORY_TABS = [
  {
    id: 'palettes',
    label: 'Color Palettes',
    chunk: 'Chunk 2',
    description: '1,000 MIT color palettes previewed live on mini UI cards with CSS & AI prompt copy.',
    sourceLabel: 'nice-color-palettes (MIT)',
    keywords: ['color', 'palette', 'swatch', 'theme', 'hex', 'css'],
  },
  {
    id: 'fonts',
    label: 'Font Pairings',
    chunk: 'Chunk 3',
    description: 'Curated Google Fonts heading + body pairings with live preview and instant CSS copy.',
    sourceLabel: 'Google Fonts Index (MIT)',
    keywords: ['font', 'typography', 'pairing', 'google fonts', 'type', 'heading'],
  },
  {
    id: 'icons',
    label: 'SVG Icons',
    chunk: 'Chunk 4',
    description: '1,500+ crisp Lucide icons with instant search, SVG copy, and React JSX copy.',
    sourceLabel: '@iconify-json/lucide (ISC)',
    keywords: ['icon', 'svg', 'lucide', 'jsx', 'vector', 'ui'],
  },
  {
    id: 'blocks',
    label: 'UI Blocks',
    chunk: 'Chunk 5',
    description: 'Ready-made clean Tailwind UI sections and components built for fast copy-paste.',
    sourceLabel: 'Curated MIT Blocks',
    keywords: ['block', 'component', 'card', 'hero', 'navbar', 'tailwind'],
  },
  {
    id: 'themes',
    label: 'Full Themes',
    chunk: 'Chunk 5',
    description: 'Complete DESIGN.md theme blueprints with tokens, spacing, and typography rules.',
    sourceLabel: 'DESIGN.md Blueprints',
    keywords: ['theme', 'design.md', 'system', 'tokens', 'dark', 'light'],
  },
  {
    id: 'radar',
    label: 'Live Radar',
    chunk: 'Chunk 6',
    description: 'Fresh design & frontend releases aggregated every 12h from 7 trusted web feeds.',
    sourceLabel: 'public/live-feed.json',
    keywords: ['radar', 'news', 'feed', 'codrops', 'css-tricks', 'github', 'trending'],
  },
  {
    id: 'directory',
    label: 'Directory',
    chunk: 'Chunk 7',
    description: '35 curated design, UI component, icon, inspiration, and AI/MCP resource sites.',
    sourceLabel: 'src/data/directorySites.js',
    keywords: ['directory', 'sites', 'components', 'mcp', 'ai', 'inspiration', 'mobbin', '21st'],
  },
  {
    id: 'skills',
    label: 'AI Skills',
    chunk: 'Skills',
    description: '10 ready-made SKILL.md rules for Cursor, Claude Code, Antigravity & Codex + skill hubs.',
    sourceLabel: 'src/data/agentSkills.js',
    keywords: ['ai', 'skills', 'skill.md', 'cursor', 'claude', 'antigravity', 'codex', 'anti-slop', 'tailwind', 'bento', 'a11y'],
  },
  {
    id: 'tools',
    label: 'Tools',
    chunk: 'Studio',
    description: '10 browser-local studios: shades, WCAG contrast, mesh/waves, clamp(), bezier, JSON->TS, regex, JWT & OG/Favicon.',
    sourceLabel: 'src/galleries/ToolsGallery.jsx',
    keywords: ['tools', 'shade', 'tailwind', 'oklch', 'wcag', 'contrast', 'color', 'studio', 'mesh', 'gradient', 'pattern', 'wave', 'divider', 'clamp', 'bezier', 'easing', 'json', 'typescript', 'regex', 'jwt', 'og', 'opengraph', 'social', 'favicon'],
  },
];

