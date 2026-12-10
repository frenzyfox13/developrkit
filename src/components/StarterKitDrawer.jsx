// ============================================================================
// StarterKitDrawer Component — DeveloprKit
// Slide-over drawer showing the user's pinned Theme, Color Palette, Font
// Pairing, and up to 24 SVG Icons persisted in localStorage.
// Generates and exports:
//   1. Combined DESIGN.md (Copy + Download DESIGN.md)
//   2. Combined tokens.css (Copy + Download tokens.css)
//   3. Combined AI Build Prompt for Cursor / Claude Code / Antigravity
// ============================================================================

import { useEffect, useMemo, useState } from 'react';
import {
  X,
  Trash2,
  Copy,
  Download,
  Check,
  Sparkles,
  Package,
  Palette,
  Type,
  Shapes,
  ArrowRight,
  Bot,
  Share2,
  Terminal,
  Cpu,
} from 'lucide-react';

const REGISTRY_ORIGIN = 'https://developrkit.netlify.app/r';

const BOOTSTRAP_SKILL_DIRS = [
  '.cursor/skills',
  '.agent/skills',
  '.claude/skills',
];

function formatGoogleFontQuery(family, weights) {
  const encoded = encodeURIComponent(family).replace(/%20/g, '+');
  if (weights && weights.includes(';')) {
    return `${encoded}:wght@${weights}`;
  }
  return encoded;
}

function getGoogleFontsImportUrl(headingFont, bodyFont, headingWeights, bodyWeights) {
  const families = [
    formatGoogleFontQuery(headingFont, headingWeights),
    bodyFont && bodyFont !== headingFont
      ? formatGoogleFontQuery(bodyFont, bodyWeights)
      : null,
  ]
    .filter(Boolean)
    .join('&family=');

  return `https://fonts.googleapis.com/css2?family=${families}&display=swap`;
}

function sanitizeSvgMarkup(rawSvg) {
  return String(rawSvg || '')
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/\son\w+="[^"]*"/gi, '');
}

// ============================================================================
// Combined Kit Generators (tokens.css, DESIGN.md, AI Build Prompt)
// ============================================================================

function buildCombinedTokensCss(kit) {
  const { theme, palette, font } = kit;
  const headingFont = font?.heading || theme?.fonts?.heading || 'Inter';
  const headingFallback = font?.headingFallback || 'sans-serif';
  const bodyFont = font?.body || theme?.fonts?.body || 'Inter';
  const bodyFallback = font?.bodyFallback || 'sans-serif';
  const radius = theme?.radius || '8px';

  const lines = [
    '/* ==========================================================================',
    '   My Starter Kit Tokens — Generated with DeveloprKit',
    '   ========================================================================== */',
    '',
    ':root {',
  ];

  if (theme?.colors) {
    lines.push(`  /* Theme: ${theme.name} */`);
    lines.push(`  --color-bg: ${theme.colors.bg};`);
    lines.push(`  --color-surface: ${theme.colors.surface};`);
    lines.push(`  --color-text: ${theme.colors.text};`);
    lines.push(`  --color-muted: ${theme.colors.muted};`);
    lines.push(`  --color-primary: ${theme.colors.primary};`);
    lines.push(`  --color-accent: ${theme.colors.accent};`);
    lines.push(`  --color-border: ${theme.colors.border};`);
  }

  if (palette?.colors?.length) {
    lines.push(`  /* Palette: ${palette.name} */`);
    palette.colors.forEach((hex, idx) => {
      lines.push(`  --palette-${idx + 1}: ${hex};`);
    });
    if (!theme?.colors) {
      lines.push(`  --color-bg: ${palette.colors[0]};`);
      lines.push(`  --color-surface: ${palette.colors[1] || palette.colors[0]};`);
      lines.push(`  --color-text: ${palette.colors[2] || '#18181B'};`);
      lines.push(`  --color-primary: ${palette.colors[3] || palette.colors[0]};`);
      lines.push(`  --color-border: ${palette.colors[4] || '#E4E4E7'};`);
    }
  }

  lines.push('');
  lines.push(`  /* Typography */`);
  lines.push(`  --font-heading: '${headingFont}', ${headingFallback};`);
  lines.push(`  --font-body: '${bodyFont}', ${bodyFallback};`);
  lines.push(`  --radius: ${radius};`);
  lines.push('}');
  lines.push('');

  return lines.join('\n');
}

function buildCombinedDesignMd(kit) {
  const { theme, palette, font, icons } = kit;
  const headingFont = font?.heading || theme?.fonts?.heading || 'Inter';
  const bodyFont = font?.body || theme?.fonts?.body || 'Inter';
  const headingFallback = font?.headingFallback || 'sans-serif';
  const bodyFallback = font?.bodyFallback || 'sans-serif';
  const radius = theme?.radius || '8px';
  const fontsUrl = getGoogleFontsImportUrl(
    headingFont,
    bodyFont,
    font?.headingWeights,
    font?.bodyWeights
  );

  const sections = [
    '# DESIGN.md — My Starter Kit',
    '',
    '> Exported from DeveloprKit (https://github.com/frenzyfox13/developrkit)',
    '',
  ];

  sections.push('## 1. Color System');
  if (theme?.colors) {
    sections.push(`- **Base Theme:** ${theme.name} (${theme.category} · ${theme.mode})`);
    sections.push(`- **Background:** \`${theme.colors.bg}\``);
    sections.push(`- **Surface:** \`${theme.colors.surface}\``);
    sections.push(`- **Primary Text:** \`${theme.colors.text}\``);
    sections.push(`- **Muted Text:** \`${theme.colors.muted}\``);
    sections.push(`- **Primary CTA:** \`${theme.colors.primary}\``);
    sections.push(`- **Accent:** \`${theme.colors.accent}\``);
    sections.push(`- **Border:** \`${theme.colors.border}\``);
  }
  if (palette?.colors?.length) {
    sections.push(`- **Pinned Palette (${palette.name}):** ${palette.colors.map((c) => `\`${c}\``).join(', ')}`);
  }
  if (!theme && !palette) {
    sections.push('- *No theme or palette pinned yet — defaults applied.*');
  }
  sections.push('');

  sections.push('## 2. Typography & Google Fonts');
  sections.push(`- **Heading Font:** \`${headingFont}\`, ${headingFallback}`);
  sections.push(`- **Body Font:** \`${bodyFont}\`, ${bodyFallback}`);
  sections.push(`- **Google Fonts Import:** \`${fontsUrl}\``);
  sections.push(`- **Base Border Radius:** \`${radius}\``);
  sections.push('');

  if (theme?.rules?.length) {
    sections.push('## 3. Design System Rules');
    theme.rules.forEach((rule) => sections.push(`- ${rule}`));
    sections.push('');
  }

  sections.push(`## ${theme?.rules?.length ? '4' : '3'}. Pinned Icons (${icons.length})`);
  if (icons.length > 0) {
    sections.push(
      icons.map((icon) => `- \`${icon.prefix}:${icon.name}\``).join('\n')
    );
  } else {
    sections.push('- *No icons pinned yet.*');
  }
  sections.push('');

  sections.push('## CSS Variables');
  sections.push('```css');
  sections.push(buildCombinedTokensCss(kit).trimEnd());
  sections.push('```');
  sections.push('');

  return sections.join('\n');
}

function stripYamlFrontmatter(skillMd) {
  return String(skillMd || '')
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n*/, '')
    .trim();
}

function buildCombinedSkillMd(kit) {
  const { theme, palette, font } = kit;
  const skills = Array.isArray(kit.skills) ? kit.skills : [];
  const headingFont = font?.heading || theme?.fonts?.heading || 'Inter';
  const bodyFont = font?.body || theme?.fonts?.body || 'Inter';

  const lines = [
    '---',
    'name: developrkit-starter-skill',
    'description: Combined design tokens, typography, and frontend craft rules exported from DeveloprKit Starter Kit.',
    '---',
    '',
    '# DeveloprKit Starter Kit — Combined Agent Skill',
    '',
  ];

  if (theme) {
    lines.push(`## Theme System: ${theme.name}`);
    lines.push(`- Mode: \`${theme.mode}\`, Base Radius: \`${theme.radius}\``);
    lines.push(
      `- Colors: bg \`${theme.colors.bg}\`, surface \`${theme.colors.surface}\`, text \`${theme.colors.text}\`, muted \`${theme.colors.muted}\`, primary \`${theme.colors.primary}\`, accent \`${theme.colors.accent}\`, border \`${theme.colors.border}\``
    );
    lines.push(
      `- Typography: Heading \`${headingFont}\`, Body \`${bodyFont}\``
    );
    if (theme.rules?.length) {
      theme.rules.forEach((rule) => lines.push(`- ${rule}`));
    }
    lines.push('');
  } else if (palette || font) {
    lines.push('## Visual Tokens');
    if (palette?.colors?.length) {
      lines.push(`- Palette (${palette.name}): ${palette.colors.map((c) => `\`${c}\``).join(', ')}`);
    }
    if (font) {
      lines.push(`- Typography: Heading \`${headingFont}\`, Body \`${bodyFont}\``);
    }
    lines.push('');
  }

  skills.forEach((skill) => {
    const body = stripYamlFrontmatter(skill.skillMd);
    if (body) {
      lines.push(body);
      lines.push('');
    }
  });

  return lines.join('\n').trim() + '\n';
}

function buildChainedShadcnCommand(kit) {
  const urls = [];
  if (kit.theme?.slug) {
    urls.push(`${REGISTRY_ORIGIN}/theme-${kit.theme.slug}.json`);
  }
  const labItems = Array.isArray(kit.labComponents) ? kit.labComponents : [];
  labItems.forEach((item) => {
    urls.push(`${REGISTRY_ORIGIN}/${item.id}.json`);
  });

  if (urls.length === 0) {
    return `npx shadcn@latest add ${REGISTRY_ORIGIN}/index.json`;
  }
  return `npx shadcn@latest add ${urls.join(' ')}`;
}

function buildAiKitPrompt(kit) {
  const { theme, palette, font, icons } = kit;
  const skills = Array.isArray(kit.skills) ? kit.skills : [];
  const labItems = Array.isArray(kit.labComponents) ? kit.labComponents : [];
  const headingFont = font?.heading || theme?.fonts?.heading || 'Inter';
  const bodyFont = font?.body || theme?.fonts?.body || 'Inter';
  const fontsUrl = getGoogleFontsImportUrl(
    headingFont,
    bodyFont,
    font?.headingWeights,
    font?.bodyWeights
  );

  const lines = [
    'Build and style this web interface using my DeveloprKit Master Starter Kit:',
    '',
  ];

  const registryUrls = [];
  if (theme?.slug) registryUrls.push(`${REGISTRY_ORIGIN}/theme-${theme.slug}.json`);
  labItems.forEach((item) => registryUrls.push(`${REGISTRY_ORIGIN}/${item.id}.json`));

  if (registryUrls.length > 0) {
    lines.push('## Installable shadcn Registry URLs & Command');
    lines.push(`Run: \`npx shadcn@latest add ${registryUrls.join(' ')}\``);
    registryUrls.forEach((url) => lines.push(`- ${url}`));
    lines.push('');
  }

  if (theme) {
    lines.push(
      `- Theme System: ${theme.name} (${theme.mode} mode, border radius ${theme.radius})`
    );
    lines.push(
      `  bg=${theme.colors.bg}, surface=${theme.colors.surface}, text=${theme.colors.text}, primary=${theme.colors.primary}, border=${theme.colors.border}`
    );
  }
  if (palette) {
    lines.push(
      `- Color Palette (${palette.name}): ${palette.colors.join(', ')}`
    );
  }
  lines.push(`- Typography: Heading='${headingFont}', Body='${bodyFont}'`);
  lines.push(`- Google Fonts URL: ${fontsUrl}`);
  if (icons.length > 0) {
    lines.push(
      `- Pinned Icons: ${icons.map((i) => `${i.prefix}:${i.name}`).join(', ')}`
    );
  }
  if (labItems.length > 0) {
    lines.push(
      `- Pinned Lab Components: ${labItems.map((l) => `${l.name} (${REGISTRY_ORIGIN}/${l.id}.json)`).join(', ')}`
    );
  }
  if (theme?.rules?.length) {
    lines.push('- Theme Rules:');
    theme.rules.forEach((r) => lines.push(`  * ${r}`));
  }
  if (skills.length > 0) {
    lines.push('');
    lines.push('## Applied SKILL.md Rules');
    skills.forEach((skill) => {
      lines.push('');
      lines.push(`### ${skill.name}`);
      lines.push(stripYamlFrontmatter(skill.skillMd));
    });
  }
  lines.push('');
  lines.push(
    '- Ensure accessible WCAG AA+ contrast, subtle 1px borders, and responsive mobile layout.'
  );

  return lines.join('\n');
}

function buildTerminalBootstrapper({
  skillDir,
  designMd,
  tokensCss,
  skills,
  hasTheme,
  combinedSkillMd,
}) {
  const blocks = [
    `cat << 'EOF' > DESIGN.md\n${designMd.trimEnd()}\nEOF`,
    `cat << 'EOF' > tokens.css\n${tokensCss.trimEnd()}\nEOF`,
  ];

  if (skills.length > 0) {
    skills.forEach((skill) => {
      blocks.push(
        `mkdir -p ${skillDir}/${skill.id} && cat << 'EOF' > ${skillDir}/${skill.id}/SKILL.md\n${String(skill.skillMd || '').trimEnd()}\nEOF`
      );
    });
  } else if (hasTheme) {
    blocks.push(
      `mkdir -p ${skillDir}/developrkit-starter && cat << 'EOF' > ${skillDir}/developrkit-starter/SKILL.md\n${combinedSkillMd.trimEnd()}\nEOF`
    );
  }

  return blocks.join('\n');
}

// ============================================================================
// Main Slide-Over Drawer Component
// ============================================================================
export default function StarterKitDrawer({
  isOpen,
  starterKit,
  onClose,
  onRemoveTheme,
  onRemovePalette,
  onRemoveFont,
  onRemoveIcon,
  onRemoveSkill,
  onRemoveLab,
  onClearKit,
  onGetShareUrl,
  onNavigateTab,
  showToast,
}) {
  const [copiedKey, setCopiedKey] = useState('');
  const [bootstrapDir, setBootstrapDir] = useState(BOOTSTRAP_SKILL_DIRS[0]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const combinedDesignMd = useMemo(
    () => buildCombinedDesignMd(starterKit),
    [starterKit]
  );
  const combinedTokensCss = useMemo(
    () => buildCombinedTokensCss(starterKit),
    [starterKit]
  );
  const combinedAiPrompt = useMemo(
    () => buildAiKitPrompt(starterKit),
    [starterKit]
  );
  const combinedSkillMd = useMemo(
    () => buildCombinedSkillMd(starterKit),
    [starterKit]
  );
  const pinnedSkills = Array.isArray(starterKit.skills)
    ? starterKit.skills
    : [];
  const pinnedLab = Array.isArray(starterKit.labComponents)
    ? starterKit.labComponents
    : [];
  const chainedShadcnCmd = useMemo(
    () => buildChainedShadcnCommand(starterKit),
    [starterKit]
  );
  const hasRegistrySelection = Boolean(starterKit.theme?.slug) || pinnedLab.length > 0;
  const terminalBootstrapCmd = useMemo(
    () =>
      buildTerminalBootstrapper({
        skillDir: bootstrapDir,
        designMd: combinedDesignMd,
        tokensCss: combinedTokensCss,
        skills: pinnedSkills,
        hasTheme: Boolean(starterKit.theme),
        combinedSkillMd,
      }),
    [
      bootstrapDir,
      combinedDesignMd,
      combinedTokensCss,
      pinnedSkills,
      starterKit.theme,
      combinedSkillMd,
    ]
  );

  if (!isOpen) return null;

  const hasCombinedSkill = Boolean(starterKit.theme) || pinnedSkills.length > 0;

  const totalCount =
    (starterKit.theme ? 1 : 0) +
    (starterKit.palette ? 1 : 0) +
    (starterKit.font ? 1 : 0) +
    starterKit.icons.length +
    pinnedSkills.length +
    pinnedLab.length;

  const copyText = async (text, toastText, flashKey) => {
    try {
      await navigator.clipboard.writeText(text);
      if (showToast) showToast(toastText);
      setCopiedKey(flashKey);
      setTimeout(() => {
        setCopiedKey((current) => (current === flashKey ? '' : current));
      }, 1200);
    } catch {
      if (showToast) showToast('Clipboard unavailable — please copy manually.');
    }
  };

  const downloadFile = (content, filename, mimeType = 'text/plain;charset=utf-8') => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
    if (showToast) showToast(`Downloaded ${filename}`);
  };

  const jumpTo = (tabId) => {
    if (onNavigateTab) onNavigateTab(tabId);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-zinc-950/50 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="starter-kit-title"
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between gap-3 border-b border-zinc-200 px-5 py-4 dark:border-zinc-800">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100">
              <Package className="h-4 w-4" />
            </span>
            <div>
              <h2
                id="starter-kit-title"
                className="text-sm font-semibold text-zinc-900 dark:text-zinc-100"
              >
                My Starter Kit
              </h2>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                {totalCount} {totalCount === 1 ? 'item' : 'items'} pinned locally
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {totalCount > 0 && (
              <button
                type="button"
                onClick={onClearKit}
                className="inline-flex h-8 items-center gap-1 rounded-md border border-zinc-200 px-2.5 text-[11px] font-medium text-zinc-600 transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-rose-900 dark:hover:bg-rose-950/40 dark:hover:text-rose-300"
              >
                <Trash2 className="h-3 w-3" />
                <span>Clear All</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-zinc-200 p-1.5 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
              aria-label="Close Starter Kit drawer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Pinned Slots */}
        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {/* 1. Pinned Theme Slot */}
          <div className="rounded-xl border border-zinc-200 bg-zinc-50/60 p-3.5 dark:border-zinc-800 dark:bg-zinc-900/30">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                <Sparkles className="h-3 w-3" />
                <span>Pinned Theme</span>
              </span>
              {starterKit.theme && (
                <button
                  type="button"
                  onClick={onRemoveTheme}
                  className="rounded p-0.5 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
                  aria-label="Remove pinned theme"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {starterKit.theme ? (
              <div className="mt-2.5 flex items-center justify-between gap-3 rounded-lg border border-zinc-200 bg-white p-2.5 dark:border-zinc-800 dark:bg-zinc-950">
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                    {starterKit.theme.name}
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                    {starterKit.theme.category} · {starterKit.theme.radius}
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  {[
                    starterKit.theme.colors.bg,
                    starterKit.theme.colors.surface,
                    starterKit.theme.colors.primary,
                    starterKit.theme.colors.accent,
                  ].map((hex, i) => (
                    <span
                      key={i}
                      className="h-4 w-4 rounded border border-black/15 dark:border-white/15"
                      style={{ backgroundColor: hex }}
                      title={hex}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => jumpTo('themes')}
                className="mt-2 flex w-full items-center justify-between rounded-lg border border-dashed border-zinc-300 bg-white px-3 py-2.5 text-xs text-zinc-500 transition-colors hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-zinc-100"
              >
                <span>Pin a starter theme from Full Themes</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* 2. Pinned Palette Slot */}
          <div className="rounded-xl border border-zinc-200 bg-zinc-50/60 p-3.5 dark:border-zinc-800 dark:bg-zinc-900/30">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                <Palette className="h-3 w-3" />
                <span>Pinned Palette</span>
              </span>
              {starterKit.palette && (
                <button
                  type="button"
                  onClick={onRemovePalette}
                  className="rounded p-0.5 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
                  aria-label="Remove pinned palette"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {starterKit.palette ? (
              <div className="mt-2.5 rounded-lg border border-zinc-200 bg-white p-2.5 dark:border-zinc-800 dark:bg-zinc-950">
                <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                  {starterKit.palette.name}
                </div>
                <div className="mt-2 grid grid-cols-5 gap-1">
                  {starterKit.palette.colors.map((hex, i) => (
                    <div key={i} className="text-center">
                      <div
                        className="h-5 w-full rounded border border-black/10 dark:border-white/10"
                        style={{ backgroundColor: hex }}
                      />
                      <span className="mt-0.5 block font-mono text-[9px] text-zinc-500 dark:text-zinc-400">
                        {hex.slice(1)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => jumpTo('palettes')}
                className="mt-2 flex w-full items-center justify-between rounded-lg border border-dashed border-zinc-300 bg-white px-3 py-2.5 text-xs text-zinc-500 transition-colors hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-zinc-100"
              >
                <span>Pin a palette from Color Palettes</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* 3. Pinned Font Pairing Slot */}
          <div className="rounded-xl border border-zinc-200 bg-zinc-50/60 p-3.5 dark:border-zinc-800 dark:bg-zinc-900/30">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                <Type className="h-3 w-3" />
                <span>Pinned Font Pairing</span>
              </span>
              {starterKit.font && (
                <button
                  type="button"
                  onClick={onRemoveFont}
                  className="rounded p-0.5 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
                  aria-label="Remove pinned font pairing"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {starterKit.font ? (
              <div className="mt-2.5 rounded-lg border border-zinc-200 bg-white p-2.5 dark:border-zinc-800 dark:bg-zinc-950">
                <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                  {starterKit.font.heading} + {starterKit.font.body}
                </div>
                <div className="mt-0.5 font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                  Vibe: {starterKit.font.vibe || 'Custom'}
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => jumpTo('fonts')}
                className="mt-2 flex w-full items-center justify-between rounded-lg border border-dashed border-zinc-300 bg-white px-3 py-2.5 text-xs text-zinc-500 transition-colors hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-zinc-100"
              >
                <span>Pin a pairing from Font Pairings</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* 4. Pinned Icons Slot (up to 24) */}
          <div className="rounded-xl border border-zinc-200 bg-zinc-50/60 p-3.5 dark:border-zinc-800 dark:bg-zinc-900/30">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                <Shapes className="h-3 w-3" />
                <span>Pinned Icons ({starterKit.icons.length}/24)</span>
              </span>
            </div>

            {starterKit.icons.length > 0 ? (
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {starterKit.icons.map((icon) => (
                  <div
                    key={icon.id}
                    className="group relative flex flex-col items-center rounded-lg border border-zinc-200 bg-white p-2 text-center dark:border-zinc-800 dark:bg-zinc-950"
                  >
                    <button
                      type="button"
                      onClick={() => onRemoveIcon(icon)}
                      className="absolute right-1 top-1 rounded p-0.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                      aria-label={`Remove ${icon.name}`}
                    >
                      <X className="h-3 w-3" />
                    </button>

                    <div
                      className="mt-1 flex h-7 w-7 items-center justify-center text-zinc-800 dark:text-zinc-100 [&_svg]:h-5 [&_svg]:w-5"
                      dangerouslySetInnerHTML={{
                        __html: sanitizeSvgMarkup(icon.svg),
                      }}
                    />

                    <span className="mt-1 w-full truncate font-mono text-[9px] text-zinc-500 dark:text-zinc-400">
                      {icon.name}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => jumpTo('icons')}
                className="mt-2 flex w-full items-center justify-between rounded-lg border border-dashed border-zinc-300 bg-white px-3 py-2.5 text-xs text-zinc-500 transition-colors hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-zinc-100"
              >
                <span>Pin icons from SVG Icons</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* 5. Pinned AI Skills Slot */}
          <div className="rounded-xl border border-zinc-200 bg-zinc-50/60 p-3.5 dark:border-zinc-800 dark:bg-zinc-900/30">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                <Bot className="h-3 w-3" />
                <span>Pinned AI Skills ({pinnedSkills.length})</span>
              </span>
            </div>

            {pinnedSkills.length > 0 ? (
              <div className="mt-2.5 space-y-2">
                {pinnedSkills.map((skill) => (
                  <div
                    key={skill.id}
                    className="flex items-center justify-between gap-2 rounded-lg border border-zinc-200 bg-white px-2.5 py-2 dark:border-zinc-800 dark:bg-zinc-950"
                  >
                    <div className="min-w-0">
                      <div className="truncate font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        {skill.name}
                      </div>
                      <div className="truncate text-[10px] text-zinc-500 dark:text-zinc-400">
                        {skill.category}
                      </div>
                    </div>

                    {onRemoveSkill && (
                      <button
                        type="button"
                        onClick={() => onRemoveSkill(skill)}
                        className="shrink-0 rounded p-0.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                        aria-label={`Remove ${skill.name} skill`}
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => jumpTo('skills')}
                className="mt-2 flex w-full items-center justify-between rounded-lg border border-dashed border-zinc-300 bg-white px-3 py-2.5 text-xs text-zinc-500 transition-colors hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-zinc-100"
              >
                <span>Pin SKILL.md rules from AI Skills</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
          {/* 6. Pinned Lab Components Slot */}
          <div className="rounded-xl border border-zinc-200 bg-zinc-50/60 p-3.5 dark:border-zinc-800 dark:bg-zinc-900/30">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                <Cpu className="h-3 w-3" />
                <span>Pinned Lab Components ({pinnedLab.length})</span>
              </span>
            </div>

            {pinnedLab.length > 0 ? (
              <div className="mt-2.5 space-y-2">
                {pinnedLab.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-2 rounded-lg border border-zinc-200 bg-white px-2.5 py-2 dark:border-zinc-800 dark:bg-zinc-950"
                  >
                    <div className="min-w-0">
                      <div className="truncate font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        {item.name}
                      </div>
                      <div className="truncate text-[10px] text-zinc-500 dark:text-zinc-400">
                        {item.category} &middot; /r/{item.id}.json
                      </div>
                    </div>

                    {onRemoveLab && (
                      <button
                        type="button"
                        onClick={() => onRemoveLab(item)}
                        className="shrink-0 rounded p-0.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                        aria-label={`Remove ${item.name}`}
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => jumpTo('lab')}
                className="mt-2 flex w-full items-center justify-between rounded-lg border border-dashed border-zinc-300 bg-white px-3 py-2.5 text-xs text-zinc-500 transition-colors hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-zinc-100"
              >
                <span>Pin WebGL/UI components from Lab</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Export Footer: Chained shadcn CLI, Share Link, Terminal Bootstrapper, DESIGN.md, tokens.css & Master Prompt */}
        <div className="max-h-[48vh] space-y-2 overflow-y-auto border-t border-zinc-200 bg-zinc-50/80 p-3.5 sm:p-4 dark:border-zinc-800 dark:bg-zinc-900/40">
          {/* Row 0a: Chained shadcn CLI Installer (Theme + Lab Components) */}
          <div className="space-y-1.5 rounded-lg border border-zinc-200 bg-white p-2 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-medium text-zinc-500 dark:text-zinc-400">
                {hasRegistrySelection
                  ? 'Chained shadcn CLI (Theme + Lab):'
                  : 'Registry CLI (Index):'}
              </span>
            </div>
            <div className="flex items-center gap-1.5 rounded bg-zinc-950 px-2.5 py-1.5 text-zinc-100">
              <code className="flex-1 overflow-x-auto whitespace-nowrap font-mono text-[10px]">
                {chainedShadcnCmd}
              </code>
              <button
                type="button"
                onClick={() =>
                  copyText(
                    chainedShadcnCmd,
                    'Copied chained shadcn CLI install command!',
                    'kit-chained-cli'
                  )
                }
                className="inline-flex h-6 shrink-0 items-center gap-1 whitespace-nowrap rounded border border-zinc-800 bg-zinc-900 px-2 text-[10px] font-medium text-zinc-200 hover:bg-zinc-800"
              >
                {copiedKey === 'kit-chained-cli' ? (
                  <Check className="h-3 w-3 shrink-0 text-emerald-400" />
                ) : (
                  <Copy className="h-3 w-3 shrink-0" />
                )}
                <span>{copiedKey === 'kit-chained-cli' ? 'Copied' : 'Copy CLI'}</span>
              </button>
            </div>
          </div>

          {/* Row 0b: Shareable ?kit= URL + Terminal Target Pills */}
          {onGetShareUrl && (
            <button
              type="button"
              onClick={() =>
                copyText(
                  onGetShareUrl(),
                  'Copied shareable Starter Kit link!',
                  'kit-share'
                )
              }
              className="inline-flex h-8 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-indigo-200 bg-indigo-50/70 px-3 text-[11px] font-medium text-indigo-800 transition-colors hover:border-indigo-300 hover:bg-indigo-100/80 dark:border-indigo-900/60 dark:bg-indigo-950/35 dark:text-indigo-200 dark:hover:bg-indigo-950/60"
            >
              {copiedKey === 'kit-share' ? (
                <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
              ) : (
                <Share2 className="h-3.5 w-3.5 shrink-0" />
              )}
              <span>
                {copiedKey === 'kit-share'
                  ? 'Share Link Copied!'
                  : 'Copy Share Link (?kit=)'}
              </span>
            </button>
          )}

          {/* Terminal Bootstrapper Target Toggle + 1-Paste Command Copy */}
          <div className="space-y-1.5 rounded-lg border border-zinc-200 bg-white p-2 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex flex-wrap items-center justify-between gap-1">
              <span className="text-[10px] font-medium text-zinc-500 dark:text-zinc-400">
                Bootstrap target:
              </span>
              <div className="flex items-center gap-1">
                {BOOTSTRAP_SKILL_DIRS.map((dir) => (
                  <button
                    key={dir}
                    type="button"
                    onClick={() => setBootstrapDir(dir)}
                    className={`inline-flex h-6 shrink-0 items-center whitespace-nowrap rounded border px-1.5 font-mono text-[9px] font-medium transition-colors ${
                      bootstrapDir === dir
                        ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                        : 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800'
                    }`}
                  >
                    {dir}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                copyText(
                  terminalBootstrapCmd,
                  `Copied 1-paste Terminal Bootstrapper (${bootstrapDir})`,
                  'kit-bootstrap'
                )
              }
              className="inline-flex h-8 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-zinc-200 bg-zinc-50 px-2.5 text-[11px] font-medium text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              {copiedKey === 'kit-bootstrap' ? (
                <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
              ) : (
                <Terminal className="h-3.5 w-3.5 shrink-0" />
              )}
              <span>
                {copiedKey === 'kit-bootstrap'
                  ? 'Bootstrapper Command Copied!'
                  : 'Copy Terminal Bootstrapper'}
              </span>
            </button>
          </div>

          {/* Row 1: Combined DESIGN.md */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() =>
                copyText(
                  combinedDesignMd,
                  'Copied combined DESIGN.md to clipboard.',
                  'kit-design'
                )
              }
              className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
            >
              {copiedKey === 'kit-design' ? (
                <Check className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>Copy DESIGN.md</span>
            </button>

            <button
              type="button"
              onClick={() =>
                downloadFile(
                  combinedDesignMd,
                  'DESIGN.md',
                  'text/markdown;charset=utf-8'
                )
              }
              className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download DESIGN.md</span>
            </button>
          </div>

          {/* Row 2: Combined tokens.css */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() =>
                copyText(
                  combinedTokensCss,
                  'Copied combined tokens.css to clipboard.',
                  'kit-css'
                )
              }
              className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
            >
              {copiedKey === 'kit-css' ? (
                <Check className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>Copy tokens.css</span>
            </button>

            <button
              type="button"
              onClick={() =>
                downloadFile(
                  combinedTokensCss,
                  'tokens.css',
                  'text/css;charset=utf-8'
                )
              }
              className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download tokens.css</span>
            </button>
          </div>

          {/* Row 2b: Combined SKILL.md (when 1+ skills or a theme is pinned) */}
          {hasCombinedSkill && (
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() =>
                  copyText(
                    combinedSkillMd,
                    'Copied combined SKILL.md to clipboard.',
                    'kit-skill'
                  )
                }
                className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
              >
                {copiedKey === 'kit-skill' ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>Copy SKILL.md</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  downloadFile(
                    combinedSkillMd,
                    'SKILL.md',
                    'text/markdown;charset=utf-8'
                  )
                }
                className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download SKILL.md</span>
              </button>
            </div>
          )}

          {/* Row 3: Copy Master AI Build Prompt */}
          <button
            type="button"
            onClick={() =>
              copyText(
                combinedAiPrompt,
                'Copied Master AI Prompt with registry URLs & SKILL.md rules.',
                'kit-prompt'
              )
            }
            className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg bg-zinc-900 px-3 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            {copiedKey === 'kit-prompt' ? (
              <Check className="h-3.5 w-3.5 text-emerald-400 dark:text-emerald-600" />
            ) : (
              <Sparkles className="h-3.5 w-3.5" />
            )}
            <span>
              {copiedKey === 'kit-prompt'
                ? 'Copied Master AI Prompt!'
                : 'Copy Master AI Prompt'}
            </span>
          </button>
        </div>
      </aside>
    </div>
  );
}

