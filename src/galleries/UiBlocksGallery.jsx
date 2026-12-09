// ============================================================================
// UI Blocks Gallery — DeveloprKit (Chunk 5)
// Features:
//   - 12 ready-made Tailwind HTML blocks from src/data/uiBlocks.js
//   - Search input + Category filter pills (All, Hero & CTA, Cards & Bento,
//     Navigation, Micro-UI)
//   - Per-card "Preview / Code" toggle
//   - 1-click "Copy HTML" and "Copy AI Prompt" with Toast feedback
// Add or customize blocks inside src/data/uiBlocks.js.
// ============================================================================

import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Eye,
  Code2,
  Copy,
  Sparkles,
  Check,
} from 'lucide-react';
import { UI_BLOCK_CATEGORIES, UI_BLOCKS } from '../data/uiBlocks.js';

function buildBlockAiPrompt(block) {
  return [
    `Build a "${block.title}" (${block.category}) UI block using clean Tailwind CSS:`,
    `- Goal: ${block.description}`,
    '- Keep subtle 1px borders, responsive spacing, and crisp Light + Dark mode support.',
    '',
    'Reference HTML structure:',
    block.html,
  ].join('\n');
}

export default function UiBlocksGallery({ onShowToast, initialSearchSeed }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    if (initialSearchSeed?.query) {
      setSearchQuery(initialSearchSeed.query);
      setActiveCategory('All');
    }
  }, [initialSearchSeed]);
  const [codeViewIds, setCodeViewIds] = useState({});
  const [copiedKey, setCopiedKey] = useState('');

  const filteredBlocks = useMemo(() => {
    const clean = searchQuery.trim().toLowerCase();
    return UI_BLOCKS.filter((block) => {
      if (activeCategory !== 'All' && block.category !== activeCategory) {
        return false;
      }
      if (!clean) return true;
      return (
        block.title.toLowerCase().includes(clean) ||
        block.description.toLowerCase().includes(clean) ||
        block.category.toLowerCase().includes(clean)
      );
    });
  }, [searchQuery, activeCategory]);

  const toggleCardView = (id) => {
    setCodeViewIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const copyText = async (text, toastText, flashKey) => {
    try {
      await navigator.clipboard.writeText(text);
      onShowToast(toastText);
      setCopiedKey(flashKey);
      setTimeout(() => {
        setCopiedKey((current) => (current === flashKey ? '' : current));
      }, 1200);
    } catch {
      onShowToast('Clipboard unavailable — please copy manually.');
    }
  };

  // Prevent demo links/forms inside live previews from navigating away
  const handlePreviewInteraction = (event) => {
    if (event.target.closest('a, button[type="submit"], form')) {
      event.preventDefault();
    }
  };

  return (
    <div className="mt-5 space-y-5">
      {/* --------------------------------------------------------------------
          Top Toolbar: Search Input & Category Filter Pills
         -------------------------------------------------------------------- */}
      <div className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-zinc-50/60 p-3 sm:p-4 dark:border-zinc-800 dark:bg-zinc-900/30">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search blocks (e.g. hero, bento, pricing)..."
              className="h-9 w-full rounded-lg border border-zinc-200 bg-white pl-8 pr-3 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-600"
            />
          </div>

          <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
            {filteredBlocks.length} of {UI_BLOCKS.length} Tailwind HTML blocks
          </span>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {UI_BLOCK_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                  isActive
                    ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* --------------------------------------------------------------------
          Blocks Grid
         -------------------------------------------------------------------- */}
      {filteredBlocks.length === 0 ? (
        <div className="rounded-xl border border-zinc-200 bg-zinc-50/50 p-10 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/30 dark:text-zinc-400">
          No UI blocks match &ldquo;{searchQuery}&rdquo;. Try clearing the search or choosing All.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {filteredBlocks.map((block) => {
            const isCodeView = Boolean(codeViewIds[block.id]);
            const htmlCopied = copiedKey === `${block.id}-html`;
            const promptCopied = copiedKey === `${block.id}-prompt`;

            return (
              <article
                key={block.id}
                className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700"
              >
                {/* Card Header: Title, Category & Preview/Code Toggle */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 px-4 py-3 dark:border-zinc-900">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        {block.title}
                      </h3>
                      <span className="shrink-0 rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                        {block.category}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-[11px] text-zinc-500 dark:text-zinc-400">
                      {block.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleCardView(block.id)}
                    className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
                  >
                    {isCodeView ? (
                      <>
                        <Eye className="h-3.5 w-3.5" />
                        <span>Preview</span>
                      </>
                    ) : (
                      <>
                        <Code2 className="h-3.5 w-3.5" />
                        <span>Code</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Live Preview Stage OR Formatted HTML Code */}
                <div className="flex-1 bg-zinc-50/70 p-4 dark:bg-zinc-900/40">
                  {isCodeView ? (
                    <pre className="max-h-64 overflow-auto rounded-lg border border-zinc-200 bg-zinc-950 p-3.5 font-mono text-[11px] leading-relaxed text-zinc-100 dark:border-zinc-800">
                      <code>{block.html}</code>
                    </pre>
                  ) : (
                    <div
                      onClick={handlePreviewInteraction}
                      onSubmit={handlePreviewInteraction}
                      className="flex min-h-[168px] items-center justify-center"
                    >
                      <div
                        className="w-full"
                        dangerouslySetInnerHTML={{ __html: block.html }}
                      />
                    </div>
                  )}
                </div>

                {/* Bottom Actions: Copy HTML & Copy AI Prompt */}
                <div className="grid grid-cols-2 gap-2 border-t border-zinc-100 bg-zinc-50/50 p-2.5 dark:border-zinc-900 dark:bg-zinc-900/20">
                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        block.html,
                        `Copied Tailwind HTML for "${block.title}".`,
                        `${block.id}-html`
                      )
                    }
                    className="inline-flex h-8 items-center justify-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2.5 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                  >
                    {htmlCopied ? (
                      <Check className="h-3 w-3 text-emerald-500" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    <span>{htmlCopied ? 'Copied HTML' : 'Copy HTML'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        buildBlockAiPrompt(block),
                        `Copied AI prompt for "${block.title}".`,
                        `${block.id}-prompt`
                      )
                    }
                    className="inline-flex h-8 items-center justify-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2.5 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                  >
                    {promptCopied ? (
                      <Check className="h-3 w-3 text-emerald-500" />
                    ) : (
                      <Sparkles className="h-3 w-3" />
                    )}
                    <span>{promptCopied ? 'Copied!' : 'Copy AI Prompt'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

