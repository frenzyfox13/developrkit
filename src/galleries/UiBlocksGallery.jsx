// ============================================================================
// UI Blocks & Components Gallery — DeveloprKit
// Features:
//   - Category pills with live counts (21st.dev style) + ★ Favorites persisted
//     in localStorage ('developrkit_fav_blocks')
//   - Dotted preview canvas + per-card Sun/Moon Light/Dark surface toggle (znuost)
//   - Interactive variant switcher pills (Primary/Secondary/Ghost/Outline or
//     Default/Small/With Label) syncing live preview, Code view & Copy actions
//   - Expand inspect modal with Light/Dark toggle, live preview & HTML/CSS view
// Add or edit components inside src/data/uiBlocks.js & src/data/uiBlocksExtras.js.
// ============================================================================

import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Eye,
  Code2,
  Copy,
  Sparkles,
  Check,
  Sun,
  Moon,
  Maximize2,
  Star,
  X,
} from 'lucide-react';
import { UI_BLOCK_CATEGORIES, UI_BLOCKS } from '../data/uiBlocks.js';

const FAV_BLOCKS_STORAGE_KEY = 'developrkit_fav_blocks';

function loadSavedFavoriteBlocks() {
  try {
    const raw = localStorage.getItem(FAV_BLOCKS_STORAGE_KEY);
    const parsed = JSON.parse(raw || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function getDotCanvasStyle(isDarkSurface) {
  return {
    backgroundColor: isDarkSurface ? '#09090B' : '#FFFFFF',
    backgroundImage: isDarkSurface
      ? 'radial-gradient(rgba(255, 255, 255, 0.14) 1px, transparent 1px)'
      : 'radial-gradient(rgba(24, 24, 27, 0.12) 1px, transparent 1px)',
    backgroundSize: '16px 16px',
    colorScheme: isDarkSurface ? 'dark' : 'light',
  };
}

function buildBlockAiPrompt(block, activeHtml, variantLabel = '') {
  const variantLine = variantLabel ? ` (${variantLabel} variant)` : '';
  return [
    `Build a "${block.title}"${variantLine} (${block.category}) UI component using clean HTML & Tailwind CSS:`,
    `- Goal: ${block.description}`,
    '- Keep subtle 1px borders, responsive spacing, and crisp Light + Dark mode support.',
    '',
    'Reference HTML / CSS markup:',
    activeHtml,
  ].join('\n');
}

export default function UiBlocksGallery({ onShowToast, initialSearchSeed }) {
  const notify = onShowToast || (() => {});

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [codeViewIds, setCodeViewIds] = useState({});
  const [variantSelections, setVariantSelections] = useState({});
  const [cardThemeOverrides, setCardThemeOverrides] = useState({});
  const [favIds, setFavIds] = useState(loadSavedFavoriteBlocks);
  const [copiedKey, setCopiedKey] = useState('');
  const [expandedBlockId, setExpandedBlockId] = useState(null);

  // Track global HTML theme class cleanly as default fallback for card canvases
  const [isGlobalDark, setIsGlobalDark] = useState(() =>
    document.documentElement.classList.contains('dark')
  );

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsGlobalDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (initialSearchSeed?.query) {
      setSearchQuery(initialSearchSeed.query);
      setActiveCategory('All');
    }
  }, [initialSearchSeed]);

  useEffect(() => {
    try {
      localStorage.setItem(FAV_BLOCKS_STORAGE_KEY, JSON.stringify(favIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [favIds]);

  useEffect(() => {
    if (!expandedBlockId) return undefined;
    const handleEscape = (event) => {
      if (event.key === 'Escape') setExpandedBlockId(null);
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [expandedBlockId]);

  const favSet = useMemo(() => new Set(favIds), [favIds]);

  // Precompute category counts for 21st.dev-style filter pills
  const categoryCounts = useMemo(() => {
    const counts = { All: UI_BLOCKS.length, Favorites: favIds.length };
    UI_BLOCKS.forEach((block) => {
      counts[block.category] = (counts[block.category] || 0) + 1;
    });
    return counts;
  }, [favIds.length]);

  const filteredBlocks = useMemo(() => {
    const clean = searchQuery.trim().toLowerCase();
    return UI_BLOCKS.filter((block) => {
      if (activeCategory === 'Favorites') {
        if (!favSet.has(block.id)) return false;
      } else if (
        activeCategory !== 'All' &&
        block.category !== activeCategory
      ) {
        return false;
      }

      if (!clean) return true;
      return (
        block.title.toLowerCase().includes(clean) ||
        block.description.toLowerCase().includes(clean) ||
        block.category.toLowerCase().includes(clean)
      );
    });
  }, [searchQuery, activeCategory, favSet]);

  const getActiveVariant = (block) => {
    if (!Array.isArray(block.variants) || block.variants.length === 0) {
      return { label: '', html: block.html, index: 0 };
    }
    const idx = Math.min(
      variantSelections[block.id] || 0,
      block.variants.length - 1
    );
    return {
      label: block.variants[idx].label,
      html: block.variants[idx].html,
      index: idx,
    };
  };

  const getCardDarkMode = (blockId) => {
    if (cardThemeOverrides[blockId] !== undefined) {
      return cardThemeOverrides[blockId] === 'dark';
    }
    return isGlobalDark;
  };

  const toggleCardTheme = (blockId) => {
    setCardThemeOverrides((prev) => {
      const currentDark =
        prev[blockId] !== undefined ? prev[blockId] === 'dark' : isGlobalDark;
      return {
        ...prev,
        [blockId]: currentDark ? 'light' : 'dark',
      };
    });
  };

  const toggleFavorite = (block) => {
    setFavIds((prev) => {
      const exists = prev.includes(block.id);
      notify(
        exists
          ? `Removed "${block.title}" from favorites.`
          : `Bookmarked "${block.title}" to favorites.`
      );
      return exists ? prev.filter((id) => id !== block.id) : [...prev, block.id];
    });
  };

  const toggleCardView = (id) => {
    setCodeViewIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const copyText = async (text, toastText, flashKey) => {
    try {
      await navigator.clipboard.writeText(text);
      notify(toastText);
      setCopiedKey(flashKey);
      setTimeout(() => {
        setCopiedKey((current) => (current === flashKey ? '' : current));
      }, 1200);
    } catch {
      notify('Clipboard unavailable — please copy manually.');
    }
  };

  // Prevent demo links/forms inside live previews from navigating away
  const handlePreviewInteraction = (event) => {
    if (event.target.closest('a, button[type="submit"], form')) {
      event.preventDefault();
    }
  };

  const expandedBlock = useMemo(
    () => UI_BLOCKS.find((b) => b.id === expandedBlockId) || null,
    [expandedBlockId]
  );

  return (
    <div className="mt-5 space-y-5">
      {/* --------------------------------------------------------------------
          Top Toolbar: Search Input & 21st.dev-Style Category Pills with Counts
         -------------------------------------------------------------------- */}
      <div className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-zinc-50/60 p-3 sm:p-4 dark:border-zinc-800 dark:bg-zinc-900/30">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search blocks, buttons, or loaders..."
              className="h-9 w-full rounded-lg border border-zinc-200 bg-white pl-8 pr-8 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-600"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear blocks search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
            Showing {filteredBlocks.length} of {UI_BLOCKS.length} components
          </span>
        </div>

        {/* Category Filter Pills with Live Item Counts + Favorites */}
        <div className="flex flex-wrap items-center gap-1.5">
          {UI_BLOCK_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count = categoryCounts[category] || 0;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded px-1 py-0.5 font-mono text-[10px] ${
                    isActive
                      ? 'bg-white/15 text-white dark:bg-black/10 dark:text-zinc-900'
                      : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setActiveCategory('Favorites')}
            className={`inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 text-xs font-medium transition-colors ${
              activeCategory === 'Favorites'
                ? 'border-amber-500 bg-amber-500 text-zinc-950'
                : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100'
            }`}
          >
            <Star
              className={`h-3.5 w-3.5 shrink-0 ${
                activeCategory === 'Favorites'
                  ? 'fill-zinc-950 text-zinc-950'
                  : 'text-amber-500'
              }`}
            />
            <span>Favorites</span>
            <span
              className={`rounded px-1 py-0.5 font-mono text-[10px] ${
                activeCategory === 'Favorites'
                  ? 'bg-black/10 text-zinc-950'
                  : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400'
              }`}
            >
              {favIds.length}
            </span>
          </button>
        </div>
      </div>

      {/* --------------------------------------------------------------------
          Blocks Grid (Dotted Canvas + Variants + Per-Card Controls)
         -------------------------------------------------------------------- */}
      {filteredBlocks.length === 0 ? (
        <div className="rounded-xl border border-zinc-200 bg-zinc-50/50 p-10 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/30 dark:text-zinc-400">
          {activeCategory === 'Favorites'
            ? 'No bookmarked components yet. Click ★ on any card to save it here.'
            : `No components match "${searchQuery}". Try clearing the search or choosing All.`}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {filteredBlocks.map((block) => {
            const isCodeView = Boolean(codeViewIds[block.id]);
            const isCardDark = getCardDarkMode(block.id);
            const isFav = favSet.has(block.id);
            const activeVariant = getActiveVariant(block);
            const htmlCopied = copiedKey === `${block.id}-html`;
            const promptCopied = copiedKey === `${block.id}-prompt`;

            return (
              <article
                key={block.id}
                className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700"
              >
                {/* Card Header: Top Category + Controls Row, Unclipped Title Below */}
                <div className="border-b border-zinc-100 px-4 py-3 dark:border-zinc-900">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-6 shrink-0 items-center whitespace-nowrap rounded border border-zinc-200 bg-zinc-50 px-2 font-mono text-[10px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                      {block.category}
                    </span>

                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => toggleCardTheme(block.id)}
                        title={
                          isCardDark
                            ? 'Switch preview canvas to Light'
                            : 'Switch preview canvas to Dark'
                        }
                        aria-label={`Toggle light/dark preview for ${block.title}`}
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                      >
                        {isCardDark ? (
                          <Sun className="h-3.5 w-3.5 text-amber-400" />
                        ) : (
                          <Moon className="h-3.5 w-3.5" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleFavorite(block)}
                        title={
                          isFav ? 'Remove bookmark' : 'Bookmark component'
                        }
                        aria-label={`Bookmark ${block.title}`}
                        className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border transition-colors ${
                          isFav
                            ? 'border-amber-300 bg-amber-50 text-amber-500 dark:border-amber-700/60 dark:bg-amber-950/50'
                            : 'border-zinc-200 bg-white text-zinc-400 hover:border-zinc-300 hover:text-amber-500 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700'
                        }`}
                      >
                        <Star
                          className={`h-3.5 w-3.5 ${
                            isFav ? 'fill-amber-500 text-amber-500' : ''
                          }`}
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => setExpandedBlockId(block.id)}
                        title="Expand preview & code"
                        aria-label={`Expand ${block.title}`}
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleCardView(block.id)}
                        className="inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-zinc-200 bg-white px-2 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
                      >
                        {isCodeView ? (
                          <>
                            <Eye className="h-3 w-3 shrink-0" />
                            <span>Preview</span>
                          </>
                        ) : (
                          <>
                            <Code2 className="h-3 w-3 shrink-0" />
                            <span>Code</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <h3 className="mt-2 truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                    {block.title}
                  </h3>
                  <p className="mt-0.5 truncate text-[11px] text-zinc-500 dark:text-zinc-400">
                    {block.description}
                  </p>
                </div>

                {/* Live Variant Switcher Pills (if block defines variants) */}
                {Array.isArray(block.variants) && block.variants.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1 border-b border-zinc-100 bg-zinc-50/70 px-3 py-2 dark:border-zinc-900 dark:bg-zinc-900/30">
                    <span className="mr-1 text-[10px] font-medium text-zinc-400 dark:text-zinc-500">
                      Variant:
                    </span>
                    {block.variants.map((variant, idx) => {
                      const isSelected = activeVariant.index === idx;
                      return (
                        <button
                          key={variant.label}
                          type="button"
                          onClick={() =>
                            setVariantSelections((prev) => ({
                              ...prev,
                              [block.id]: idx,
                            }))
                          }
                          className={`inline-flex h-6 shrink-0 items-center whitespace-nowrap rounded-md border px-2 text-[10px] font-medium transition-colors ${
                            isSelected
                              ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                              : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                          }`}
                        >
                          {variant.label}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Dotted Preview Stage (znuost-style) OR Formatted HTML/CSS Code */}
                {isCodeView ? (
                  <div className="flex-1 bg-zinc-50/70 p-4 dark:bg-zinc-900/40">
                    <pre className="max-h-64 overflow-auto rounded-lg border border-zinc-200 bg-zinc-950 p-3.5 font-mono text-[11px] leading-relaxed text-zinc-100 dark:border-zinc-800">
                      <code>{activeVariant.html}</code>
                    </pre>
                  </div>
                ) : (
                  <div
                    style={getDotCanvasStyle(isCardDark)}
                    className={`flex min-h-[172px] flex-1 items-center justify-center p-5 transition-colors ${
                      isCardDark ? 'dark text-zinc-100' : 'text-zinc-900'
                    }`}
                  >
                    <div
                      onClick={handlePreviewInteraction}
                      onSubmit={handlePreviewInteraction}
                      className="flex w-full items-center justify-center"
                    >
                      <div
                        className={
                          block.category === 'Buttons' ||
                          block.category === 'Loaders'
                            ? 'flex w-full items-center justify-center'
                            : 'w-full'
                        }
                        dangerouslySetInnerHTML={{ __html: activeVariant.html }}
                      />
                    </div>
                  </div>
                )}

                {/* Uniform h-8 Single-Line Bottom Actions: Copy Code & Copy AI Prompt */}
                <div className="grid grid-cols-2 gap-2 border-t border-zinc-100 bg-zinc-50/50 p-2.5 dark:border-zinc-900 dark:bg-zinc-900/20">
                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        activeVariant.html,
                        `Copied code for "${block.title}"${
                          activeVariant.label
                            ? ` (${activeVariant.label})`
                            : ''
                        }.`,
                        `${block.id}-html`
                      )
                    }
                    className="inline-flex h-8 items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-zinc-200 bg-white px-2.5 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                  >
                    {htmlCopied ? (
                      <Check className="h-3 w-3 shrink-0 text-emerald-500" />
                    ) : (
                      <Copy className="h-3 w-3 shrink-0" />
                    )}
                    <span className="truncate">
                      {htmlCopied ? 'Copied Code' : 'Copy Code'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        buildBlockAiPrompt(
                          block,
                          activeVariant.html,
                          activeVariant.label
                        ),
                        `Copied AI prompt for "${block.title}".`,
                        `${block.id}-prompt`
                      )
                    }
                    className="inline-flex h-8 items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-zinc-200 bg-white px-2.5 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                  >
                    {promptCopied ? (
                      <Check className="h-3 w-3 shrink-0 text-emerald-500" />
                    ) : (
                      <Sparkles className="h-3 w-3 shrink-0" />
                    )}
                    <span className="truncate">
                      {promptCopied ? 'Copied!' : 'Copy AI Prompt'}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* --------------------------------------------------------------------
          Expand Inspect Modal (Live Dotted Canvas + Code View + Surface Toggle)
         -------------------------------------------------------------------- */}
      {expandedBlock &&
        (() => {
          const modalVariant = getActiveVariant(expandedBlock);
          const modalDark = getCardDarkMode(expandedBlock.id);
          const isModalFav = favSet.has(expandedBlock.id);

          return (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-sm"
              onClick={() => setExpandedBlockId(null)}
              role="dialog"
              aria-modal="true"
              aria-label={`${expandedBlock.title} preview modal`}
            >
              <div
                className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
                onClick={(event) => event.stopPropagation()}
              >
                {/* Modal Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 px-5 py-3.5 dark:border-zinc-800">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                        {expandedBlock.title}
                      </h3>
                      <span className="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                        {expandedBlock.category}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                      {expandedBlock.description}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => toggleCardTheme(expandedBlock.id)}
                      className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900"
                    >
                      {modalDark ? (
                        <Sun className="h-3.5 w-3.5 text-amber-400" />
                      ) : (
                        <Moon className="h-3.5 w-3.5" />
                      )}
                      <span>{modalDark ? 'Dark Surface' : 'Light Surface'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleFavorite(expandedBlock)}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-500 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-900"
                      aria-label="Toggle bookmark"
                    >
                      <Star
                        className={`h-4 w-4 ${
                          isModalFav
                            ? 'fill-amber-500 text-amber-500'
                            : 'text-zinc-400'
                        }`}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => setExpandedBlockId(null)}
                      aria-label="Close modal"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Variant Switcher Inside Modal */}
                {Array.isArray(expandedBlock.variants) &&
                  expandedBlock.variants.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 border-b border-zinc-200 bg-zinc-50/70 px-5 py-2.5 dark:border-zinc-800 dark:bg-zinc-900/30">
                      <span className="mr-1 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                        Variant:
                      </span>
                      {expandedBlock.variants.map((variant, idx) => (
                        <button
                          key={variant.label}
                          type="button"
                          onClick={() =>
                            setVariantSelections((prev) => ({
                              ...prev,
                              [expandedBlock.id]: idx,
                            }))
                          }
                          className={`inline-flex h-7 shrink-0 items-center whitespace-nowrap rounded-md border px-2.5 text-xs font-medium transition-colors ${
                            modalVariant.index === idx
                              ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                              : 'border-zinc-200 bg-white text-zinc-600 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                          }`}
                        >
                          {variant.label}
                        </button>
                      ))}
                    </div>
                  )}

                {/* Modal Body: Dotted Preview + Code Block */}
                <div className="flex-1 space-y-4 overflow-y-auto p-5">
                  <div
                    style={getDotCanvasStyle(modalDark)}
                    className={`flex min-h-[200px] items-center justify-center rounded-xl border border-zinc-200 p-6 dark:border-zinc-800 ${
                      modalDark ? 'dark text-zinc-100' : 'text-zinc-900'
                    }`}
                  >
                    <div
                      onClick={handlePreviewInteraction}
                      onSubmit={handlePreviewInteraction}
                      className="flex w-full items-center justify-center"
                    >
                      <div
                        className={
                          expandedBlock.category === 'Buttons' ||
                          expandedBlock.category === 'Loaders'
                            ? 'flex w-full items-center justify-center'
                            : 'w-full'
                        }
                        dangerouslySetInnerHTML={{ __html: modalVariant.html }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      HTML / CSS Source
                    </div>
                    <pre className="max-h-60 overflow-auto rounded-xl border border-zinc-200 bg-zinc-950 p-4 font-mono text-[11px] leading-relaxed text-zinc-100 dark:border-zinc-800">
                      <code>{modalVariant.html}</code>
                    </pre>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="grid grid-cols-2 gap-2 border-t border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-900/30">
                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        modalVariant.html,
                        `Copied code for "${expandedBlock.title}"${
                          modalVariant.label
                            ? ` (${modalVariant.label})`
                            : ''
                        }.`,
                        `${expandedBlock.id}-modal-html`
                      )
                    }
                    className="inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-zinc-900 px-3 text-xs font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                  >
                    {copiedKey === `${expandedBlock.id}-modal-html` ? (
                      <Check className="h-3.5 w-3.5 shrink-0" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 shrink-0" />
                    )}
                    <span>Copy Code</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        buildBlockAiPrompt(
                          expandedBlock,
                          modalVariant.html,
                          modalVariant.label
                        ),
                        `Copied AI prompt for "${expandedBlock.title}".`,
                        `${expandedBlock.id}-modal-prompt`
                      )
                    }
                    className="inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-800 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
                  >
                    {copiedKey === `${expandedBlock.id}-modal-prompt` ? (
                      <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    ) : (
                      <Sparkles className="h-3.5 w-3.5 shrink-0" />
                    )}
                    <span>Copy AI Prompt</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })()}
    </div>
  );
}
