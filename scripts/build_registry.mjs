// ============================================================================
// Static shadcn Registry & llms-full.txt Builder — DeveloprKit
// Generates official shadcn-compatible JSON manifests into public/r/:
//   1. All 14 Interactive Lab components (public/r/<id>.json, registry:ui)
//   2. All 30 Full Design Themes (public/r/theme-<slug>.json, registry:style)
//   3. Official shadcn root manifest (public/r/registry.json) + index.json
//   4. Comprehensive 1-fetch AI bundle (public/llms-full.txt)
//
// Hooked into package.json `"build"` so `dist/r/` & `dist/llms-full.txt` stay fresh.
// ============================================================================

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { STARTER_THEMES } from '../src/data/themes.js';
import { AGENT_SKILLS } from '../src/data/agentSkills.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const LAB_SRC_DIR = path.join(ROOT_DIR, 'src', 'components', 'lab');
const OUTPUT_DIR = path.join(ROOT_DIR, 'public', 'r');
const LLMS_FULL_PATH = path.join(ROOT_DIR, 'public', 'llms-full.txt');
const SITE_ORIGIN = 'https://developrkit.netlify.app';

const LAB_REGISTRY_ITEMS = [
  {
    name: 'holiday-status-pill',
    title: 'HolidayStatusPill',
    sourceFile: 'HolidayStatusPill.jsx',
    description:
      'Expressive festive inline SVG AI status pills (Santa, Reindeer, Tree) reacting to idle, thinking, writing, searching & done states.',
  },
  {
    name: 'glass-envelope',
    title: 'GlassEnvelope',
    sourceFile: 'GlassEnvelope.jsx',
    description:
      'Frosted glass envelope where stacked note and photo cards smoothly fan out on hover or tap.',
  },
  {
    name: 'card-stack-carousel',
    title: 'CardStackCarousel',
    sourceFile: 'CardStackCarousel.jsx',
    description:
      'Swipeable layered photo gallery deck with pointer drag-to-dismiss and spring return.',
  },
  {
    name: 'dynamic-island-toast',
    title: 'DynamicIslandToast',
    sourceFile: 'DynamicIslandToast.jsx',
    description:
      'Apple-style multi-state morphing status pill switching between Idle, Music, Timer, and Upload.',
  },
  {
    name: 'activity-rings',
    title: 'ActivityRings',
    sourceFile: 'ActivityRings.jsx',
    description:
      'Animated Apple-style radial progress rings built in pure SVG with rounded caps and Replay.',
  },
  {
    name: 'ai-status-orb-pill',
    title: 'AiStatusOrbPill',
    sourceFile: 'AiStatusOrbPill.jsx',
    description:
      'Floating status pill featuring a glowing liquid plasma orb rendered in pure HTML5 Canvas (zero three.js).',
  },
  {
    name: 'wireframe-orb-pill',
    title: 'WireframeOrbPill',
    sourceFile: 'WireframeOrbPill.jsx',
    description:
      'Draggable spinning 3D wireframe sphere inside a crisp status pill using pure 2D Canvas projection.',
  },
  {
    name: 'liquid-cursor-gradient',
    title: 'LiquidCursorGradient',
    sourceFile: 'LiquidCursorGradient.jsx',
    description:
      'Mouse-tracking liquid gradient hero canvas with spring-lerp pointer follow and layered radial color blooms.',
  },
  {
    name: 'slide-to-confirm-button',
    title: 'SlideToConfirmButton',
    sourceFile: 'SlideToConfirmButton.jsx',
    description:
      'Smooth drag-to-confirm pill button with dynamic progress fill, spring-back release, and check morph.',
  },
  {
    name: 'day-night-sky-toggle',
    title: 'DayNightSkyToggle',
    sourceFile: 'DayNightSkyToggle.jsx',
    description:
      'Playful sky theme toggle morphing smoothly between sunlit clouds and a starry night sky with moon craters.',
  },
  {
    name: 'character-scramble-text',
    title: 'CharacterScrambleText',
    sourceFile: 'CharacterScrambleText.jsx',
    description:
      'Crisp kinetic character-scramble effect that resolves random glyphs smoothly into your headline on hover or click.',
  },
  {
    name: 'closing-tiles',
    title: 'ClosingTiles',
    sourceFile: 'ClosingTiles.jsx',
    description:
      'Interactive 3D rotating sphere of mosaic tiles with pointer drag/hover boost and a real WebGL shader CTA button.',
  },
  {
    name: 'webgl-aurora',
    title: 'WebGLAurora',
    sourceFile: 'WebGLAurora.jsx',
    description:
      'Hardware-accelerated GLSL FBM fragment shader rendering fluid atmospheric aurora ribbons with offscreen pause.',
  },
  {
    name: 'webgl-shader-orb',
    title: 'WebGLShaderOrb',
    sourceFile: 'WebGLShaderOrb.jsx',
    description:
      'Glowing 3D Fresnel plasma sphere built in raw WebGL GLSL with adjustable chromatic dispersion and rim bloom.',
  },
  {
    name: 'spotlight-tilt-card',
    title: 'SpotlightTiltCard',
    sourceFile: 'SpotlightTiltCard.jsx',
    description:
      'Mouse-tracking 3D perspective tilt surface paired with a smooth radial cursor glare layer and crisp border craft.',
  },
  {
    name: 'magnetic-dock',
    title: 'MagneticDock',
    sourceFile: 'MagneticDock.jsx',
    description:
      'macOS-style magnification dock using smooth cosine distance falloff, hover tooltips, and Lucide icons.',
  },
  {
    name: 'border-beam-card',
    title: 'BorderBeamCard',
    sourceFile: 'BorderBeamCard.jsx',
    description:
      'Animated rotating conic gradient border-beam card powered by pure CSS keyframes and mask layering.',
  },
  {
    name: 'bento-grid',
    title: 'BentoGrid',
    sourceFile: 'BentoGrid.jsx',
    description:
      'Responsive 3-column feature bento grid with subtle hover lift, Lucide icon badges, and configurable spans.',
  },
  {
    name: 'sliding-pill-tabs',
    title: 'SlidingPillTabs',
    sourceFile: 'SlidingPillTabs.jsx',
    description:
      'Accessible tablist with spring CSS sliding active-pill indicator and ArrowLeft / ArrowRight keyboard navigation.',
  },
  {
    name: 'stepper-wizard',
    title: 'StepperWizard',
    sourceFile: 'StepperWizard.jsx',
    description:
      'Multi-step onboarding/checkout wizard with clickable step circles, progress track, error & complete states.',
  },
  {
    name: 'number-ticker',
    title: 'NumberTicker',
    sourceFile: 'NumberTicker.jsx',
    description:
      'Intersection-observed animated number counter with cubic-out easing, prefix/suffix, decimals & Replay button.',
  },
  {
    name: 'ai-prompt-input',
    title: 'AiPromptInput',
    sourceFile: 'AiPromptInput.jsx',
    description:
      'Modern AI chat composer with auto-growing textarea, model switcher chips, file chip, and Send/Stop toggle.',
  },
  {
    name: 'browser-frame',
    title: 'BrowserFrame',
    sourceFile: 'BrowserFrame.jsx',
    description:
      'Clean macOS/Arc-style browser window wrapper with HTTPS lock pill, traffic lights, and Light/Dark chrome.',
  },
  {
    name: 'terminal-frame',
    title: 'TerminalFrame',
    sourceFile: 'TerminalFrame.jsx',
    description:
      'Developer CLI terminal frame with window controls, 1-click Copy button, prompt accent, and command output.',
  },
  {
    name: 'phone-frame',
    title: 'PhoneFrame',
    sourceFile: 'PhoneFrame.jsx',
    description:
      'Responsive iPhone device bezel with Dynamic Island, status bar indicators, and customizable screen slot.',
  },
];

fs.mkdirSync(OUTPUT_DIR, { recursive: true });

const indexEntries = [];
const registrySchemaItems = [];

// 1. Emit all 11 Lab UI Component JSON manifests
for (const item of LAB_REGISTRY_ITEMS) {
  const srcPath = path.join(LAB_SRC_DIR, item.sourceFile);
  if (!fs.existsSync(srcPath)) {
    throw new Error(`Missing Lab component source file: ${srcPath}`);
  }

  const content = fs.readFileSync(srcPath, 'utf8');
  const usesLucide = /from\s+['"]lucide-react['"]/.test(content);
  const dependencies = usesLucide ? ['lucide-react'] : [];

  const registryItem = {
    $schema: 'https://ui.shadcn.com/schema/registry-item.json',
    name: item.name,
    type: 'registry:ui',
    title: item.title,
    description: item.description,
    dependencies,
    files: [
      {
        path: `components/ui/${item.name}.jsx`,
        type: 'registry:ui',
        content,
      },
    ],
  };

  fs.writeFileSync(
    path.join(OUTPUT_DIR, `${item.name}.json`),
    `${JSON.stringify(registryItem, null, 2)}\n`,
    'utf8'
  );

  indexEntries.push({
    name: item.name,
    type: 'registry:ui',
    title: item.title,
    description: item.description,
    url: `${SITE_ORIGIN}/r/${item.name}.json`,
  });

  registrySchemaItems.push({
    name: item.name,
    type: 'registry:ui',
    title: item.title,
    description: item.description,
    dependencies,
    files: [
      {
        path: `components/ui/${item.name}.jsx`,
        type: 'registry:ui',
      },
    ],
  });
}

// 2. Emit all 30 Full Design Theme CSS token manifests (theme-<slug>.json)
for (const theme of STARTER_THEMES) {
  const registryName = `theme-${theme.slug}`;
  const { colors, fonts, radius } = theme;
  const themeTokenMap = {
    background: colors.bg,
    card: colors.surface,
    foreground: colors.text,
    'muted-foreground': colors.muted,
    primary: colors.primary,
    accent: colors.accent,
    border: colors.border,
    radius,
  };

  const cssFileContent = [
    `/* ${theme.name} (${theme.industry || theme.category} · ${theme.mode} mode) — DeveloprKit */`,
    ':root {',
    `  --color-bg: ${colors.bg};`,
    `  --color-surface: ${colors.surface};`,
    `  --color-text: ${colors.text};`,
    `  --color-muted: ${colors.muted};`,
    `  --color-primary: ${colors.primary};`,
    `  --color-accent: ${colors.accent};`,
    `  --color-border: ${colors.border};`,
    `  --font-heading: '${fonts.heading}', ${theme.headingFallback};`,
    `  --font-body: '${fonts.body}', ${theme.bodyFallback};`,
    `  --font-mono: '${fonts.mono}', monospace;`,
    `  --radius-base: ${radius};`,
    '}',
    '',
    theme.mode === 'dark'
      ? `.dark {\n  --color-bg: ${colors.bg};\n  --color-surface: ${colors.surface};\n  --color-text: ${colors.text};\n  --color-muted: ${colors.muted};\n  --color-primary: ${colors.primary};\n  --color-accent: ${colors.accent};\n  --color-border: ${colors.border};\n}`
      : `/* Light-first palette — pair with dark variant tokens if needed */`,
    '',
    theme.tailwindTheme || '',
  ]
    .filter(Boolean)
    .join('\n');

  const themeRegistryItem = {
    $schema: 'https://ui.shadcn.com/schema/registry-item.json',
    name: registryName,
    type: 'registry:style',
    title: `${theme.name} Theme`,
    description: `${theme.industry || theme.category} (${theme.mode} mode) — ${theme.tagline}`,
    dependencies: [],
    cssVars: {
      theme: {
        'font-sans': `'${fonts.body}', ${theme.bodyFallback}`,
        'font-mono': `'${fonts.mono}', monospace`,
        'radius-base': radius,
      },
      [theme.mode === 'dark' ? 'dark' : 'light']: themeTokenMap,
    },
    files: [
      {
        path: `styles/${registryName}.css`,
        type: 'registry:style',
        content: `${cssFileContent}\n`,
      },
    ],
  };

  fs.writeFileSync(
    path.join(OUTPUT_DIR, `${registryName}.json`),
    `${JSON.stringify(themeRegistryItem, null, 2)}\n`,
    'utf8'
  );

  indexEntries.push({
    name: registryName,
    type: 'registry:style',
    title: `${theme.name} Theme`,
    industry: theme.industry || theme.category,
    mode: theme.mode,
    description: theme.tagline,
    url: `${SITE_ORIGIN}/r/${registryName}.json`,
  });

  registrySchemaItems.push({
    name: registryName,
    type: 'registry:style',
    title: `${theme.name} Theme`,
    description: `${theme.industry || theme.category} (${theme.mode} mode) — ${theme.tagline}`,
    dependencies: [],
    files: [
      {
        path: `styles/${registryName}.css`,
        type: 'registry:style',
      },
    ],
  });
}

const indexPayload = {
  $schema: 'https://ui.shadcn.com/schema/registry.json',
  name: 'developrkit',
  homepage: SITE_ORIGIN,
  count: indexEntries.length,
  items: indexEntries,
};

const registryPayload = {
  $schema: 'https://ui.shadcn.com/schema/registry.json',
  name: 'developrkit',
  homepage: SITE_ORIGIN,
  items: registrySchemaItems,
};

fs.writeFileSync(
  path.join(OUTPUT_DIR, 'index.json'),
  `${JSON.stringify(indexPayload, null, 2)}\n`,
  'utf8'
);

fs.writeFileSync(
  path.join(OUTPUT_DIR, 'registry.json'),
  `${JSON.stringify(registryPayload, null, 2)}\n`,
  'utf8'
);

// 4. Generate 1-fetch AI Knowledge Bundle (public/llms-full.txt)
const labSummaryBlock = LAB_REGISTRY_ITEMS.map(
  (item) =>
    `- **${item.title}** (\`${item.name}\`): ${item.description}\n  Install: \`npx shadcn@latest add ${SITE_ORIGIN}/r/${item.name}.json\``
).join('\n');

const themesFullBlock = STARTER_THEMES.map((theme) => {
  const { colors, fonts, radius } = theme;
  return [
    `### ${theme.name} (\`${theme.slug}\`)`,
    `- **Industry:** ${theme.industry || theme.category} · **Mode:** ${theme.mode} · **Radius:** \`${radius}\``,
    `- **Tagline:** ${theme.tagline}`,
    `- **Fonts:** Heading \`${fonts.heading}\`, Body \`${fonts.body}\`, Mono \`${fonts.mono}\``,
    `- **Colors:** bg \`${colors.bg}\`, surface \`${colors.surface}\`, text \`${colors.text}\`, muted \`${colors.muted}\`, primary \`${colors.primary}\`, accent \`${colors.accent}\`, border \`${colors.border}\``,
    `- **shadcn CLI:** \`npx shadcn@latest add ${SITE_ORIGIN}/r/theme-${theme.slug}.json\``,
  ].join('\n');
}).join('\n\n');

const skillsFullBlock = AGENT_SKILLS.map((skill) =>
  [
    `### ${skill.name} (\`${skill.id}\` · ${skill.category})`,
    `${skill.summary}`,
    '',
    skill.skillMd.trim(),
  ].join('\n')
).join('\n\n---\n\n');

const llmsFullContent = [
  '# DeveloprKit — Full AI Agent Context (`llms-full.txt`)',
  '',
  `> Single-request reference combining all ${LAB_REGISTRY_ITEMS.length} shadcn-compatible Lab components, ${STARTER_THEMES.length} Design Systems, ${AGENT_SKILLS.length} SKILL.md packs, and verified zero-login CDN endpoints.`,
  `> Registry Manifest: ${SITE_ORIGIN}/r/registry.json`,
  `> Compact Index: ${SITE_ORIGIN}/llms.txt`,
  '',
  '---',
  '',
  '## 1. Interactive Lab & Device Mockup Frames (14 `registry:ui` Items)',
  '',
  labSummaryBlock,
  '',
  '---',
  '',
  '## 2. Verified Free CDN Endpoints (Zero Auth / MIT & CC0)',
  '',
  '- **UI Icons (Iconify):** `https://cdn.jsdelivr.net/npm/@iconify-json/<prefix>/icons.json` (`lucide`, `tabler`, `ph`, `solar`, `heroicons`, `pixelarticons`)',
  '- **Soft 3D Icons (1,000 MIT):** `https://cdn.jsdelivr.net/npm/@iconify-json/withicons-soft3d/icons.json`',
  '- **Clay 3D Icons (1,000 MIT):** `https://cdn.jsdelivr.net/npm/@iconify-json/withicons-clay/icons.json`',
  '- **unDraw Full Scenes (MIT):** `https://data.jsdelivr.com/v1/package/gh/balazser/undraw-svg-collection@main`',
  '- **3D Fluent Objects (MIT):** `https://data.jsdelivr.com/v1/package/gh/microsoft/fluentui-emoji@main?structure=flat`',
  '- **Color Palettes (1,000 MIT):** `https://cdn.jsdelivr.net/npm/nice-color-palettes@4.0.0/1000.json`',
  '- **Google Fonts Index (MIT):** `https://cdn.jsdelivr.net/gh/hasinhayder/google-fonts@latest/categories/<serif|sans-serif|display|monospace>/fonts.json`',
  '',
  '---',
  '',
  '## 3. All 30 Starter Design Systems (`registry:style`)',
  '',
  themesFullBlock,
  '',
  '---',
  '',
  '## 4. Ready-Made Frontend & UI AI Skills (`SKILL.md`)',
  '',
  skillsFullBlock,
  '',
].join('\n');

fs.writeFileSync(LLMS_FULL_PATH, llmsFullContent, 'utf8');

console.log(
  `[build_registry] Generated ${LAB_REGISTRY_ITEMS.length} Lab UI JSONs + ${STARTER_THEMES.length} Theme JSONs + registry.json + index.json (${indexEntries.length} items) & public/llms-full.txt`
);
