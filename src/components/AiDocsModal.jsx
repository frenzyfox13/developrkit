// ============================================================================
// AI Docs / llms.txt Modal — DeveloprKit (Chunk 9)
// Opened from the "</> llms.txt" button in Navbar.jsx.
// Lets builders and AI coding tools view /llms.txt, copy its full Markdown
// contents, or copy a ready-made AI IDE prompt referencing <origin>/llms.txt.
// ============================================================================

import { useEffect, useState } from 'react';
import {
  X,
  Copy,
  Check,
  ExternalLink,
  Sparkles,
  Code2,
} from 'lucide-react';

export default function AiDocsModal({ isOpen, onClose, showToast }) {
  const [copiedKey, setCopiedKey] = useState('');
  const [isFetchingLlms, setIsFetchingLlms] = useState(false);

  const origin =
    typeof window !== 'undefined' ? window.location.origin : 'https://developrkit.pages.dev';
  const llmsUrl = `${origin}/llms.txt`;

  const aiIdePrompt = `Use the design tokens, SKILL.md blueprints, and UI patterns from ${llmsUrl} to build a clean, accessible React + Tailwind CSS interface with subtle 1px borders and Dark/Light mode support.`;

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const markCopied = (key) => {
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((current) => (current === key ? '' : current));
    }, 1200);
  };

  const handleCopyLlmsContent = async () => {
    setIsFetchingLlms(true);
    try {
      const response = await fetch('/llms.txt');
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const text = await response.text();
      await navigator.clipboard.writeText(text);
      markCopied('llms');
      if (showToast) showToast('Copied full /llms.txt content to clipboard.');
    } catch {
      if (showToast) showToast('Could not fetch /llms.txt — try opening the link directly.');
    } finally {
      setIsFetchingLlms(false);
    }
  };

  const handleCopyIdePrompt = async () => {
    try {
      await navigator.clipboard.writeText(aiIdePrompt);
      markCopied('prompt');
      if (showToast) showToast('Copied AI IDE prompt to clipboard.');
    } catch {
      if (showToast) showToast('Clipboard unavailable — please copy manually.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-docs-modal-title"
    >
      <div
        className="w-full max-w-lg rounded-xl border border-zinc-200 bg-white p-5 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
              <Code2 className="h-4 w-4" />
            </span>
            <div>
              <h2
                id="ai-docs-modal-title"
                className="text-base font-semibold text-zinc-900 dark:text-zinc-100"
              >
                AI Agent Ready (<code className="font-mono text-sm">llms.txt</code>)
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Give Cursor, Claude Code, Windsurf, or Antigravity direct context.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-zinc-200 p-1 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
            aria-label="Close AI docs modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Live /llms.txt + /llms-full.txt + /r/registry.json Endpoints */}
        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between gap-2 rounded-lg border border-zinc-200 bg-zinc-50/80 px-3 py-2.5 dark:border-zinc-800 dark:bg-zinc-900/50">
            <div className="min-w-0">
              <div className="text-[10px] font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                Compact Index
              </div>
              <div className="truncate font-mono text-xs text-zinc-800 dark:text-zinc-200">
                {llmsUrl}
              </div>
            </div>

            <a
              href="/llms.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-zinc-600"
            >
              <span>Open</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <a
              href="/llms-full.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 rounded-lg border border-zinc-200 bg-zinc-50/60 px-3 py-2 text-xs font-mono text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-300 dark:hover:border-zinc-700"
            >
              <span className="truncate">/llms-full.txt</span>
              <ExternalLink className="h-3 w-3 shrink-0" />
            </a>

            <a
              href="/r/registry.json"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 rounded-lg border border-zinc-200 bg-zinc-50/60 px-3 py-2 text-xs font-mono text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-300 dark:hover:border-zinc-700"
            >
              <span className="truncate">/r/registry.json</span>
              <ExternalLink className="h-3 w-3 shrink-0" />
            </a>
          </div>
        </div>

        {/* Preview of AI IDE Prompt */}
        <div className="mt-3 rounded-lg border border-zinc-200 bg-zinc-50/50 p-3 dark:border-zinc-800 dark:bg-zinc-900/30">
          <div className="text-[10px] font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
            Example IDE Prompt
          </div>
          <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-zinc-700 dark:text-zinc-300">
            {aiIdePrompt}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <button
            type="button"
            onClick={handleCopyLlmsContent}
            disabled={isFetchingLlms}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-zinc-900 px-3 text-xs font-medium text-white transition-colors hover:bg-zinc-800 disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            {copiedKey === 'llms' ? (
              <Check className="h-3.5 w-3.5 text-emerald-400 dark:text-emerald-600" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            <span>
              {copiedKey === 'llms'
                ? 'Copied llms.txt!'
                : isFetchingLlms
                  ? 'Fetching...'
                  : 'Copy llms.txt Content'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleCopyIdePrompt}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
          >
            {copiedKey === 'prompt' ? (
              <Check className="h-3.5 w-3.5 text-emerald-500" />
            ) : (
              <Sparkles className="h-3.5 w-3.5" />
            )}
            <span>
              {copiedKey === 'prompt' ? 'Copied Prompt!' : 'Copy AI IDE Prompt'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

