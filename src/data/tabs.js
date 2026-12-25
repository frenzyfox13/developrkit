// ============================================================================
// Navigation Tabs Registry — DeveloprKit
// Single source of truth for the 10 active single-row resource tabs and
// Ctrl+K search items. Short labels keep the desktop tab bar unclipped.
// ============================================================================

export const DIRECTORY_TABS = [
  {
    id: 'skills',
    label: 'Skills',
    chunk: 'Skills',
    description: '23 open-source SKILL.md rules across Design, Frontend, Motion, Automation & Research + zero-auth /api/mcp.',
    sourceLabel: 'src/data/agentSkills.js',
    keywords: ['ai', 'skills', 'skill.md', 'mcp', 'cursor', 'claude', 'antigravity', 'codex', 'anti-slop', 'tailwind', 'bento', 'react', 'taste', 'remotion', 'agent-browser', 'api', 'oil-ui', 'prompt-kit', 'shadcn', 'oklch'],
  },
  {
    id: 'fonts',
    label: 'Fonts',
    chunk: 'Chunk 3',
    description: 'Curated Google Fonts heading + body pairings with live preview and instant CSS copy.',
    sourceLabel: 'Google Fonts Index (MIT)',
    keywords: ['font', 'typography', 'pairing', 'google fonts', 'type', 'heading'],
  },
  {
    id: 'icons',
    label: 'Icons',
    chunk: 'Chunk 4',
    description: '30,000+ Iconify icons across 6 packs + unDraw, Soft 3D, Clay 3D & Fluent 3D packs.',
    sourceLabel: 'Iconify + withicons + unDraw + Fluent 3D',
    keywords: ['icon', 'svg', 'lucide', 'jsx', 'vector', 'ui', '3d', 'soft3d', 'clay', 'illustration', 'fluent', 'undraw'],
  },
  {
    id: 'blocks',
    label: 'Blocks',
    chunk: 'Chunk 5',
    description: '45 high-craft Tailwind blocks, animated buttons, CSS loaders, cards, navbars, AI chats & auth forms.',
    sourceLabel: 'Curated MIT Blocks',
    keywords: ['block', 'component', 'card', 'hero', 'navbar', 'tailwind', 'button', 'loader', 'spinner', 'animation', 'ai chat', 'sign-in', 'auth', 'otp', 'testimonial', 'footer', 'pricing'],
  },
  {
    id: 'themes',
    label: 'Themes',
    chunk: 'Chunk 5',
    description: '30 starter DESIGN.md & SKILL.md design systems across 7 industries with live token editor.',
    sourceLabel: 'DESIGN.md Blueprints (30)',
    keywords: ['theme', 'design.md', 'skill.md', 'system', 'tokens', 'dark', 'light', 'industry', 'ai', 'developer', 'fintech', 'tailwind'],
  },
  {
    id: 'lab',
    label: 'Lab',
    chunk: 'Lab',
    description: '25 interactive React + WebGL/3D & Device Frame components with live Playground controls, Props docs & shadcn CLI registry.',
    sourceLabel: 'src/galleries/InteractiveLabGallery.jsx',
    keywords: ['lab', 'webgl', '3d', 'shader', 'aurora', 'orb', 'sphere', 'closingtiles', 'tilt', 'spotlight', 'dock', 'magnetic', 'playground', 'border beam', 'bento', 'tabs', 'stepper', 'ticker', 'prompt', 'browser', 'terminal', 'phone', 'mockup', 'frame', 'holiday'],
  },
  {
    id: 'alternatives',
    label: 'Alternatives',
    chunk: 'OSS Alts',
    description: '24 curated Paid -> Open-Source swaps + 3 Starter Stacks with licenses, GitHub stars, filters & 1-click share URLs.',
    sourceLabel: 'src/data/alternatives.js',
    keywords: ['open source', 'alternatives', 'oss', 'self-host', 'free', 'figma', 'penpot', 'framer', 'webstudio', 'notion', 'affine', 'linear', 'plane', 'loom', 'cap', 'vercel', 'coolify', 'postman', 'hoppscotch', 'firebase', 'supabase', 'airtable', 'nocodb', 'calendly', 'cal.com', 'mixpanel', 'posthog', 'sentry', 'glitchtip'],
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
    id: 'palettes',
    label: 'Palettes',
    chunk: 'Chunk 2',
    description: '1,000 MIT color palettes previewed live on mini UI cards with CSS & AI prompt copy.',
    sourceLabel: 'nice-color-palettes (MIT)',
    keywords: ['color', 'palette', 'swatch', 'theme', 'hex', 'css'],
  },
  {
    id: 'tools',
    label: 'Tools',
    chunk: 'Studio',
    description: '8 browser-local UI & design studios: shades, contrast, 16 CSS patterns, waves, clamp(), bezier, OG/Favicon & Mock Avatars.',
    sourceLabel: 'src/galleries/ToolsGallery.jsx',
    keywords: ['tools', 'shade', 'tailwind', 'oklch', 'wcag', 'contrast', 'color', 'studio', 'mesh', 'gradient', 'pattern', 'pattern craft', 'wave', 'divider', 'clamp', 'bezier', 'easing', 'og', 'opengraph', 'social', 'favicon', 'mock', 'avatar', 'dummy', 'seed'],
  },
  // Temporarily hidden until entries use verified direct X post links.
  // {
  //   id: 'curated-x',
  //   label: 'X Curated',
  //   chunk: 'Curated X',
  //   description: '10 curated creator references across Web & App, Animation, 3D & SVG with @creator attribution.',
  //   sourceLabel: 'src/data/curatedX.json',
  //   keywords: ['x', 'twitter', 'curated', 'creators', 'animation', '3d', 'svg', 'web', 'inspiration', 'feed'],
  // },
];
