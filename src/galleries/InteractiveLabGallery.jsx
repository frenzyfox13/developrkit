// ============================================================================
// Interactive Lab Gallery — DeveloprKit (RewampUI-Style Showcase & Code Drawer)
// Layout:
//   - Left Sidebar: Search + uppercase grouped categories with active dot marker
//   - Center Stage: Live component canvas ready to screen-record for X
//   - Floating 5-Icon Action Pill: Download (.jsx), Code Drawer, Controls/Info,
//     Light/Dark stage surface toggle, and Direct Share Link
//   - Split Right-Hand Code Drawer: Install | Component | Usage | Dependencies
//   - Bottom Credits & Attribution footer honoring open-source design studies
// Add new Lab components in src/components/lab/ and src/data/labComponents.js.
// ============================================================================

import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Download,
  Code2,
  Info,
  Sun,
  Moon,
  Copy,
  Check,
  X,
  RotateCcw,
  Plus,
  Bot,
  SlidersHorizontal,
  Link2,
} from 'lucide-react';
import {
  LAB_CATEGORIES,
  LAB_COMPONENTS,
  buildLabSourceWithProps,
  buildLabUsageSnippet,
  buildLabAiPrompt,
} from '../data/labComponents.js';

import HolidayStatusPill from '../components/lab/HolidayStatusPill.jsx';
import AiStatusOrbPill from '../components/lab/AiStatusOrbPill.jsx';
import WireframeOrbPill from '../components/lab/WireframeOrbPill.jsx';
import LiquidCursorGradient from '../components/lab/LiquidCursorGradient.jsx';
import SlideToConfirmButton from '../components/lab/SlideToConfirmButton.jsx';
import DayNightSkyToggle from '../components/lab/DayNightSkyToggle.jsx';
import CharacterScrambleText from '../components/lab/CharacterScrambleText.jsx';
import CardStackCarousel from '../components/lab/CardStackCarousel.jsx';
import GlassEnvelope from '../components/lab/GlassEnvelope.jsx';
import DynamicIslandToast from '../components/lab/DynamicIslandToast.jsx';
import ActivityRings from '../components/lab/ActivityRings.jsx';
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
const CANONICAL_SITE_URL = 'https://developrkit.netlify.app';

const LAB_COMPONENT_MAP = {
  'holiday-status-pill': HolidayStatusPill,
  'ai-status-orb-pill': AiStatusOrbPill,
  'wireframe-orb-pill': WireframeOrbPill,
  'liquid-cursor-gradient': LiquidCursorGradient,
  'slide-to-confirm-button': SlideToConfirmButton,
  'day-night-sky-toggle': DayNightSkyToggle,
  'character-scramble-text': CharacterScrambleText,
  'card-stack-carousel': CardStackCarousel,
  'glass-envelope': GlassEnvelope,
  'dynamic-island-toast': DynamicIslandToast,
  'activity-rings': ActivityRings,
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

const CODE_TABS = [
  { id: 'install', label: 'Install' },
  { id: 'component', label: 'Component' },
  { id: 'usage', label: 'Usage' },
  { id: 'dependencies', label: 'Dependencies' },
];

export default function InteractiveLabGallery({
  searchQuery = '',
  onSearchChange,
  initialSearchSeed,
  starterKit,
  onToggleKitLab,
  showToast,
}) {
  const [localSearch, setLocalSearch] = useState(searchQuery || '');
  const [selectedId, setSelectedId] = useState(() => {
    try {
      const pathMatch = window.location.pathname.match(/^\/lab\/([^/]+)\/?$/i);
      if (pathMatch && pathMatch[1]) {
        const pathSlug = decodeURIComponent(pathMatch[1]).trim();
        if (LAB_COMPONENTS.some((c) => c.id === pathSlug)) return pathSlug;
      }
      const params = new URLSearchParams(window.location.search);
      const param = params.get('item') || params.get('c');
      if (param && LAB_COMPONENTS.some((c) => c.id === param)) return param;
    } catch {
      // Ignore query errors
    }
    return LAB_COMPONENTS[0].id;
  });
  const [isDeepLinkHighlighted, setIsDeepLinkHighlighted] = useState(false);
  const [drawerMode, setDrawerMode] = useState(null); // null | 'code' | 'info'
  const [codeTab, setCodeTab] = useState('component');
  const [pkgManager, setPkgManager] = useState('npm');
  const [stageDark, setStageDark] = useState(false);
  const [tunedProps, setTunedProps] = useState(() => ({
    ...LAB_COMPONENTS[0].defaultProps,
  }));
  const [copiedKey, setCopiedKey] = useState('');

  // Sync external CommandSearch seed (Ctrl+K jump)
  useEffect(() => {
    if (initialSearchSeed?.query) {
      const q = initialSearchSeed.query.toLowerCase();
      setLocalSearch(initialSearchSeed.query);
      const match = LAB_COMPONENTS.find(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.id.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q)
      );
      if (match) {
        setSelectedId(match.id);
      }
    }
  }, [initialSearchSeed]);

  const activeComponent = useMemo(
    () => LAB_COMPONENTS.find((c) => c.id === selectedId) || LAB_COMPONENTS[0],
    [selectedId]
  );

  // Trigger a subtle 2-second highlight ring when arriving via /lab/<slug> or ?item=<slug>
  useEffect(() => {
    try {
      const pathMatch = window.location.pathname.match(/^\/lab\/([^/]+)\/?$/i);
      const params = new URLSearchParams(window.location.search);
      const param =
        (pathMatch && pathMatch[1] ? decodeURIComponent(pathMatch[1]).trim() : '') ||
        params.get('item') ||
        params.get('c');
      if (param && LAB_COMPONENTS.some((c) => c.id === param)) {
        setIsDeepLinkHighlighted(true);
        const timer = setTimeout(() => setIsDeepLinkHighlighted(false), 2200);
        return () => clearTimeout(timer);
      }
    } catch {
      // Ignore query errors
    }
    return undefined;
  }, []);

  // Sync selected component clean canonical path (/lab/<slug>)
  useEffect(() => {
    try {
      const targetPath = `/lab/${encodeURIComponent(activeComponent.id)}`;
      if (window.location.pathname !== targetPath) {
        window.history.replaceState(null, '', targetPath);
      }
    } catch {
      // Ignore history restrictions
    }
  }, [activeComponent.id]);

  const handleCopyShareLink = () => {
    const shareUrl = `${CANONICAL_SITE_URL}/lab/${encodeURIComponent(activeComponent.id)}`;
    copyText(shareUrl, 'share-link', `Copied direct link to ${activeComponent.name}!`);
  };

  // Reset tuned controls & default surface when switching components
  useEffect(() => {
    setTunedProps({ ...activeComponent.defaultProps });
    setStageDark(
      activeComponent.id === 'closing-tiles' ||
        activeComponent.id === 'webgl-aurora' ||
        activeComponent.id === 'webgl-shader-orb'
    );
  }, [activeComponent]);

  const filteredComponents = useMemo(() => {
    const q = localSearch.trim().toLowerCase();
    if (!q) return LAB_COMPONENTS;
    return LAB_COMPONENTS.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
    );
  }, [localSearch]);

  const grouped = useMemo(() => {
    return LAB_CATEGORIES.map((category) => ({
      category,
      items: filteredComponents.filter((c) => c.category === category),
    })).filter((g) => g.items.length > 0);
  }, [filteredComponents]);

  const ActiveComponentRender = LAB_COMPONENT_MAP[activeComponent.id];
  const isPinnedInKit = Boolean(
    starterKit?.labComponents?.some((item) => item.id === activeComponent.id)
  );

  const installCommand = useMemo(() => {
    const mgr = PKG_MANAGERS.find((m) => m.id === pkgManager) || PKG_MANAGERS[0];
    return `${mgr.prefix} ${REGISTRY_BASE_URL}/${activeComponent.id}.json`;
  }, [pkgManager, activeComponent.id]);

  const componentSource = useMemo(
    () => buildLabSourceWithProps(activeComponent, tunedProps),
    [activeComponent, tunedProps]
  );

  const usageSnippet = useMemo(
    () => buildLabUsageSnippet(activeComponent, tunedProps),
    [activeComponent, tunedProps]
  );

  const aiPrompt = useMemo(
    () => buildLabAiPrompt(activeComponent, tunedProps),
    [activeComponent, tunedProps]
  );

  const usesLucide = activeComponent.sourceCode.includes('lucide-react');

  const copyText = async (text, key, toastLabel) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      if (showToast) showToast(toastLabel);
      setTimeout(() => setCopiedKey(''), 1400);
    } catch {
      if (showToast) showToast('Clipboard unavailable.');
    }
  };

  const handleDownloadJsx = () => {
    const blob = new Blob([componentSource], { type: 'text/javascript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = activeComponent.fileName;
    a.click();
    URL.revokeObjectURL(url);
    if (showToast) showToast(`Downloaded ${activeComponent.fileName}`);
  };

  const updateProp = (key, value) => {
    setTunedProps((prev) => ({ ...prev, [key]: value }));
  };

  const getActiveDrawerCopy = () => {
    if (codeTab === 'install') return { text: installCommand, label: 'Install command copied!' };
    if (codeTab === 'usage') return { text: usageSnippet, label: 'Usage snippet copied!' };
    if (codeTab === 'dependencies') {
      const deps = usesLucide ? 'react, lucide-react' : 'react';
      return { text: deps, label: 'Dependencies copied!' };
    }
    return { text: componentSource, label: `${activeComponent.fileName} copied!` };
  };

  const handleSearch = (val) => {
    setLocalSearch(val);
    if (onSearchChange) onSearchChange(val);
  };

  return (
    <div className="mt-5 space-y-6">
      {/* Main RewampUI-Style Split Showcase */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-stretch">
        {/* Left Sidebar — Grouped Component Tree */}
        <aside className="flex w-full shrink-0 flex-col rounded-2xl border border-zinc-200/80 bg-white/80 p-3.5 lg:max-h-[600px] lg:w-64 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder={`Search ${LAB_COMPONENTS.length} components...`}
              className="h-9 w-full rounded-full border border-zinc-200 bg-zinc-50/70 pl-9 pr-3 text-xs text-zinc-800 placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>

          <div className="dk-no-scrollbar mt-3 flex gap-2 overflow-x-auto lg:block lg:space-y-4 lg:overflow-y-auto lg:pr-1">
            {grouped.length === 0 ? (
              <p className="px-2 py-4 text-xs text-zinc-500">No matching components.</p>
            ) : (
              grouped.map((group) => (
                <div key={group.category} className="flex shrink-0 flex-col gap-1 lg:block">
                  <div className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-zinc-400 dark:text-zinc-500">
                    {group.category}
                  </div>
                  <div className="flex gap-1 lg:flex-col lg:border-l lg:border-zinc-200/80 lg:pl-2.5 dark:lg:border-zinc-800">
                    {group.items.map((item) => {
                      const active = item.id === activeComponent.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedId(item.id)}
                          className={`group flex items-center gap-2 whitespace-nowrap rounded-lg px-2 py-1.5 text-left text-xs transition-colors ${
                            active
                              ? 'bg-zinc-100 font-semibold text-zinc-900 dark:bg-zinc-800/80 dark:text-zinc-100'
                              : 'text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-200'
                          }`}
                        >
                          <span
                            className={`hidden h-1.5 w-1.5 shrink-0 rounded-full transition-colors lg:inline-block ${
                              active
                                ? 'bg-violet-500 shadow-[0_0_0_3px_rgba(139,92,246,0.2)]'
                                : 'bg-zinc-300 group-hover:bg-zinc-400 dark:bg-zinc-700'
                            }`}
                          />
                          <span>{item.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>
        </aside>

        {/* Center Live Stage + Right Floating 5-Icon Action Pill */}
        <div
          className={`relative flex min-h-[420px] flex-1 items-center justify-center overflow-hidden rounded-2xl border p-6 transition-all duration-300 sm:p-10 lg:min-h-[600px] ${
            isDeepLinkHighlighted
              ? 'ring-2 ring-sky-400/60 ring-offset-2 ring-offset-[#FAF8F5] dark:ring-sky-500/50 dark:ring-offset-zinc-950'
              : ''
          } ${
            stageDark
              ? 'border-zinc-800 bg-zinc-950 text-zinc-100'
              : 'border-zinc-200/80 bg-[#ECECEC] text-zinc-900'
          }`}
        >
          {/* Subtle top-left active title tag */}
          <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2">
            <span
              className={`rounded-full border px-2.5 py-1 text-[11px] font-medium backdrop-blur-sm ${
                stageDark
                  ? 'border-white/10 bg-white/5 text-zinc-200'
                  : 'border-black/5 bg-white/75 text-zinc-700'
              }`}
            >
              {activeComponent.name}
            </span>
          </div>

          {/* Live Rendered Component */}
          <div className="flex w-full max-w-full items-center justify-center overflow-x-auto py-4">
            {ActiveComponentRender && <ActiveComponentRender {...tunedProps} />}
          </div>

          {/* Floating Vertical 4-Icon Action Pill (RewampUI Vibe) */}
          <div
            role="toolbar"
            aria-label="Component preview actions"
            className="absolute right-3 top-1/2 z-20 flex -translate-y-1/2 flex-col items-center gap-1 rounded-full border border-zinc-200/80 bg-white/95 p-1.5 shadow-[0_12px_32px_rgba(15,23,42,0.1)] backdrop-blur-md sm:right-4 dark:border-zinc-700 dark:bg-zinc-900/95"
          >
            <button
              type="button"
              onClick={handleDownloadJsx}
              title={`Download ${activeComponent.fileName}`}
              aria-label={`Download ${activeComponent.fileName}`}
              className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            >
              <Download className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setDrawerMode(drawerMode === 'code' ? null : 'code')}
              title="Toggle Code Block"
              aria-label="Toggle Code Block"
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                drawerMode === 'code'
                  ? 'bg-zinc-200/80 text-zinc-900 dark:bg-zinc-700 dark:text-white'
                  : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-100'
              }`}
            >
              <Code2 className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setDrawerMode(drawerMode === 'info' ? null : 'info')}
              title="Live Controls & Info"
              aria-label="Live Controls & Info"
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                drawerMode === 'info'
                  ? 'bg-zinc-200/80 text-zinc-900 dark:bg-zinc-700 dark:text-white'
                  : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-100'
              }`}
            >
              <Info className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setStageDark((d) => !d)}
              title={stageDark ? 'Switch stage to light' : 'Switch stage to dark'}
              aria-label={stageDark ? 'Switch stage to light' : 'Switch stage to dark'}
              className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            >
              {stageDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={handleCopyShareLink}
              title="Copy direct share link"
              aria-label="Copy direct share link"
              className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            >
              {copiedKey === 'share-link' ? (
                <Check className="h-4 w-4 text-emerald-600" />
              ) : (
                <Link2 className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Split Right-Hand Drawer: Code Block OR Live Controls/Info */}
        {drawerMode && (
          <aside className="flex w-full shrink-0 flex-col overflow-hidden rounded-2xl border border-zinc-200/80 bg-white lg:max-h-[600px] lg:w-[390px] dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex items-center justify-between border-b border-zinc-200/80 px-4 py-3 dark:border-zinc-800">
              <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {drawerMode === 'code' ? (
                  <>
                    <span>Code Block</span>
                  </>
                ) : (
                  <>
                    <SlidersHorizontal className="h-4 w-4 text-zinc-500" />
                    <span>Controls &amp; Info</span>
                  </>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                {drawerMode === 'code' && (
                  <button
                    type="button"
                    onClick={() => {
                      const { text, label } = getActiveDrawerCopy();
                      copyText(text, 'drawer-copy', label);
                    }}
                    className="inline-flex h-7 items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-[11px] font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
                  >
                    {copiedKey === 'drawer-copy' ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copiedKey === 'drawer-copy' ? 'Copied' : 'Copy'}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setDrawerMode(null)}
                  aria-label="Close drawer"
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {drawerMode === 'code' ? (
              <div className="flex min-h-0 flex-1 flex-col">
                {/* Drawer Tabs: Install | Component | Usage | Dependencies */}
                <div className="flex items-center gap-1 border-b border-zinc-100 px-3 py-2 dark:border-zinc-800/80">
                  {CODE_TABS.map((tab) => {
                    const active = codeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setCodeTab(tab.id)}
                        className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                          active
                            ? 'bg-violet-100 text-violet-900 dark:bg-violet-950/70 dark:text-violet-200'
                            : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-200'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* Drawer Body */}
                <div className="min-h-0 flex-1 overflow-auto p-4 text-xs">
                  {codeTab === 'install' && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-900">
                        {PKG_MANAGERS.map((mgr) => (
                          <button
                            key={mgr.id}
                            type="button"
                            onClick={() => setPkgManager(mgr.id)}
                            className={`flex-1 rounded-md py-1 text-[11px] font-medium transition-colors ${
                              pkgManager === mgr.id
                                ? 'bg-white text-zinc-900 shadow-xs dark:bg-zinc-800 dark:text-zinc-100'
                                : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400'
                            }`}
                          >
                            {mgr.label}
                          </button>
                        ))}
                      </div>

                      <pre className="overflow-x-auto rounded-xl border border-zinc-200 bg-zinc-50 p-3 font-mono text-[11px] text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
                        <code>{installCommand}</code>
                      </pre>

                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => copyText(aiPrompt, 'ai', 'AI fetch prompt copied!')}
                          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 text-[11px] font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
                        >
                          <Bot className="h-3.5 w-3.5" />
                          <span>Copy AI Prompt</span>
                        </button>

                        {onToggleKitLab && (
                          <button
                            type="button"
                            onClick={() => onToggleKitLab(activeComponent)}
                            className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-[11px] font-medium transition-colors ${
                              isPinnedInKit
                                ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                                : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200'
                            }`}
                          >
                            <Plus className="h-3.5 w-3.5" />
                            <span>{isPinnedInKit ? 'In Kit' : 'Add to Kit'}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {codeTab === 'component' && (
                    <pre className="font-mono text-[11px] leading-relaxed text-zinc-800 dark:text-zinc-200">
                      <code>{componentSource}</code>
                    </pre>
                  )}

                  {codeTab === 'usage' && (
                    <pre className="rounded-xl border border-zinc-200 bg-zinc-50 p-3 font-mono text-[11px] leading-relaxed text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
                      <code>{usageSnippet}</code>
                    </pre>
                  )}

                  {codeTab === 'dependencies' && (
                    <div className="space-y-3 text-zinc-600 dark:text-zinc-300">
                      <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-900">
                        <div className="text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">
                          Runtime Packages
                        </div>
                        <ul className="mt-2 space-y-1 font-mono text-[11px]">
                          <li>• react (peer)</li>
                          {usesLucide && <li>• lucide-react</li>}
                        </ul>
                      </div>
                      <p className="text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
                        Zero heavy 3D bundles (no Three.js required). Styled with standard Tailwind utility classes.
                      </p>
                      <div className="rounded-xl border border-zinc-200/80 p-3 text-[11px] dark:border-zinc-800">
                        <span className="font-medium text-zinc-800 dark:text-zinc-200">License:</span>{' '}
                        {activeComponent.license || 'MIT'}
                        {activeComponent.attribution && (
                          <div className="mt-1 text-zinc-500 dark:text-zinc-400">
                            {activeComponent.attribution}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* Controls & Info Panel */
              <div className="min-h-0 flex-1 space-y-4 overflow-auto p-4">
                <div>
                  <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {activeComponent.description}
                  </p>
                </div>

                {activeComponent.controls?.length > 0 && (
                  <div className="space-y-3 border-t border-zinc-100 pt-3 dark:border-zinc-800">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                        Live Controls
                      </span>
                      <button
                        type="button"
                        onClick={() => setTunedProps({ ...activeComponent.defaultProps })}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                      >
                        <RotateCcw className="h-3 w-3" />
                        Reset
                      </button>
                    </div>

                    {activeComponent.controls.map((ctrl) => {
                      const val = tunedProps[ctrl.key] ?? '';
                      return (
                        <label key={ctrl.key} className="block space-y-1">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="font-medium text-zinc-700 dark:text-zinc-300">
                              {ctrl.label}
                            </span>
                            {ctrl.type === 'range' && (
                              <span className="font-mono text-zinc-500">{val}</span>
                            )}
                          </div>

                          {ctrl.type === 'text' && (
                            <input
                              type="text"
                              value={val}
                              onChange={(e) => updateProp(ctrl.key, e.target.value)}
                              className="h-8 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-xs text-zinc-900 focus:border-zinc-400 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                            />
                          )}

                          {ctrl.type === 'range' && (
                            <input
                              type="range"
                              min={ctrl.min}
                              max={ctrl.max}
                              step={ctrl.step}
                              value={val}
                              onChange={(e) => updateProp(ctrl.key, Number(e.target.value))}
                              className="w-full accent-zinc-900 dark:accent-zinc-100"
                            />
                          )}

                          {ctrl.type === 'color' && (
                            <div className="flex items-center gap-2">
                              <input
                                type="color"
                                value={val}
                                onChange={(e) => updateProp(ctrl.key, e.target.value)}
                                className="h-8 w-10 cursor-pointer rounded border border-zinc-200 bg-transparent p-0.5 dark:border-zinc-700"
                              />
                              <span className="font-mono text-[11px] text-zinc-500">{val}</span>
                            </div>
                          )}
                        </label>
                      );
                    })}
                  </div>
                )}

                {activeComponent.attribution && (
                  <div className="rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-3 text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-400">
                    <span className="font-medium text-zinc-700 dark:text-zinc-300">Credit:</span>{' '}
                    {activeComponent.attribution}
                  </div>
                )}
              </div>
            )}
          </aside>
        )}
      </div>

      {/* Transparent Credits & Attribution Footer */}
      <div className="rounded-2xl border border-zinc-200/80 bg-white/70 px-5 py-4 dark:border-zinc-800 dark:bg-zinc-950/60">
        <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-zinc-400">
          Credits &amp; Attribution
        </div>
        <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
          Several interactive pieces in DeveloprKit Lab are open-source studies, remixes, or clean zero-dependency re-implementations inspired by the incredible design engineering community. Individual MIT notices and creator credits are preserved inside each component file and Dependencies tab.
        </p>
      </div>
    </div>
  );
}
