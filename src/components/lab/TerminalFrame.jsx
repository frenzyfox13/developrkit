// ============================================================================
// TerminalFrame — Developer CLI Terminal Window with Copy Action
// Clean macOS terminal shell for CLI install instructions, curl snippets, and
// AI build logs in Light or Dark mode.
// Tunable props: title, command, outputLine, accentColor, theme, radius.
// ============================================================================

import { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';

export default function TerminalFrame({
  title = 'zsh — ~/projects/app',
  command = 'npx shadcn@latest add https://developrkit.netlify.app/r/browser-frame.json',
  outputLine = '✓ Installed components/ui/browser-frame.jsx cleanly.',
  accentColor = '#10b981',
  theme = 'dark',
  radius = 14,
}) {
  const [copied, setCopied] = useState(false);
  const isDark = String(theme).toLowerCase() !== 'light';
  const safeRadius = Math.max(4, Math.min(28, Number(radius) || 14));

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // Ignore clipboard errors in restricted frames
    }
  };

  return (
    <div
      className={`mx-auto w-full max-w-xl overflow-hidden border shadow-xl transition-colors ${
        isDark
          ? 'border-zinc-800 bg-zinc-950 text-zinc-100'
          : 'border-zinc-200 bg-white text-zinc-900'
      }`}
      style={{ borderRadius: `${safeRadius}px` }}
    >
      {/* Window Chrome */}
      <div
        className={`flex items-center justify-between gap-2 border-b px-4 py-2.5 ${
          isDark
            ? 'border-zinc-800 bg-zinc-900/80'
            : 'border-zinc-200 bg-zinc-50'
        }`}
      >
        <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>

        <div
          className={`flex min-w-0 items-center gap-1.5 font-mono text-[11px] ${
            isDark ? 'text-zinc-400' : 'text-zinc-500'
          }`}
        >
          <Terminal className="h-3 w-3 shrink-0" />
          <span className="truncate">{title}</span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex h-6 shrink-0 items-center gap-1 whitespace-nowrap rounded border px-2 font-mono text-[10px] font-medium transition-colors ${
            isDark
              ? 'border-zinc-800 bg-zinc-950 text-zinc-300 hover:bg-zinc-800'
              : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100'
          }`}
        >
          {copied ? (
            <Check className="h-3 w-3 shrink-0 text-emerald-500" />
          ) : (
            <Copy className="h-3 w-3 shrink-0" />
          )}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>

      {/* Monospace Command & Output Body */}
      <div className="space-y-2.5 p-4 font-mono text-xs leading-relaxed">
        <div className="flex items-start gap-2">
          <span className="select-none font-semibold" style={{ color: accentColor }}>
            $
          </span>
          <code className="break-all">{command}</code>
        </div>

        <div
          className={`rounded-lg border px-3 py-2 text-[11px] ${
            isDark
              ? 'border-zinc-800/80 bg-zinc-900/50 text-zinc-300'
              : 'border-zinc-200 bg-zinc-50 text-zinc-700'
          }`}
        >
          <div style={{ color: accentColor }}>{outputLine}</div>
          <div className={isDark ? 'mt-1 text-zinc-500' : 'mt-1 text-zinc-400'}>
            Ready in 0.4s · Zero extra dependencies
          </div>
        </div>
      </div>
    </div>
  );
}

