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
    description: '30,000+ Iconify icons across 6 packs + unDraw, Soft 3D, Clay 3D & Fluent 3D packs.',
    sourceLabel: 'Iconify + withicons + unDraw + Fluent 3D',
    keywords: ['icon', 'svg', 'lucide', 'jsx', 'vector', 'ui', '3d', 'soft3d', 'clay', 'illustration', 'fluent', 'undraw'],
  },
  {
    id: 'blocks',
    label: 'UI Blocks',
    chunk: 'Chunk 5',
    description: '50 high-craft Tailwind blocks, animated buttons, CSS loaders, cards, navbars, AI chats & auth forms.',
    sourceLabel: 'Curated MIT Blocks',
    keywords: ['block', 'component', 'card', 'hero', 'navbar', 'tailwind', 'button', 'loader', 'spinner', 'animation', 'ai chat', 'sign-in', 'auth', 'otp', 'testimonial', 'footer', 'pricing'],
  },
  {
    id: 'themes',
    label: 'Full Themes',
    chunk: 'Chunk 5',
    description: '30 starter DESIGN.md & SKILL.md design systems across 7 industries with live token editor.',
    sourceLabel: 'DESIGN.md Blueprints (30)',
    keywords: ['theme', 'design.md', 'skill.md', 'system', 'tokens', 'dark', 'light', 'industry', 'ai', 'developer', 'fintech', 'tailwind'],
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
    description: '37 curated design, UI component, icon, 3D, inspiration, and AI/MCP resource sites.',
    sourceLabel: 'src/data/directorySites.js',
    keywords: ['directory', 'sites', 'components', 'mcp', 'ai', 'inspiration', 'mobbin', '21st', 'thiings', '3dicons'],
  },
  {
    id: 'skills',
    label: 'AI Skills',
    chunk: 'Skills',
    description: '13 ready-made SKILL.md rules for Cursor, Claude Code, Antigravity & Codex + 11 skill hubs.',
    sourceLabel: 'src/data/agentSkills.js',
    keywords: ['ai', 'skills', 'skill.md', 'cursor', 'claude', 'antigravity', 'codex', 'anti-slop', 'tailwind', 'bento', 'a11y', 'oil-ui', 'prompt-kit', 'shadcn', 'oklch'],
  },
  {
    id: 'tools',
    label: 'Tools',
    chunk: 'Studio',
    description: '11 browser-local studios: shades, contrast, 16 CSS patterns, waves, clamp(), bezier, JSON->TS, regex, JWT, OG/Favicon & Mock Avatars.',
    sourceLabel: 'src/galleries/ToolsGallery.jsx',
    keywords: ['tools', 'shade', 'tailwind', 'oklch', 'wcag', 'contrast', 'color', 'studio', 'mesh', 'gradient', 'pattern', 'pattern craft', 'wave', 'divider', 'clamp', 'bezier', 'easing', 'json', 'typescript', 'regex', 'jwt', 'og', 'opengraph', 'social', 'favicon', 'mock', 'avatar', 'dummy', 'seed'],
  },
  {
    id: 'lab',
    label: 'Lab',
    chunk: 'Lab',
    description: '14 interactive React + WebGL/3D & Device Frame components with live Playground controls, Props docs & shadcn CLI registry.',
    sourceLabel: 'src/galleries/InteractiveLabGallery.jsx',
    keywords: ['lab', 'webgl', '3d', 'shader', 'aurora', 'orb', 'sphere', 'closingtiles', 'tilt', 'spotlight', 'dock', 'magnetic', 'playground', 'border beam', 'bento', 'tabs', 'stepper', 'ticker', 'prompt', 'browser', 'terminal', 'phone', 'mockup', 'frame'],
  },
  {
    id: 'curated-x',
    label: 'Curated from X',
    chunk: 'Curated X',
    description: '10 curated Web & App, Animation, 3D & SVG inspirations from X with direct @creator attribution.',
    sourceLabel: 'src/data/curatedX.json',
    keywords: ['x', 'twitter', 'curated', 'creators', 'animation', '3d', 'svg', 'web', 'inspiration', 'feed'],
  },
];

