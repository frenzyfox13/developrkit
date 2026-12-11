// ============================================================================
// DropGatePage Component — Standalone /drop/:slug & /drop?d=... X-Link Gate
// Features:
//   - Supports static drops from src/data/xDrops.json (/drop/<slug>) AND
//     instant phone-generated links (/drop?d=<base64url> from /make-drop)
//   - Validates pasted X / Twitter status URLs client-side
//   - Optionally verifies expectedPostIdOrUrl when provided
//   - Persists unlocked state per drop in localStorage (+ quick Reset toggle)
//   - Reveals "Open Resource ->" card upon unlock + @mujebolnedo footer note
// ============================================================================

import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Lock,
  Moon,
  RotateCcw,
  Sun,
  Unlock,
  AlertCircle,
} from 'lucide-react';
import xDrops from '../data/xDrops.json';
import { decodeDropPayload } from '../utils/dropPayload.js';

const X_STATUS_REGEX =
  /^https?:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/(\d+)/i;
const STORAGE_KEY_PREFIX = 'developrkit_drop_unlocked_';

function getStorageKey(dropId) {
  return `${STORAGE_KEY_PREFIX}${dropId}`;
}

export default function DropGatePage({
  slug = '',
  encodedDrop = '',
  isDark,
  onToggleTheme,
  onNavigateHome,
  showToast,
}) {
  const drop = useMemo(() => {
    if (encodedDrop) {
      return decodeDropPayload(encodedDrop);
    }
    return xDrops.find((item) => item.slug === slug) || null;
  }, [slug, encodedDrop]);

  const activeDropId = drop?.slug || slug || '';

  const [postUrl, setPostUrl] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(() => {
    if (!activeDropId) return false;
    try {
      return localStorage.getItem(getStorageKey(activeDropId)) === '1';
    } catch {
      return false;
    }
  });

  // Sync unlocked state if drop changes
  useEffect(() => {
    if (!activeDropId) {
      setIsUnlocked(false);
      return;
    }
    try {
      setIsUnlocked(localStorage.getItem(getStorageKey(activeDropId)) === '1');
    } catch {
      setIsUnlocked(false);
    }
    setErrorMsg('');
  }, [activeDropId]);

  const handleVerifySubmit = (event) => {
    event.preventDefault();
    if (!drop) return;

    const trimmed = postUrl.trim();
    const match = trimmed.match(X_STATUS_REGEX);

    if (!match) {
      setErrorMsg(
        'Please paste a valid X post URL (e.g. https://x.com/username/status/1234567890).'
      );
      return;
    }

    const expected = String(drop.expectedPostIdOrUrl || '').trim();
    if (expected) {
      const statusId = match[2];
      const matchesExpected =
        trimmed.toLowerCase().includes(expected.toLowerCase()) ||
        statusId === expected;

      if (!matchesExpected) {
        setErrorMsg(
          `This link does not match the required X post (${expected}). Please paste the exact X post URL.`
        );
        return;
      }
    }

    setErrorMsg('');
    setIsUnlocked(true);
    try {
      localStorage.setItem(getStorageKey(drop.slug), '1');
    } catch {
      // Ignore storage errors in private mode
    }

    if (showToast) {
      showToast(`Unlocked "${drop.title}"!`);
    }
  };

  const handleResetLock = () => {
    if (!drop) return;
    setIsUnlocked(false);
    setPostUrl('');
    setErrorMsg('');
    try {
      localStorage.removeItem(getStorageKey(drop.slug));
    } catch {
      // Ignore storage errors
    }
    if (showToast) {
      showToast('Drop lock reset on this browser.');
    }
  };

  const creatorHandle = drop?.creatorHandle || 'mujebolnedo';

  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      {/* Minimal Header */}
      <header className="border-b border-zinc-200 bg-white/90 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/90">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between gap-3 px-4 sm:px-6">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
            <span>Back to DeveloprKit</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-tight text-zinc-800 dark:text-zinc-200">
              <Layers className="h-4 w-4 text-zinc-500" />
              <span>DeveloprKit Drop</span>
            </span>

            <button
              type="button"
              onClick={onToggleTheme}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Centered Drop Card */}
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-4 py-12 sm:px-6">
        {!drop ? (
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 text-center shadow-sm sm:p-8 dark:border-zinc-800 dark:bg-zinc-950">
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
              <AlertCircle className="h-5 w-5" />
            </span>
            <h1 className="mt-4 text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              Drop not found
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              {encodedDrop
                ? 'This drop link looks incomplete or damaged. Ask for a fresh link or try an active drop below.'
                : 'No drop exists for that slug. Try one of our active drops below or return to the main gallery.'}
            </p>

            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {xDrops.map((item) => (
                <a
                  key={item.slug}
                  href={`/drop/${item.slug}`}
                  className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-zinc-50 px-3 font-mono text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700"
                >
                  <span>/drop/{item.slug}</span>
                  <ArrowRight className="h-3 w-3 shrink-0" />
                </a>
              ))}
            </div>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
            {/* Top Status Strip */}
            <div className="flex items-center justify-between border-b border-zinc-100 bg-zinc-50/80 px-5 py-3 dark:border-zinc-900 dark:bg-zinc-900/40">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-zinc-600 dark:text-zinc-400">
                {isUnlocked ? (
                  <Unlock className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <Lock className="h-3.5 w-3.5 text-zinc-500" />
                )}
                <span>
                  {drop.isDynamic ? 'Instant Drop' : `/drop/${drop.slug}`}
                </span>
              </span>

              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium ${
                  isUnlocked
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300'
                    : 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/50 dark:text-amber-300'
                }`}
              >
                {isUnlocked ? 'Unlocked' : 'X Post Verification'}
              </span>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-7">
              <h1 className="text-lg font-semibold tracking-tight text-zinc-900 sm:text-xl dark:text-zinc-100">
                {drop.title}
              </h1>
              {drop.description && (
                <p className="mt-2 text-xs leading-relaxed text-zinc-600 sm:text-sm dark:text-zinc-400">
                  {drop.description}
                </p>
              )}

              {isUnlocked ? (
                <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/25">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <div className="min-w-0 flex-1">
                      <h2 className="text-xs font-semibold text-emerald-900 sm:text-sm dark:text-emerald-200">
                        Resource unlocked on this browser
                      </h2>
                      <p className="mt-1 text-xs text-emerald-800/80 dark:text-emerald-300/80">
                        Your access is saved locally so you can jump straight in
                        anytime.
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-2.5">
                        <a
                          href={drop.targetUrl}
                          target={
                            drop.targetUrl.startsWith('http')
                              ? '_blank'
                              : undefined
                          }
                          rel={
                            drop.targetUrl.startsWith('http')
                              ? 'noopener noreferrer'
                              : undefined
                          }
                          className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-900 bg-zinc-900 px-4 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                        >
                          <span>Open Resource -&gt;</span>
                          {drop.targetUrl.startsWith('http') && (
                            <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                          )}
                        </a>

                        <button
                          type="button"
                          onClick={handleResetLock}
                          className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-emerald-200 bg-white/80 px-3 text-xs font-medium text-emerald-800 transition-colors hover:bg-white dark:border-emerald-800/70 dark:bg-zinc-950/60 dark:text-emerald-300 dark:hover:bg-zinc-950"
                          title="Lock this drop again on this browser"
                        >
                          <RotateCcw className="h-3 w-3 shrink-0" />
                          <span>Reset lock</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleVerifySubmit} className="mt-6 space-y-3">
                  <div>
                    <label
                      htmlFor="drop-x-url"
                      className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                    >
                      Paste the X post link to unlock
                    </label>
                    <input
                      id="drop-x-url"
                      type="url"
                      value={postUrl}
                      onChange={(event) => {
                        setPostUrl(event.target.value);
                        if (errorMsg) setErrorMsg('');
                      }}
                      placeholder={`https://x.com/${creatorHandle}/status/1234567890`}
                      className="mt-1.5 h-10 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 font-mono text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-600 dark:focus:bg-zinc-950"
                      required
                    />
                    {drop.expectedPostIdOrUrl && (
                      <p className="mt-1.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                        Expected status reference:{' '}
                        <span className="text-zinc-700 dark:text-zinc-300">
                          {drop.expectedPostIdOrUrl}
                        </span>
                      </p>
                    )}
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-300"
                    >
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="inline-flex h-10 w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-zinc-900 bg-zinc-900 px-4 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                  >
                    <Unlock className="h-3.5 w-3.5 shrink-0" />
                    <span>Verify X Post &amp; Unlock Resource</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Clean Footer Note Linking to Creator */}
      <footer className="border-t border-zinc-200 py-5 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          X-Link Drop Gate by{' '}
          <a
            href={`https://x.com/${creatorHandle}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-zinc-800 underline underline-offset-2 hover:text-zinc-950 dark:text-zinc-200 dark:hover:text-white"
          >
            @{creatorHandle}
          </a>{' '}
          · 100% browser-local unlock state on DeveloprKit.
        </div>
      </footer>
    </div>
  );
}
