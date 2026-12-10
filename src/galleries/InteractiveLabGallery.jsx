// ============================================================================
// Interactive Lab Gallery — DeveloprKit (21st.dev-Style React + WebGL/3D Lab)
// Features:
//   - Category filter pills with live counts (All 5, 3D & Sphere, WebGL Shader, Interactive)
//   - Zero-lag gallery grid (live CSS previews for non-WebGL cards + crisp
//     lightweight thumbnails for WebGL cards so contexts stay fast)
//   - 21st.dev + skinsui.dev-style Playground modal with:
//       * Preview | Code stage switch + Light / Dark surface toggle
//       * Right-side dynamic Controls panel (range, color, text + Reset all)
//       * Clean Installation (npm/pnpm/yarn/bun + AI Fetch Prompt), Usage & Props
//       * Bottom bar: Copy React JSX (with tuned props), Copy Usage Snippet,
//         and Copy AI Prompt
// Add new components to src/components/lab/ and src/data/labComponents.js.
// ============================================================================

import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Play,
  Copy,
  Check,
  Sparkles,
  Code2,
  RotateCcw,
  Sun,
  Moon,
  X,
  Cpu,
  SlidersHorizontal,
  Eye,
  Terminal,
  Table2,
  Bot,
  Plus,
} from 'lucide-react';
import {
  LAB_CATEGORIES,
  LAB_COMPONENTS,
  buildLabSourceWithProps,
  buildLabUsageSnippet,
  buildLabAiPrompt,
} from '../data/labComponents.js';
import ClosingTiles from '../components/lab/ClosingTiles.jsx';
import WebGLAurora from '../components/lab/WebGLAurora.jsx';
import WebGLShaderOrb from '../components/lab/WebGLShaderOrb.jsx';
import SpotlightTiltCard from '../components/lab/SpotlightTiltCard.jsx';
import MagneticDock from '../components/lab/MagneticDock.jsx';
import BorderBeamCard from '../components/lab/BorderBeamCard.jsx';
import BentoGrid from '../components/lab/BentoGrid.jsx';
import SlidingPillTabs from '../components/lab/SlidingPillTabs.jsx';
import StepperWizard from '../components/lab/StepperWizard.jsx';
import NumberTicker from '../components/lab/NumberTicker.jsx';
import AiPromptInput from '../components/lab/AiPromptInput.jsx';
import BrowserFrame from '../components/lab/BrowserFrame.jsx';
import TerminalFrame from '../components/lab/TerminalFrame.jsx';
import PhoneFrame from '../components/lab/PhoneFrame.jsx';

const PKG_MANAGERS = [
  { id: 'npm', label: 'npm', prefix: 'npx shadcn@latest add' },
  { id: 'pnpm', label: 'pnpm', prefix: 'pnpm dlx shadcn@latest add' },
  { id: 'yarn', label: 'yarn', prefix: 'yarn dlx shadcn@latest add' },
  { id: 'bun', label: 'bun', prefix: 'bunx --bun shadcn@latest add' },
];

const REGISTRY_BASE_URL = 'https://developrkit.netlify.app/r';

const LAB_COMPONENT_MAP = {
  'closing-tiles': ClosingTiles,
  'webgl-aurora': WebGLAurora,
  'webgl-shader-orb': WebGLShaderOrb,
  'spotlight-tilt-card': SpotlightTiltCard,
  'magnetic-dock': MagneticDock,
  'border-beam-card': BorderBeamCard,
  'bento-grid': BentoGrid,
  'sliding-pill-tabs': SlidingPillTabs,
  'stepper-wizard': StepperWizard,
  'number-ticker': NumberTicker,
  'ai-prompt-input': AiPromptInput,
  'browser-frame': BrowserFrame,
  'terminal-frame': TerminalFrame,
  'phone-frame': PhoneFrame,
};

// Lightweight CSS/SVG thumbnail for WebGL components on the grid
// Prevents spawning multiple concurrent WebGL contexts in card view
function CardThumbnail({ component }) {
  if (component.id === 'closing-tiles') {
    return (
      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-75"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.25), transparent 65%)',
          }}
        />
        <div className="grid grid-cols-4 gap-2 opacity-60">
          {['#6366f1', '#06b6d4', '#ec4899', '#10b981', '#f59e0b', '#8b5cf6', '#3b82f6', '#f43f5e'].map(
            (hex, idx) => (
              <span
                key={idx}
                className="h-7 w-10 rounded border border-white/15"
                style={{ background: `linear-gradient(135deg, ${hex}, #09090b)` }}
              />
            )
          )}
        </div>
        <div className="absolute rounded-full border border-white/25 bg-gradient-to-r from-indigo-500 via-cyan-500 to-pink-500 px-4 py-1.5 text-[11px] font-semibold text-white shadow-lg">
          3D Sphere + Shader CTA
        </div>
      </div>
    );
  }

  if (component.id === 'webgl-aurora') {
    return (
      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950">
        <div
          aria-hidden="true"
          className="absolute -left-10 -top-8 h-40 w-52 rounded-full blur-2xl"
          style={{ background: 'rgba(99, 102, 241, 0.55)' }}
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-8 left-1/3 h-40 w-52 rounded-full blur-2xl"
          style={{ background: 'rgba(6, 182, 212, 0.45)' }}
        />
        <div
          aria-hidden="true"
          className="absolute -right-8 top-4 h-36 w-44 rounded-full blur-2xl"
          style={{ background: 'rgba(236, 72, 153, 0.45)' }}
        />
        <span className="relative z-10 rounded-full border border-white/20 bg-black/40 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-md">
          WebGL GLSL Aurora
        </span>
      </div>
    );
  }

  if (component.id === 'webgl-shader-orb') {
    return (
      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950">
        <div
          aria-hidden="true"
          className="h-24 w-24 rounded-full blur-[1px]"
          style={{
            background:
              'radial-gradient(circle at 35% 35%, #a5b4fc, #6366f1 45%, #10b981 80%, transparent 100%)',
            boxShadow: '0 0 36px rgba(99, 102, 241, 0.55), 0 0 60px rgba(16, 185, 129, 0.35)',
          }}
        />
        <span className="absolute bottom-3 rounded-full border border-white/15 bg-black/40 px-2.5 py-0.5 font-mono text-[10px] text-zinc-200 backdrop-blur-sm">
          Fresnel Plasma Orb
        </span>
      </div>
    );
  }

  if (component.id === 'spotlight-tilt-card') {
    return (
      <div className="flex h-44 w-full items-center justify-center overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 px-4 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="w-full max-w-[230px] origin-center scale-[0.82]">
          <SpotlightTiltCard
            maxTilt={12}
            glareOpacity={0.28}
            spotlightSize={220}
            radius={14}
            title="3D Spotlight Card"
            subtitle="Hover anywhere to preview live cursor tilt."
          />
        </div>
      </div>
    );
  }

  if (component.id === 'magnetic-dock') {
    return (
      <div className="flex h-44 w-full items-center justify-center overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 px-3 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="origin-center scale-[0.72]">
          <MagneticDock baseSize={40} magnification={1.6} distance={110} gap={8} />
        </div>
      </div>
    );
  }

  if (component.id === 'border-beam-card') {
    return (
      <div className="flex h-44 w-full items-center justify-center overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 px-3 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="w-[340px] shrink-0 origin-center scale-[0.58]">
          <BorderBeamCard />
        </div>
      </div>
    );
  }

  if (component.id === 'bento-grid') {
    return (
      <div className="flex h-44 w-full items-center justify-center overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 px-3 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="w-[430px] shrink-0 origin-center scale-[0.56]">
          <BentoGrid columns={2} heroSpan={1} gap={10} />
        </div>
      </div>
    );
  }

  if (component.id === 'sliding-pill-tabs') {
    return (
      <div className="flex h-44 w-full items-center justify-center overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 px-3 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="w-[380px] shrink-0 origin-center scale-[0.68]">
          <SlidingPillTabs />
        </div>
      </div>
    );
  }

  if (component.id === 'stepper-wizard') {
    return (
      <div className="flex h-44 w-full items-center justify-center overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 px-3 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="w-[450px] shrink-0 origin-center scale-[0.52]">
          <StepperWizard />
        </div>
      </div>
    );
  }

  if (component.id === 'number-ticker') {
    return (
      <div className="flex h-44 w-full items-center justify-center overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 px-3 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="w-[290px] shrink-0 origin-center scale-[0.72]">
          <NumberTicker initialComplete />
        </div>
      </div>
    );
  }

  if (component.id === 'ai-prompt-input') {
    return (
      <div className="flex h-44 w-full items-center justify-center overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 px-3 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="w-[430px] shrink-0 origin-center scale-[0.64]">
          <AiPromptInput />
        </div>
      </div>
    );
  }

  if (component.id === 'browser-frame') {
    return (
      <div className="flex h-44 w-full items-center justify-center overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 px-3 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="w-[520px] shrink-0 origin-center scale-[0.48]">
          <BrowserFrame />
        </div>
      </div>
    );
  }

  if (component.id === 'terminal-frame') {
    return (
      <div className="flex h-44 w-full items-center justify-center overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 px-3 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="w-[450px] shrink-0 origin-center scale-[0.58]">
          <TerminalFrame />
        </div>
      </div>
    );
  }

  // PhoneFrame live mini preview
  return (
    <div className="flex h-44 w-full items-center justify-center overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 px-3 dark:border-zinc-800 dark:bg-zinc-900/60">
      <div className="w-[270px] shrink-0 origin-center scale-[0.39]">
        <PhoneFrame />
      </div>
    </div>
  );
}

export default function InteractiveLabGallery({
  searchQuery: externalSearch,
  onSearchChange,
  initialSearchSeed,
  starterKit,
  onToggleKitLab,
  showToast,
  onShowToast,
}) {
  const notify = showToast || onShowToast || (() => {});

  const [localSearch, setLocalSearch] = useState(externalSearch || '');
  const [activeCategory, setActiveCategory] = useState('All');
  const [copiedId, setCopiedId] = useState('');

  // Active Playground modal state
  const [activeComponent, setActiveComponent] = useState(null);
  const [tunedProps, setTunedProps] = useState({});
  const [stageMode, setStageMode] = useState('dark'); // 'dark' | 'light'
  const [stageView, setStageView] = useState('preview'); // 'preview' | 'code'
  const [pkgManager, setPkgManager] = useState('npm'); // 'npm' | 'pnpm' | 'yarn' | 'bun'

  const searchValue = externalSearch !== undefined ? externalSearch : localSearch;
  const updateSearch = (val) => {
    setLocalSearch(val);
    onSearchChange?.(val);
  };

  useEffect(() => {
    if (initialSearchSeed?.query) {
      updateSearch(initialSearchSeed.query);
      setActiveCategory('All');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialSearchSeed]);

  useEffect(() => {
    if (!activeComponent) return undefined;
    const handleKey = (event) => {
      if (event.key === 'Escape') setActiveComponent(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeComponent]);

  const categoryCounts = useMemo(() => {
    const counts = { All: LAB_COMPONENTS.length };
    LAB_CATEGORIES.forEach((cat) => {
      counts[cat] = 0;
    });
    LAB_COMPONENTS.forEach((item) => {
      if (counts[item.category] !== undefined) counts[item.category] += 1;
    });
    return counts;
  }, []);

  const filteredComponents = useMemo(() => {
    const clean = searchValue.trim().toLowerCase();
    return LAB_COMPONENTS.filter((item) => {
      if (activeCategory !== 'All' && item.category !== activeCategory) {
        return false;
      }
      if (!clean) return true;
      return (
        item.name.toLowerCase().includes(clean) ||
        item.category.toLowerCase().includes(clean) ||
        item.description.toLowerCase().includes(clean)
      );
    });
  }, [searchValue, activeCategory]);

  const openPlayground = (component) => {
    setActiveComponent(component);
    setTunedProps({ ...component.defaultProps });
    setStageMode('dark');
    setStageView('preview');
  };

  const resetControls = () => {
    if (!activeComponent) return;
    setTunedProps({ ...activeComponent.defaultProps });
    notify(`Reset ${activeComponent.name} controls to defaults.`);
  };

  const copyText = async (text, toastText, flashKey) => {
    try {
      await navigator.clipboard.writeText(text);
      notify(toastText);
      setCopiedId(flashKey);
      setTimeout(() => {
        setCopiedId((cur) => (cur === flashKey ? '' : cur));
      }, 1200);
    } catch {
      notify('Clipboard unavailable — please copy manually.');
    }
  };

  const ActiveRenderComponent = activeComponent
    ? LAB_COMPONENT_MAP[activeComponent.id]
    : null;

  return (
    <div className="mt-5 space-y-5">
      {/* --------------------------------------------------------------------
          Top Controls: Search Input & Category Filter Pills with Live Counts
         -------------------------------------------------------------------- */}
      <div className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-zinc-50/60 p-3 sm:p-4 dark:border-zinc-800 dark:bg-zinc-900/30">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={searchValue}
              onChange={(event) => updateSearch(event.target.value)}
              placeholder="Search WebGL shaders, 3D sphere, dock..."
              className="h-9 w-full rounded-lg border border-zinc-200 bg-white pl-8 pr-8 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-600"
            />
            {searchValue && (
              <button
                type="button"
                onClick={() => updateSearch('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
            <Cpu className="h-3.5 w-3.5 shrink-0" />
            <span>
              {filteredComponents.length} interactive {filteredComponents.length === 1 ? 'component' : 'components'} · 0 extra deps
            </span>
          </div>
        </div>

        {/* Category Filter Pills with Live Counts */}
        <div className="flex flex-wrap items-center gap-1.5">
          {['All', ...LAB_CATEGORIES].map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border px-2.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`font-mono text-[10px] ${
                    isActive
                      ? 'text-zinc-300 dark:text-zinc-600'
                      : 'text-zinc-400 dark:text-zinc-500'
                  }`}
                >
                  {categoryCounts[cat] ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* --------------------------------------------------------------------
          Interactive Lab Cards Grid
         -------------------------------------------------------------------- */}
      {filteredComponents.length === 0 ? (
        <div className="rounded-xl border border-zinc-200 bg-zinc-50/50 p-10 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/30 dark:text-zinc-400">
          No Lab components match your search. Try clearing the filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredComponents.map((component) => {
            const isCopied = copiedId === `card-${component.id}`;
            return (
              <article
                key={component.id}
                className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700"
              >
                {/* Preview Surface */}
                <div className="p-3 pb-0">
                  <CardThumbnail component={component} />
                </div>

                {/* Metadata & Description */}
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded border border-indigo-200 bg-indigo-50/70 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-300">
                      {component.category}
                    </span>
                    <span className="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                      {component.license}
                    </span>
                    {component.usesWebGL && (
                      <span className="rounded border border-emerald-200 bg-emerald-50/70 px-1.5 py-0.5 font-mono text-[10px] text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
                        WebGL
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {component.name}
                  </h3>
                  <p className="mt-1 flex-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {component.description}
                  </p>

                  {/* Action Footer */}
                  <div className="mt-4 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openPlayground(component)}
                      className="inline-flex h-8 flex-1 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-zinc-900 px-3 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                    >
                      <Play className="h-3.5 w-3.5 shrink-0 fill-current" />
                      <span>Open Playground</span>
                    </button>

                    {onToggleKitLab && (() => {
                      const inKit = (starterKit?.labComponents || []).some(
                        (item) => item.id === component.id
                      );
                      return (
                        <button
                          type="button"
                          onClick={() => onToggleKitLab(component)}
                          className={`inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border px-2 text-xs font-medium transition-colors ${
                            inKit
                              ? 'border-emerald-500/60 bg-emerald-50 text-emerald-700 dark:border-emerald-500/50 dark:bg-emerald-950/50 dark:text-emerald-300'
                              : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900'
                          }`}
                          title={inKit ? 'Remove from Starter Kit' : 'Pin to Starter Kit'}
                        >
                          {inKit ? (
                            <Check className="h-3 w-3 shrink-0" />
                          ) : (
                            <Plus className="h-3 w-3 shrink-0" />
                          )}
                          <span>{inKit ? 'In Kit' : '+ Kit'}</span>
                        </button>
                      );
                    })()}

                    <button
                      type="button"
                      onClick={() =>
                        copyText(
                          component.sourceCode,
                          `Copied ${component.fileName} React JSX!`,
                          `card-${component.id}`
                        )
                      }
                      className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
                      title={`Copy ${component.fileName}`}
                    >
                      {isCopied ? (
                        <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 shrink-0" />
                      )}
                      <span>{isCopied ? 'Copied!' : 'JSX'}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* --------------------------------------------------------------------
          21st.dev-Style Live Playground Modal
          Center Live Stage + Right Controls Panel + Bottom Copy Actions
         -------------------------------------------------------------------- */}
      {activeComponent && ActiveRenderComponent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/65 p-3 sm:p-4 backdrop-blur-sm"
          onClick={() => setActiveComponent(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="lab-playground-title"
        >
          <div
            className="flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex flex-col gap-3 border-b border-zinc-200 px-5 py-3 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3
                    id="lab-playground-title"
                    className="text-sm font-semibold text-zinc-900 dark:text-zinc-100"
                  >
                    {activeComponent.name}
                  </h3>
                  <span className="rounded border border-indigo-200 bg-indigo-50 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/50 dark:text-indigo-300">
                    {activeComponent.category}
                  </span>
                  <span className="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                    {activeComponent.license}
                  </span>
                </div>
                <p className="mt-0.5 truncate text-xs text-zinc-500 dark:text-zinc-400">
                  {activeComponent.description}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-nowrap">
                {/* Preview | Code Switch */}
                <div
                  role="tablist"
                  aria-label="Playground view"
                  className="inline-flex rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={stageView === 'preview'}
                    onClick={() => setStageView('preview')}
                    className={`inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-md px-2.5 text-[11px] font-medium transition-colors ${
                      stageView === 'preview'
                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                        : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                    }`}
                  >
                    <Eye className="h-3 w-3 shrink-0" />
                    <span>Preview</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={stageView === 'code'}
                    onClick={() => setStageView('code')}
                    className={`inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-md px-2.5 text-[11px] font-medium transition-colors ${
                      stageView === 'code'
                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                        : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                    }`}
                  >
                    <Code2 className="h-3 w-3 shrink-0" />
                    <span>Code</span>
                  </button>
                </div>

                {/* Light / Dark Stage Toggle */}
                <div
                  role="group"
                  aria-label="Playground stage surface"
                  className="inline-flex rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <button
                    type="button"
                    onClick={() => setStageMode('light')}
                    className={`inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-md px-2.5 text-[11px] font-medium transition-colors ${
                      stageMode === 'light'
                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                        : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                    }`}
                  >
                    <Sun className="h-3 w-3 shrink-0" />
                    <span>Light</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStageMode('dark')}
                    className={`inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-md px-2.5 text-[11px] font-medium transition-colors ${
                      stageMode === 'dark'
                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                        : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                    }`}
                  >
                    <Moon className="h-3 w-3 shrink-0" />
                    <span>Dark</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveComponent(null)}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                  aria-label="Close playground"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Playground + skinsui.dev-Style Docs Body */}
            <div className="flex-1 overflow-y-auto">
              {/* Top Split: Center Stage (Preview | Code) + Right Controls */}
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Center Stage */}
                {stageView === 'preview' ? (
                  <div
                    className={`flex min-h-[380px] items-center justify-center p-3 sm:p-4 lg:col-span-8 ${
                      stageMode === 'dark'
                        ? 'dark bg-zinc-950 text-zinc-100'
                        : 'bg-zinc-100 text-zinc-900'
                    }`}
                    style={{
                      backgroundImage:
                        stageMode === 'dark'
                          ? 'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)'
                          : 'radial-gradient(rgba(0,0,0,0.09) 1px, transparent 1px)',
                      backgroundSize: '18px 18px',
                    }}
                  >
                    <div className="w-full">
                      <ActiveRenderComponent
                        {...tunedProps}
                        onCtaClick={() => notify(`${activeComponent.name} CTA clicked!`)}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col bg-zinc-950 p-4 text-zinc-100 lg:col-span-8">
                    <div className="mb-2.5 flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-zinc-400">
                        components/ui/{activeComponent.id}.jsx
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          copyText(
                            buildLabSourceWithProps(activeComponent, tunedProps),
                            `Copied ${activeComponent.fileName} source code!`,
                            'stage-code'
                          )
                        }
                        className="inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-zinc-800 bg-zinc-900 px-2.5 text-[11px] font-medium text-zinc-200 transition-colors hover:bg-zinc-800"
                      >
                        {copiedId === 'stage-code' ? (
                          <Check className="h-3 w-3 shrink-0 text-emerald-400" />
                        ) : (
                          <Copy className="h-3 w-3 shrink-0" />
                        )}
                        <span>{copiedId === 'stage-code' ? 'Copied' : 'Copy Code'}</span>
                      </button>
                    </div>
                    <pre className="max-h-[340px] flex-1 overflow-auto rounded-lg border border-zinc-800 bg-zinc-900/60 p-3.5 font-mono text-[11px] leading-relaxed text-zinc-100">
                      <code>{buildLabSourceWithProps(activeComponent, tunedProps)}</code>
                    </pre>
                  </div>
                )}

                {/* Right-Side Live Controls Panel */}
                <aside className="flex flex-col border-t border-zinc-200 bg-zinc-50/70 p-4 lg:col-span-4 lg:max-h-[460px] lg:border-l lg:border-t-0 dark:border-zinc-800 dark:bg-zinc-900/40">
                <div className="flex items-center justify-between border-b border-zinc-200 pb-3 dark:border-zinc-800">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                    <SlidersHorizontal className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                    <span>Controls</span>
                  </div>
                  <button
                    type="button"
                    onClick={resetControls}
                    className="inline-flex items-center gap-1 whitespace-nowrap rounded px-2 py-1 text-[11px] font-medium text-zinc-600 transition-colors hover:bg-zinc-200/70 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                  >
                    <RotateCcw className="h-3 w-3 shrink-0" />
                    <span>Reset all</span>
                  </button>
                </div>

                <div className="mt-4 flex-1 space-y-4 overflow-y-auto pr-1">
                  {activeComponent.controls.map((ctrl) => {
                    const value =
                      tunedProps[ctrl.key] !== undefined
                        ? tunedProps[ctrl.key]
                        : activeComponent.defaultProps[ctrl.key];

                    if (ctrl.type === 'range') {
                      return (
                        <div key={ctrl.key} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <label
                              htmlFor={`ctrl-${ctrl.key}`}
                              className="font-medium text-zinc-700 dark:text-zinc-300"
                            >
                              {ctrl.label}
                            </label>
                            <span className="font-mono text-[11px] font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
                              {value}
                            </span>
                          </div>
                          <input
                            id={`ctrl-${ctrl.key}`}
                            type="range"
                            min={ctrl.min}
                            max={ctrl.max}
                            step={ctrl.step}
                            value={value}
                            onChange={(event) =>
                              setTunedProps((prev) => ({
                                ...prev,
                                [ctrl.key]: Number(event.target.value),
                              }))
                            }
                            className="w-full accent-zinc-900 dark:accent-zinc-100"
                          />
                        </div>
                      );
                    }

                    if (ctrl.type === 'color') {
                      return (
                        <div
                          key={ctrl.key}
                          className="flex items-center justify-between gap-3 rounded-lg border border-zinc-200 bg-white px-3 py-2 dark:border-zinc-800 dark:bg-zinc-950"
                        >
                          <label
                            htmlFor={`ctrl-${ctrl.key}`}
                            className="text-xs font-medium text-zinc-700 dark:text-zinc-300"
                          >
                            {ctrl.label}
                          </label>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                              {value}
                            </span>
                            <input
                              id={`ctrl-${ctrl.key}`}
                              type="color"
                              value={value}
                              onChange={(event) =>
                                setTunedProps((prev) => ({
                                  ...prev,
                                  [ctrl.key]: event.target.value.toLowerCase(),
                                }))
                              }
                              className="h-6 w-7 cursor-pointer rounded border-0 bg-transparent p-0"
                            />
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div key={ctrl.key} className="space-y-1.5">
                        <label
                          htmlFor={`ctrl-${ctrl.key}`}
                          className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                        >
                          {ctrl.label}
                        </label>
                        <input
                          id={`ctrl-${ctrl.key}`}
                          type="text"
                          value={value}
                          onChange={(event) =>
                            setTunedProps((prev) => ({
                              ...prev,
                              [ctrl.key]: event.target.value,
                            }))
                          }
                          className="h-8 w-full rounded-lg border border-zinc-200 bg-white px-2.5 text-xs text-zinc-900 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-600"
                        />
                      </div>
                    );
                  })}
                </div>
              </aside>
              </div>

              {/* ------------------------------------------------------------
                  skinsui.dev-Style Docs: Installation, Usage & Props Table
                 ------------------------------------------------------------ */}
              <div className="space-y-5 border-t border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
                {/* 1. Installation (npx shadcn@latest add + AI Fetch Prompt) */}
                {(() => {
                  const activePm =
                    PKG_MANAGERS.find((p) => p.id === pkgManager) ||
                    PKG_MANAGERS[0];
                  const registryUrl = `${REGISTRY_BASE_URL}/${activeComponent.id}.json`;
                  const installCmd = `${activePm.prefix} ${registryUrl}`;
                  const aiFetchPrompt = `Fetch ${registryUrl} and install it into my project`;
                  const usageSnippet = buildLabUsageSnippet(
                    activeComponent,
                    tunedProps
                  );

                  return (
                    <>
                      <section className="space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                            <Terminal className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                            <span>Installation</span>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <div
                              role="tablist"
                              aria-label="Package manager"
                              className="inline-flex rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-900"
                            >
                              {PKG_MANAGERS.map((pm) => (
                                <button
                                  key={pm.id}
                                  type="button"
                                  role="tab"
                                  aria-selected={pkgManager === pm.id}
                                  onClick={() => setPkgManager(pm.id)}
                                  className={`inline-flex h-6 shrink-0 items-center whitespace-nowrap rounded-md px-2 font-mono text-[11px] font-medium transition-colors ${
                                    pkgManager === pm.id
                                      ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                                      : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                                  }`}
                                >
                                  {pm.label}
                                </button>
                              ))}
                            </div>

                            <button
                              type="button"
                              onClick={() =>
                                copyText(
                                  aiFetchPrompt,
                                  `Copied AI fetch prompt for ${activeComponent.name}!`,
                                  'docs-ai-fetch'
                                )
                              }
                              className="inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-zinc-200 bg-white px-2.5 text-[11px] font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
                            >
                              {copiedId === 'docs-ai-fetch' ? (
                                <Check className="h-3 w-3 shrink-0 text-emerald-500" />
                              ) : (
                                <Bot className="h-3 w-3 shrink-0" />
                              )}
                              <span>Copy AI Fetch Prompt</span>
                            </button>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-2 rounded-lg border border-zinc-200 bg-zinc-950 px-3.5 py-2.5 text-zinc-100 dark:border-zinc-800">
                          <code className="overflow-x-auto whitespace-nowrap font-mono text-[11px]">
                            {installCmd}
                          </code>
                          <button
                            type="button"
                            onClick={() =>
                              copyText(
                                installCmd,
                                `Copied ${activePm.label} install command!`,
                                'docs-install-cmd'
                              )
                            }
                            className="inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded border border-zinc-800 bg-zinc-900 px-2 text-[11px] font-medium text-zinc-200 hover:bg-zinc-800"
                          >
                            {copiedId === 'docs-install-cmd' ? (
                              <Check className="h-3 w-3 shrink-0 text-emerald-400" />
                            ) : (
                              <Copy className="h-3 w-3 shrink-0" />
                            )}
                            <span>Copy</span>
                          </button>
                        </div>
                      </section>

                      {/* 2. Usage */}
                      <section className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                            <Code2 className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                            <span>Usage</span>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              copyText(
                                usageSnippet,
                                `Copied <${activeComponent.name} /> usage snippet!`,
                                'docs-usage-copy'
                              )
                            }
                            className="inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-zinc-200 bg-white px-2.5 text-[11px] font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
                          >
                            {copiedId === 'docs-usage-copy' ? (
                              <Check className="h-3 w-3 shrink-0 text-emerald-500" />
                            ) : (
                              <Copy className="h-3 w-3 shrink-0" />
                            )}
                            <span>Copy</span>
                          </button>
                        </div>
                        <pre className="overflow-x-auto rounded-lg border border-zinc-200 bg-zinc-950 p-3.5 font-mono text-[11px] leading-relaxed text-zinc-100 dark:border-zinc-800">
                          <code>{usageSnippet}</code>
                        </pre>
                      </section>

                      {/* 3. Props Table */}
                      <section className="space-y-2">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                          <Table2 className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                          <span>Props</span>
                        </div>
                        <div className="overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
                          <table className="w-full border-collapse text-left text-xs">
                            <thead>
                              <tr className="border-b border-zinc-200 bg-zinc-50 text-[11px] font-semibold text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-300">
                                <th className="px-3 py-2">Prop</th>
                                <th className="px-3 py-2">Type</th>
                                <th className="px-3 py-2">Default</th>
                                <th className="px-3 py-2">Description</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-900">
                              {activeComponent.controls.map((ctrl) => {
                                const defVal =
                                  activeComponent.defaultProps[ctrl.key];
                                const valueType =
                                  ctrl.type === 'range' ? 'number' : 'string';
                                return (
                                  <tr key={ctrl.key}>
                                    <td className="whitespace-nowrap px-3 py-2 font-mono text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
                                      {ctrl.key}
                                    </td>
                                    <td className="whitespace-nowrap px-3 py-2 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                                      {valueType}
                                    </td>
                                    <td className="whitespace-nowrap px-3 py-2 font-mono text-[11px] text-zinc-700 dark:text-zinc-300">
                                      {typeof defVal === 'number'
                                        ? String(defVal)
                                        : `"${String(defVal)}"`}
                                    </td>
                                    <td className="px-3 py-2 text-[11px] text-zinc-600 dark:text-zinc-400">
                                      {ctrl.description || ctrl.label}
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </section>
                    </>
                  );
                })()}
              </div>
            </div>

            {/* Bottom Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200 px-5 py-3 dark:border-zinc-800">
              <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                {activeComponent.attribution
                  ? activeComponent.attribution
                  : `Zero-dependency ${activeComponent.license}-licensed React JSX component`}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {onToggleKitLab && (() => {
                  const inKit = (starterKit?.labComponents || []).some(
                    (item) => item.id === activeComponent.id
                  );
                  return (
                    <button
                      type="button"
                      onClick={() => onToggleKitLab(activeComponent)}
                      className={`inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 text-xs font-medium transition-colors ${
                        inKit
                          ? 'border-emerald-500/60 bg-emerald-50 text-emerald-700 dark:border-emerald-500/50 dark:bg-emerald-950/50 dark:text-emerald-300'
                          : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900'
                      }`}
                    >
                      {inKit ? (
                        <Check className="h-3.5 w-3.5 shrink-0" />
                      ) : (
                        <Plus className="h-3.5 w-3.5 shrink-0" />
                      )}
                      <span>{inKit ? 'Pinned in Kit' : 'Pin to Starter Kit'}</span>
                    </button>
                  );
                })()}

                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      buildLabSourceWithProps(activeComponent, tunedProps),
                      `Copied ${activeComponent.fileName} with your tuned props!`,
                      'modal-jsx'
                    )
                  }
                  className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-zinc-900 px-3 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                >
                  {copiedId === 'modal-jsx' ? (
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400 dark:text-emerald-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span>Copy React JSX</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      buildLabUsageSnippet(activeComponent, tunedProps),
                      `Copied <${activeComponent.name} /> usage snippet!`,
                      'modal-usage'
                    )
                  }
                  className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
                >
                  {copiedId === 'modal-usage' ? (
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  ) : (
                    <Code2 className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span>Copy Usage Snippet</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      buildLabAiPrompt(activeComponent, tunedProps),
                      `Copied AI integration prompt for ${activeComponent.name}!`,
                      'modal-prompt'
                    )
                  }
                  className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
                >
                  {copiedId === 'modal-prompt' ? (
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  ) : (
                    <Sparkles className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span>Copy AI Prompt</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

