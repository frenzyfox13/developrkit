// ============================================================================
// Interactive Lab Components Registry — DeveloprKit (14 MIT Primitives)
// Single source of truth for all self-contained React + WebGL/3D Lab items:
//   1. ClosingTiles       (3D & Sphere   · MIT · ref ab-fbf82ebd)
//   2. WebGLAurora        (WebGL Shader  · MIT)
//   3. WebGLShaderOrb     (WebGL Shader  · MIT)
//   4. SpotlightTiltCard  (Interactive   · MIT)
//   5. MagneticDock       (Interactive   · MIT)
//   6. BorderBeamCard     (Interactive   · MIT)
//   7. BentoGrid          (Interactive   · MIT)
//   8. SlidingPillTabs    (Interactive   · MIT)
//   9. StepperWizard      (Interactive   · MIT)
//  10. NumberTicker       (Interactive   · MIT)
//  11. AiPromptInput      (Interactive   · MIT)
//  12. BrowserFrame       (Mockup Frames · MIT)
//  13. TerminalFrame      (Mockup Frames · MIT)
//  14. PhoneFrame         (Mockup Frames · MIT)
//
// Add new Lab components by creating a JSX file under src/components/lab/
// and registering its ?raw source + controls schema below.
// ============================================================================

import closingTilesSource from '../components/lab/ClosingTiles.jsx?raw';
import webglAuroraSource from '../components/lab/WebGLAurora.jsx?raw';
import webglShaderOrbSource from '../components/lab/WebGLShaderOrb.jsx?raw';
import spotlightTiltCardSource from '../components/lab/SpotlightTiltCard.jsx?raw';
import magneticDockSource from '../components/lab/MagneticDock.jsx?raw';
import borderBeamCardSource from '../components/lab/BorderBeamCard.jsx?raw';
import bentoGridSource from '../components/lab/BentoGrid.jsx?raw';
import slidingPillTabsSource from '../components/lab/SlidingPillTabs.jsx?raw';
import stepperWizardSource from '../components/lab/StepperWizard.jsx?raw';
import numberTickerSource from '../components/lab/NumberTicker.jsx?raw';
import aiPromptInputSource from '../components/lab/AiPromptInput.jsx?raw';
import browserFrameSource from '../components/lab/BrowserFrame.jsx?raw';
import terminalFrameSource from '../components/lab/TerminalFrame.jsx?raw';
import phoneFrameSource from '../components/lab/PhoneFrame.jsx?raw';

export const LAB_CATEGORIES = [
  '3D & Sphere',
  'WebGL Shader',
  'Interactive',
  'Mockup Frames',
];

export const LAB_COMPONENTS = [
  {
    id: 'closing-tiles',
    name: 'ClosingTiles',
    fileName: 'ClosingTiles.jsx',
    category: '3D & Sphere',
    usesWebGL: true,
    license: 'MIT',
    attribution: '© 2026 Andrii Boichuk · aboichuk.com · ref ab-fbf82ebd',
    description:
      'Interactive 3D rotating sphere of mosaic tiles with pointer drag/hover boost and a real WebGL shader CTA button.',
    defaultProps: {
      title: 'Ship Interfaces That Feel Alive',
      ctaLabel: 'Launch Studio',
      ctaSub: 'Drag sphere · Zero dependencies',
      speed: 0.35,
      boost: 2.4,
      rows: 5,
      fov: 820,
      fill: 0.80,
      background: '#09090b',
      height: 380,
    },
    controls: [
      { key: 'title', label: 'Headline', type: 'text', description: 'Primary headline centered over the 3D sphere.' },
      { key: 'ctaLabel', label: 'CTA Label', type: 'text', description: 'Text rendered inside the WebGL shader CTA button.' },
      { key: 'ctaSub', label: 'Subtitle', type: 'text', description: 'Supporting caption right beneath the headline.' },
      { key: 'speed', label: 'Rotation Speed', type: 'range', min: 0, max: 1.5, step: 0.05, description: 'Idle angular rotation speed around the Y axis.' },
      { key: 'boost', label: 'Hover Boost', type: 'range', min: 1, max: 5, step: 0.1, description: 'Rotation speed multiplier while pointer hovers.' },
      { key: 'rows', label: 'Sphere Rows', type: 'range', min: 3, max: 7, step: 1, description: 'Number of latitude tile rings distributed on the sphere.' },
      { key: 'fov', label: 'Perspective FOV', type: 'range', min: 450, max: 1400, step: 20, description: 'CSS 3D perspective depth distance in pixels.' },
      { key: 'fill', label: 'Sphere Fill', type: 'range', min: 0.5, max: 1.2, step: 0.02, description: 'Scale factor controlling tile sphere radius.' },
      { key: 'height', label: 'Stage Height (px)', type: 'range', min: 320, max: 560, step: 10, description: 'Container height in pixels.' },
      { key: 'background', label: 'Backdrop Color', type: 'color', description: 'Canvas backdrop color behind the 3D tiles.' },
    ],
    sourceCode: closingTilesSource,
  },
  {
    id: 'webgl-aurora',
    name: 'WebGLAurora',
    fileName: 'WebGLAurora.jsx',
    category: 'WebGL Shader',
    usesWebGL: true,
    license: 'MIT',
    description:
      'Hardware-accelerated GLSL FBM fragment shader rendering fluid atmospheric aurora ribbons with offscreen pause.',
    defaultProps: {
      speed: 1.0,
      scale: 1.8,
      intensity: 1.0,
      colorA: '#6366f1',
      colorB: '#06b6d4',
      colorC: '#ec4899',
    },
    controls: [
      { key: 'speed', label: 'Flow Speed', type: 'range', min: 0.1, max: 3.0, step: 0.1, description: 'Animation speed multiplier for GLSL noise time.' },
      { key: 'scale', label: 'Wave Scale', type: 'range', min: 0.8, max: 4.0, step: 0.1, description: 'Spatial frequency of the aurora ribbons.' },
      { key: 'intensity', label: 'Glow Intensity', type: 'range', min: 0.3, max: 1.8, step: 0.05, description: 'Brightness multiplier for the blended aurora glow.' },
      { key: 'colorA', label: 'Primary Ribbon', type: 'color', description: 'Base aurora ribbon color (hex).' },
      { key: 'colorB', label: 'Secondary Ribbon', type: 'color', description: 'Mid-layer aurora gradient stop (hex).' },
      { key: 'colorC', label: 'Highlight Ribbon', type: 'color', description: 'High-energy aurora crest color (hex).' },
    ],
    sourceCode: webglAuroraSource,
  },
  {
    id: 'webgl-shader-orb',
    name: 'WebGLShaderOrb',
    fileName: 'WebGLShaderOrb.jsx',
    category: 'WebGL Shader',
    usesWebGL: true,
    license: 'MIT',
    description:
      'Glowing 3D Fresnel plasma sphere built in raw WebGL GLSL with adjustable chromatic dispersion and rim bloom.',
    defaultProps: {
      speed: 1.1,
      glow: 1.2,
      chromaSpread: 0.45,
      size: 0.62,
      primaryColor: '#6366f1',
      secondaryColor: '#10b981',
    },
    controls: [
      { key: 'speed', label: 'Pulse Speed', type: 'range', min: 0.1, max: 3.0, step: 0.1, description: 'Velocity of the plasma surface ripples.' },
      { key: 'glow', label: 'Rim Glow', type: 'range', min: 0.3, max: 2.2, step: 0.05, description: 'Halo falloff intensity around the sphere edge.' },
      { key: 'chromaSpread', label: 'Chroma Spread', type: 'range', min: 0, max: 1.5, step: 0.05, description: 'RGB chromatic channel offset across the rim.' },
      { key: 'size', label: 'Orb Size', type: 'range', min: 0.3, max: 0.82, step: 0.02, description: 'Normalized radius of the sphere inside viewport.' },
      { key: 'primaryColor', label: 'Primary Color', type: 'color', description: 'Core plasma shader primary tint (hex).' },
      { key: 'secondaryColor', label: 'Secondary Color', type: 'color', description: 'Secondary plasma swirl & rim blend color (hex).' },
    ],
    sourceCode: webglShaderOrbSource,
  },
  {
    id: 'spotlight-tilt-card',
    name: 'SpotlightTiltCard',
    fileName: 'SpotlightTiltCard.jsx',
    category: 'Interactive',
    usesWebGL: false,
    license: 'MIT',
    description:
      'Mouse-tracking 3D perspective tilt surface paired with a smooth radial cursor glare layer and crisp border craft.',
    defaultProps: {
      maxTilt: 14,
      glareOpacity: 0.28,
      spotlightSize: 260,
      radius: 16,
      title: 'Interactive 3D Spotlight Card',
      subtitle:
        'Move your cursor across the card to track 3D perspective tilt and radial specular glare.',
    },
    controls: [
      { key: 'title', label: 'Card Title', type: 'text', description: 'Heading displayed inside the interactive card.' },
      { key: 'subtitle', label: 'Card Subtitle', type: 'text', description: 'Supporting body text inside the card.' },
      { key: 'maxTilt', label: 'Max Tilt (deg)', type: 'range', min: 0, max: 25, step: 1, description: 'Maximum X/Y perspective rotation angle in degrees.' },
      { key: 'glareOpacity', label: 'Glare Opacity', type: 'range', min: 0, max: 0.85, step: 0.02, description: 'Alpha intensity of the pointer spotlight glare.' },
      { key: 'spotlightSize', label: 'Spotlight Size (px)', type: 'range', min: 120, max: 420, step: 10, description: 'Radial glare circle diameter in pixels.' },
      { key: 'radius', label: 'Border Radius (px)', type: 'range', min: 0, max: 28, step: 2, description: 'Corner radius applied to the card surface.' },
    ],
    sourceCode: spotlightTiltCardSource,
  },
  {
    id: 'magnetic-dock',
    name: 'MagneticDock',
    fileName: 'MagneticDock.jsx',
    category: 'Interactive',
    usesWebGL: false,
    license: 'MIT',
    description:
      'macOS-style magnification dock using smooth cosine distance falloff, hover tooltips, and Lucide icons.',
    defaultProps: {
      baseSize: 44,
      magnification: 1.75,
      distance: 130,
      gap: 10,
    },
    controls: [
      { key: 'baseSize', label: 'Base Icon Size (px)', type: 'range', min: 32, max: 56, step: 2, description: 'Resting width and height of each dock icon in pixels.' },
      { key: 'magnification', label: 'Magnification', type: 'range', min: 1.1, max: 2.4, step: 0.05, description: 'Peak scale multiplier when pointer is centered.' },
      { key: 'distance', label: 'Magnet Radius (px)', type: 'range', min: 70, max: 220, step: 10, description: 'Horizontal pointer influence distance in pixels.' },
      { key: 'gap', label: 'Icon Gap (px)', type: 'range', min: 4, max: 20, step: 2, description: 'Spacing between adjacent dock tiles in pixels.' },
    ],
    sourceCode: magneticDockSource,
  },
  {
    id: 'border-beam-card',
    name: 'BorderBeamCard',
    fileName: 'BorderBeamCard.jsx',
    category: 'Interactive',
    usesWebGL: false,
    license: 'MIT',
    description:
      'Animated rotating conic gradient border-beam card powered by pure CSS keyframes and mask layering.',
    defaultProps: {
      duration: 6,
      borderWidth: 2,
      beamColorA: '#6366f1',
      beamColorB: '#ec4899',
      title: 'Border Beam Highlight',
      subtitle: 'Smooth GPU-friendly conic gradient beam circling the outer edge.',
    },
    controls: [
      { key: 'title', label: 'Card Title', type: 'text', description: 'Primary heading inside the beam card.' },
      { key: 'subtitle', label: 'Subtitle', type: 'text', description: 'Descriptive copy inside the card.' },
      { key: 'duration', label: 'Beam Duration (s)', type: 'range', min: 2, max: 14, step: 0.5, description: 'Full 360-degree rotation duration in seconds.' },
      { key: 'borderWidth', label: 'Border Width (px)', type: 'range', min: 1, max: 4, step: 0.5, description: 'Perimeter beam thickness in pixels.' },
      { key: 'beamColorA', label: 'Beam Start Color', type: 'color', description: 'Leading conic beam gradient color.' },
      { key: 'beamColorB', label: 'Beam End Color', type: 'color', description: 'Trailing conic beam gradient color.' },
    ],
    sourceCode: borderBeamCardSource,
  },
  {
    id: 'bento-grid',
    name: 'BentoGrid',
    fileName: 'BentoGrid.jsx',
    category: 'Interactive',
    usesWebGL: false,
    license: 'MIT',
    description:
      'Responsive 3-column feature bento grid with subtle hover lift, Lucide icon badges, and configurable spans.',
    defaultProps: {
      columns: 3,
      gap: 14,
      radius: 14,
      heroSpan: 2,
      accentColor: '#6366f1',
    },
    controls: [
      { key: 'columns', label: 'Desktop Columns', type: 'range', min: 2, max: 3, step: 1, description: 'Number of grid columns on desktop viewports.' },
      { key: 'heroSpan', label: 'Lead Tile Span', type: 'range', min: 1, max: 2, step: 1, description: 'Column span for featured bento tiles.' },
      { key: 'gap', label: 'Grid Gap (px)', type: 'range', min: 6, max: 24, step: 2, description: 'Spacing between bento tiles in pixels.' },
      { key: 'radius', label: 'Card Radius (px)', type: 'range', min: 0, max: 24, step: 2, description: 'Corner rounding applied to every bento tile.' },
      { key: 'accentColor', label: 'Icon Accent', type: 'color', description: 'Accent color applied to tile icon badges.' },
    ],
    sourceCode: bentoGridSource,
  },
  {
    id: 'sliding-pill-tabs',
    name: 'SlidingPillTabs',
    fileName: 'SlidingPillTabs.jsx',
    category: 'Interactive',
    usesWebGL: false,
    license: 'MIT',
    description:
      'Accessible tablist with spring CSS sliding active-pill indicator and ArrowLeft / ArrowRight keyboard navigation.',
    defaultProps: {
      pillColor: '#18181b',
      radius: 10,
      gap: 4,
      durationMs: 240,
    },
    controls: [
      { key: 'pillColor', label: 'Active Pill Color', type: 'color', description: 'Background color of the sliding active pill.' },
      { key: 'radius', label: 'Pill Radius (px)', type: 'range', min: 0, max: 20, step: 2, description: 'Border radius for tabs and the sliding pill.' },
      { key: 'gap', label: 'Tab Gap (px)', type: 'range', min: 0, max: 14, step: 2, description: 'Spacing between tab buttons.' },
      { key: 'durationMs', label: 'Slide Duration (ms)', type: 'range', min: 100, max: 500, step: 20, description: 'Spring transition timing in milliseconds.' },
    ],
    sourceCode: slidingPillTabsSource,
  },
  {
    id: 'stepper-wizard',
    name: 'StepperWizard',
    fileName: 'StepperWizard.jsx',
    category: 'Interactive',
    usesWebGL: false,
    license: 'MIT',
    description:
      'Multi-step onboarding/checkout wizard with clickable step circles, progress track, error & complete states.',
    defaultProps: {
      stepsCount: 4,
      accentColor: '#6366f1',
      radius: 12,
      showErrorState: 0,
    },
    controls: [
      { key: 'stepsCount', label: 'Steps Count', type: 'range', min: 2, max: 4, step: 1, description: 'Total steps rendered across the progress bar.' },
      { key: 'accentColor', label: 'Accent Color', type: 'color', description: 'Primary progress connector and CTA color.' },
      { key: 'radius', label: 'Card Radius (px)', type: 'range', min: 0, max: 24, step: 2, description: 'Corner radius on the wizard card.' },
      { key: 'showErrorState', label: 'Force Error State (0/1)', type: 'range', min: 0, max: 1, step: 1, description: 'Preview validation warning styling when set to 1.' },
    ],
    sourceCode: stepperWizardSource,
  },
  {
    id: 'number-ticker',
    name: 'NumberTicker',
    fileName: 'NumberTicker.jsx',
    category: 'Interactive',
    usesWebGL: false,
    license: 'MIT',
    description:
      'Intersection-observed animated number counter with cubic-out easing, prefix/suffix, decimals & Replay button.',
    defaultProps: {
      targetValue: 48250,
      decimals: 0,
      duration: 1400,
      prefix: '$',
      suffix: '+',
      label: 'Monthly Revenue Tracked',
    },
    controls: [
      { key: 'label', label: 'Metric Label', type: 'text', description: 'Small uppercase caption above the counter.' },
      { key: 'targetValue', label: 'Target Number', type: 'range', min: 100, max: 100000, step: 250, description: 'Final numeric value reached at animation end.' },
      { key: 'decimals', label: 'Decimal Places', type: 'range', min: 0, max: 2, step: 1, description: 'Fixed decimal precision shown during count.' },
      { key: 'duration', label: 'Duration (ms)', type: 'range', min: 400, max: 3200, step: 100, description: 'Counter tween duration in milliseconds.' },
      { key: 'prefix', label: 'Prefix', type: 'text', description: 'Leading currency or symbol (e.g. $).' },
      { key: 'suffix', label: 'Suffix', type: 'text', description: 'Trailing unit or symbol (e.g. +, %, ms).' },
    ],
    sourceCode: numberTickerSource,
  },
  {
    id: 'ai-prompt-input',
    name: 'AiPromptInput',
    fileName: 'AiPromptInput.jsx',
    category: 'Interactive',
    usesWebGL: false,
    license: 'MIT',
    description:
      'Modern AI chat composer with auto-growing textarea, model switcher chips, file chip, and Send/Stop toggle.',
    defaultProps: {
      placeholder: 'Ask anything or paste a DESIGN.md specification...',
      accentColor: '#6366f1',
      radius: 16,
      maxHeightPx: 150,
    },
    controls: [
      { key: 'placeholder', label: 'Placeholder', type: 'text', description: 'Prompt textarea placeholder hint.' },
      { key: 'accentColor', label: 'Send Button Color', type: 'color', description: 'Primary Send button accent hex color.' },
      { key: 'radius', label: 'Border Radius (px)', type: 'range', min: 4, max: 24, step: 2, description: 'Composer outer container border radius.' },
      { key: 'maxHeightPx', label: 'Max Auto-Grow (px)', type: 'range', min: 90, max: 240, step: 10, description: 'Maximum textarea height before scrolling.' },
    ],
    sourceCode: aiPromptInputSource,
  },
  {
    id: 'browser-frame',
    name: 'BrowserFrame',
    fileName: 'BrowserFrame.jsx',
    category: 'Mockup Frames',
    usesWebGL: false,
    license: 'MIT',
    description:
      'Clean macOS/Arc-style browser window wrapper with HTTPS lock pill, traffic lights, and Light/Dark chrome.',
    defaultProps: {
      url: 'https://app.developrkit.dev/dashboard',
      title: 'SaaS Analytics',
      theme: 'dark',
      radius: 14,
      showLock: 1,
    },
    controls: [
      { key: 'url', label: 'Address Bar URL', type: 'text', description: 'URL displayed in the centered browser bar.' },
      { key: 'title', label: 'Window Title', type: 'text', description: 'Workspace title shown in chrome and preview.' },
      { key: 'theme', label: 'Chrome Theme (dark/light)', type: 'text', description: 'Set dark or light window surface.' },
      { key: 'radius', label: 'Corner Radius (px)', type: 'range', min: 4, max: 28, step: 2, description: 'Outer window border radius.' },
      { key: 'showLock', label: 'HTTPS Lock Badge (0/1)', type: 'range', min: 0, max: 1, step: 1, description: 'Toggle the green HTTPS lock icon.' },
    ],
    sourceCode: browserFrameSource,
  },
  {
    id: 'terminal-frame',
    name: 'TerminalFrame',
    fileName: 'TerminalFrame.jsx',
    category: 'Mockup Frames',
    usesWebGL: false,
    license: 'MIT',
    description:
      'Developer CLI terminal frame with window controls, 1-click Copy button, prompt accent, and command output.',
    defaultProps: {
      title: 'zsh — ~/projects/app',
      command: 'npx shadcn@latest add https://developrkit.netlify.app/r/browser-frame.json',
      outputLine: '✓ Installed components/ui/browser-frame.jsx cleanly.',
      accentColor: '#10b981',
      theme: 'dark',
      radius: 14,
    },
    controls: [
      { key: 'title', label: 'Shell Title', type: 'text', description: 'Title bar label centered above the terminal.' },
      { key: 'command', label: 'CLI Command', type: 'text', description: 'Command shown after the prompt and copied on click.' },
      { key: 'outputLine', label: 'Output Message', type: 'text', description: 'Primary output status line beneath command.' },
      { key: 'accentColor', label: 'Prompt Accent', type: 'color', description: 'Color applied to the prompt symbol and success line.' },
      { key: 'theme', label: 'Theme (dark/light)', type: 'text', description: 'Set dark or light terminal surface.' },
      { key: 'radius', label: 'Corner Radius (px)', type: 'range', min: 4, max: 28, step: 2, description: 'Outer terminal border radius.' },
    ],
    sourceCode: terminalFrameSource,
  },
  {
    id: 'phone-frame',
    name: 'PhoneFrame',
    fileName: 'PhoneFrame.jsx',
    category: 'Mockup Frames',
    usesWebGL: false,
    license: 'MIT',
    description:
      'Responsive iPhone device bezel with Dynamic Island, status bar indicators, and customizable screen slot.',
    defaultProps: {
      appTitle: 'Pocket Studio',
      statusTime: '9:41',
      theme: 'dark',
      accentColor: '#6366f1',
      bezelWidth: 8,
    },
    controls: [
      { key: 'appTitle', label: 'App Screen Title', type: 'text', description: 'Header label inside the sample mobile view.' },
      { key: 'statusTime', label: 'Status Bar Time', type: 'text', description: 'Clock text shown in top-left status bar.' },
      { key: 'theme', label: 'Screen Theme (dark/light)', type: 'text', description: 'Set dark or light device & screen appearance.' },
      { key: 'accentColor', label: 'App Accent Color', type: 'color', description: 'Primary brand color inside the mobile screen.' },
      { key: 'bezelWidth', label: 'Bezel Width (px)', type: 'range', min: 4, max: 14, step: 1, description: 'Outer anodized frame thickness in pixels.' },
    ],
    sourceCode: phoneFrameSource,
  },
];

function formatJsLiteral(value) {
  if (typeof value === 'number') return String(value);
  const escaped = String(value ?? '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  return `'${escaped}'`;
}

// Bake live Playground control values directly into the copied JSX defaults
export function buildLabSourceWithProps(component, tunedProps) {
  if (!component?.sourceCode) return '';
  let nextSource = component.sourceCode;
  const merged = { ...component.defaultProps, ...(tunedProps || {}) };

  Object.entries(merged).forEach(([key, val]) => {
    const pattern = new RegExp(
      `(^[ \\t]*${key}\\s*=\\s*)([^,\\n]+)(,)`,
      'm'
    );
    if (pattern.test(nextSource)) {
      nextSource = nextSource.replace(
        pattern,
        (_, prefix, _oldVal, suffix) => `${prefix}${formatJsLiteral(val)}${suffix}`
      );
    }
  });

  return nextSource;
}

// Generate a ready-to-paste JSX usage snippet for the tuned component
export function buildLabUsageSnippet(component, tunedProps) {
  const merged = { ...component.defaultProps, ...(tunedProps || {}) };
  const propLines = Object.entries(merged).map(([key, val]) =>
    typeof val === 'number' ? `  ${key}={${val}}` : `  ${key}="${String(val).replace(/"/g, '&quot;')}"`
  );

  return [
    `import ${component.name} from './components/lab/${component.fileName}';`,
    '',
    'export default function Example() {',
    '  return (',
    `    <${component.name}`,
    ...propLines,
    '    />',
    '  );',
    '}',
  ].join('\n');
}

// Generate a concise AI coding prompt for Cursor / Claude Code / Antigravity
export function buildLabAiPrompt(component, tunedProps) {
  const merged = { ...component.defaultProps, ...(tunedProps || {}) };
  const propsJson = JSON.stringify(merged, null, 2);

  return [
    `Integrate the "${component.name}" (${component.category}, ${component.license} license) component into this React + Tailwind project:`,
    component.attribution ? `- Preserve license notice: ${component.attribution}` : null,
    `- Component description: ${component.description}`,
    `- Keep it zero-dependency (standard React + Tailwind CSS${component.usesWebGL ? ' + native WebGL' : ' + lucide-react'}) and respect prefers-reduced-motion.`,
    '',
    'Use these tuned configuration props:',
    '```json',
    propsJson,
    '```',
  ]
    .filter(Boolean)
    .join('\n');
}

