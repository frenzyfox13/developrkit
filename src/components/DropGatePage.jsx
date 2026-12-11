// ============================================================================
// DropGatePage Component — Standalone /drop/:slug & /drop?d=... X-Link Gate
// Styled with a calm, elevated creator card, crisp domain preview, and tactile
// pill "Open ->" action while preserving DeveloprKit's Light & Dark themes.
// ============================================================================

import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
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

function formatDestinationDisplay(rawUrl) {
  const value = String(rawUrl || '').trim();
  if (!value) return '';
  if (value.startsWith('/')) {
    return `developrkit.netlify.app${value}`;
  }
  try {
    const parsed = new URL(value);
    const host = parsed.hostname.replace(/^www\./i, '');
    const path = parsed.pathname === '/' ? '' : parsed.pathname;
    return `${host}${path}`;
  } catch {
    return value.replace(/^https?:\/\//i, '').replace(/^www\./i, '');
  }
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
  const creatorInitial = creatorHandle.charAt(0).toUpperCase() || 'M';
  const destinationLabel = drop ? formatDestinationDisplay(drop.targetUrl) : '';

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50/70 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      {/* Minimal Top Utility Bar */}
      <header className="px-4 pt-4 sm:px-6">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-3">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-zinc-200/90 bg-white px-3 text-xs font-medium text-zinc-600 shadow-xs transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
            <span>DeveloprKit</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-zinc-200/90 bg-white text-zinc-600 shadow-xs transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? (
              <Sun className="h-3.5 w-3.5" />
            ) : (
              <Moon className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </header>

      {/* Centered Creator Card + Drop State */}
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-4 py-10 sm:px-6">
        {!drop ? (
          <div className="w-full rounded-2xl border border-zinc-200 bg-white p-6 text-center shadow-[0_10px_30px_-12px_rgba(0,0,0,0.08)] sm:p-8 dark:border-zinc-800 dark:bg-zinc-900">
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
              <AlertCircle className="h-5 w-5" />
            </span>
            <h1 className="mt-4 text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              Drop not found
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              {encodedDrop
                ? 'This drop link looks incomplete or damaged. Try an active drop below or return to DeveloprKit.'
                : 'No drop exists for that link yet. Try one of our active drops below.'}
            </p>

            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {xDrops.map((item) => (
                <a
                  key={item.slug}
                  href={`/drop/${item.slug}`}
                  className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-full border border-zinc-200 bg-zinc-50 px-3 font-mono text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300"
                >
                  <span>/drop/{item.slug}</span>
                  <ArrowRight className="h-3 w-3 shrink-0" />
                </a>
              ))}
            </div>
          </div>
        ) : (
          <div className="w-full space-y-6 text-center">
            {/* Elevated Top Creator Card */}
            <div className="mx-auto flex flex-col items-center rounded-2xl border border-zinc-200/80 bg-white px-6 py-4 shadow-[0_10px_28px_-14px_rgba(0,0,0,0.12)] dark:border-zinc-800 dark:bg-zinc-900">
              <a
                href={`https://x.com/${creatorHandle}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-900 text-base font-semibold text-white shadow-sm transition-transform hover:scale-105 dark:border-zinc-700 dark:bg-zinc-100 dark:text-zinc-900"
                aria-label={`@${creatorHandle} on X`}
              >
                {creatorInitial}
              </a>
              <a
                href={`https://x.com/${creatorHandle}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 text-sm font-semibold text-zinc-900 hover:underline dark:text-zinc-100"
              >
                @{creatorHandle}
              </a>
              <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                Resource Drop · DeveloprKit
              </span>
            </div>

            {/* Status + Title + Description */}
            <div className="space-y-1.5 px-2">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                {isUnlocked ? (
                  <>
                    <Unlock className="h-3 w-3 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">
                      Unlocked
                    </span>
                  </>
                ) : (
                  <>
                    <Lock className="h-3 w-3 text-zinc-400" />
                    <span>X Post Verification</span>
                  </>
                )}
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                {drop.title}
              </h1>

              {drop.description && (
                <p className="mx-auto max-w-sm text-xs leading-relaxed text-zinc-500 sm:text-sm dark:text-zinc-400">
                  {drop.description}
                </p>
              )}
            </div>

            {/* Tactile Action Card */}
            {isUnlocked ? (
              <div className="rounded-2xl border border-zinc-200/80 bg-white p-5 text-left shadow-[0_14px_34px_-14px_rgba(0,0,0,0.14)] dark:border-zinc-800 dark:bg-zinc-900">
                <div className="truncate text-sm font-semibold tracking-tight text-zinc-900 sm:text-base dark:text-zinc-100">
                  {destinationLabel}
                </div>

                {drop.targetUrl !== destinationLabel && (
                  <p className="mt-0.5 truncate font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                    {drop.targetUrl}
                  </p>
                )}

                <div className="mt-4 flex items-center justify-between gap-2">
                  <a
                    href={drop.targetUrl}
                    target={
                      drop.targetUrl.startsWith('http') ? '_blank' : undefined
                    }
                    rel={
                      drop.targetUrl.startsWith('http')
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full border border-zinc-200 bg-white px-5 text-xs font-semibold text-zinc-900 shadow-[0_4px_14px_rgba(0,0,0,0.08)] transition-all hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-[0_6px_18px_rgba(0,0,0,0.12)] dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:border-zinc-600"
                  >
                    <span>Open</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                    {drop.targetUrl.startsWith('http') && (
                      <ExternalLink className="h-3 w-3 shrink-0 text-zinc-400" />
                    )}
                  </a>

                  <button
                    type="button"
                    onClick={handleResetLock}
                    className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full border border-zinc-200 bg-zinc-50 px-3 text-[11px] font-medium text-zinc-500 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
                    title="Reset unlock state on this browser"
                  >
                    <RotateCcw className="h-3 w-3 shrink-0" />
                    <span>Reset lock</span>
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleVerifySubmit}
                className="rounded-2xl border border-zinc-200/80 bg-white p-5 text-left shadow-[0_14px_34px_-14px_rgba(0,0,0,0.14)] dark:border-zinc-800 dark:bg-zinc-900"
              >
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
                  className="mt-2 h-10 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 font-mono text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-600"
                  required
                />

                {drop.expectedPostIdOrUrl && (
                  <p className="mt-1.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    Expected status ID:{' '}
                    <span className="text-zinc-700 dark:text-zinc-300">
                      {drop.expectedPostIdOrUrl}
                    </span>
                  </p>
                )}

                {errorMsg && (
                  <div
                    role="alert"
                    className="mt-3 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-300"
                  >
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-zinc-900 bg-zinc-900 px-5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-zinc-800 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                >
                  <Unlock className="h-3.5 w-3.5 shrink-0" />
                  <span>Unlock Resource</span>
                </button>
              </form>
            )}

            {/* Clean Footer Line Matching Reference */}
            <p className="pt-2 text-xs text-zinc-500 dark:text-zinc-400">
              The next resources drop on my X,{' '}
              <a
                href={`https://x.com/${creatorHandle}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-zinc-800 underline underline-offset-2 hover:text-zinc-950 dark:text-zinc-200 dark:hover:text-white"
              >
                @{creatorHandle}
              </a>
              .
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
