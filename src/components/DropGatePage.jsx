// ============================================================================
// DropGatePage Component — Standalone /drop/:slug & /drop?d=... X-Link Gate
// Clean 2-step unlock page for viral X drops (zero notifications prompt):
//   1. Paste a valid X post link (x.com/<user>/status/<id>)
//   2. Follow @mujebolnedo on X + confirm click
//   3. Unlocked: bold Open button + copyable URL field + Explore Lab shortcut
// Every drop added from your phone via GitHub Issue (`add-x-drop.yml`) uses
// this exact page automatically.
// ============================================================================

import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Moon,
  RotateCcw,
  Sun,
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
  const [linkVerified, setLinkVerified] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(() => {
    if (!activeDropId) return false;
    try {
      return localStorage.getItem(getStorageKey(activeDropId)) === '1';
    } catch {
      return false;
    }
  });

  // Sync unlock state when route slug changes
  useEffect(() => {
    if (!activeDropId) {
      setIsUnlocked(false);
      setLinkVerified(false);
      return;
    }
    try {
      const saved = localStorage.getItem(getStorageKey(activeDropId)) === '1';
      setIsUnlocked(saved);
      setLinkVerified(saved);
    } catch {
      setIsUnlocked(false);
      setLinkVerified(false);
    }
    setErrorMsg('');
  }, [activeDropId]);

  // Step 1: Validate X post link
  const handleVerifyLink = (event) => {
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
    setLinkVerified(true);
  };

  // Step 2: Confirm follow and unlock resource
  const handleConfirmFollow = () => {
    if (!drop) return;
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
    setLinkVerified(false);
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

  const handleCopyDestination = async () => {
    if (!drop) return;
    const absoluteUrl = drop.targetUrl.startsWith('/')
      ? `${window.location.origin}${drop.targetUrl}`
      : drop.targetUrl;
    try {
      await navigator.clipboard.writeText(absoluteUrl);
      setCopiedUrl(true);
      if (showToast) showToast('Link copied!');
      setTimeout(() => setCopiedUrl(false), 1500);
    } catch {
      if (showToast) showToast('Clipboard unavailable.');
    }
  };

  const creatorHandle = drop?.creatorHandle || 'mujebolnedo';
  const stepIndex = isUnlocked ? 3 : linkVerified ? 2 : 1;

  const destinationDisplay = drop
    ? drop.targetUrl.startsWith('/')
      ? `${window.location.origin}${drop.targetUrl}`
      : drop.targetUrl
    : '';

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      {/* Minimal Top Bar */}
      <header className="px-4 pt-5 sm:px-6">
        <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
          <a
            href={`https://x.com/${creatorHandle}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-medium text-zinc-700 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
          >
            <span className="font-semibold text-zinc-900 dark:text-zinc-100">𝕏</span>
            <span>@{creatorHandle}</span>
          </a>

          <div className="flex items-center gap-2">
            <span className="rounded-full border border-zinc-200/90 bg-white/80 px-2.5 py-0.5 text-[11px] font-medium text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
              drop
            </span>
            <button
              type="button"
              onClick={onToggleTheme}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-200/90 bg-white/80 text-zinc-600 transition-colors hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-4 py-10 sm:px-6">
        {!drop ? (
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 text-center shadow-sm sm:p-8 dark:border-zinc-800 dark:bg-zinc-900">
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
              <AlertCircle className="h-5 w-5" />
            </span>
            <h1 className="mt-4 text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              Drop not found
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
              No drop exists for that link yet. Try one of the active drops below.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {xDrops.map((item) => (
                <a
                  key={item.slug}
                  href={`/drop/${item.slug}`}
                  className="inline-flex h-8 items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 font-mono text-[11px] font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300"
                >
                  <span>/drop/{item.slug}</span>
                  <ArrowRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Editorial Headline */}
            <div className="space-y-2">
              <h1 className="text-3xl font-bold lowercase tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
                {drop.title}
              </h1>
              <p className="max-w-md text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                paste the X post link, then follow @{creatorHandle} to unlock the direct link.
              </p>
            </div>

            {/* Clean 2-Step Unlock Card with 3-Bar Progress Indicator */}
            <div className="rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-[0_12px_36px_-18px_rgba(0,0,0,0.12)] sm:p-6 dark:border-zinc-800 dark:bg-zinc-900">
              {/* Progress Segments */}
              <div className="mb-5 grid grid-cols-3 gap-2" aria-hidden="true">
                {[1, 2, 3].map((seg) => (
                  <div
                    key={seg}
                    className={`h-1 rounded-full transition-colors ${
                      seg <= stepIndex
                        ? 'bg-zinc-900 dark:bg-zinc-100'
                        : 'bg-zinc-200 dark:bg-zinc-800'
                    }`}
                  />
                ))}
              </div>

              {isUnlocked ? (
                <div className="space-y-4">
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-400">
                      Unlocked
                    </div>
                    <h2 className="mt-1 text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                      direct link, ready to go.
                    </h2>
                  </div>

                  {/* Soft Green Confirmation Pills */}
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                      <Check className="h-3 w-3" />
                      post link added
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                      <Check className="h-3 w-3" />
                      followed @{creatorHandle}
                    </span>
                  </div>

                  {/* Bold Primary Open Button */}
                  <a
                    href={drop.targetUrl}
                    target={drop.targetUrl.startsWith('http') ? '_blank' : undefined}
                    rel={drop.targetUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 px-5 text-sm font-semibold lowercase text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                  >
                    <span>open {drop.title}</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  {/* Copyable Destination URL Box */}
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200/80 bg-[#FAF8F5] px-3 py-2 dark:border-zinc-800 dark:bg-zinc-950">
                    <span className="truncate font-mono text-xs text-zinc-600 dark:text-zinc-300">
                      {destinationDisplay}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyDestination}
                      className="inline-flex h-7 shrink-0 items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 text-[11px] font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
                    >
                      {copiedUrl ? (
                        <Check className="h-3 w-3 text-emerald-600" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                      <span>{copiedUrl ? 'copied' : 'copy'}</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <button
                      type="button"
                      onClick={onNavigateHome}
                      className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                    >
                      <span>explore developrkit</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>

                    <button
                      type="button"
                      onClick={handleResetLock}
                      className="inline-flex items-center gap-1 text-[11px] text-zinc-400 transition-colors hover:text-zinc-700 dark:hover:text-zinc-300"
                      title="Reset unlock state on this browser"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>reset</span>
                    </button>
                  </div>
                </div>
              ) : !linkVerified ? (
                /* Step 1: Paste X Post Link */
                <form onSubmit={handleVerifyLink} className="space-y-4">
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-400">
                      Step 1 of 2
                    </div>
                    <label
                      htmlFor="drop-x-url"
                      className="mt-1 block text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-100"
                    >
                      paste the X post link
                    </label>
                  </div>

                  <input
                    id="drop-x-url"
                    type="url"
                    value={postUrl}
                    onChange={(event) => {
                      setPostUrl(event.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder={`https://x.com/${creatorHandle}/status/1234567890`}
                    className="h-11 w-full rounded-xl border border-zinc-200 bg-[#FAF8F5] px-3.5 font-mono text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                    required
                  />

                  {errorMsg && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-300"
                    >
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 px-5 text-sm font-semibold lowercase text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                  >
                    <span>continue</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              ) : (
                /* Step 2: Follow @creatorHandle (No notifications required) */
                <div className="space-y-4">
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-400">
                      Step 2 of 2
                    </div>
                    <h2 className="mt-1 text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                      follow @{creatorHandle} on X
                    </h2>
                    <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                      quick follow for more free UI drops — then tap unlock below.
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                    <Check className="h-3 w-3" />
                    post link added
                  </span>

                  <div className="flex flex-col gap-2 sm:flex-row">
                    <a
                      href={`https://x.com/${creatorHandle}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-4 text-xs font-semibold text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
                    >
                      <span>𝕏 Follow @{creatorHandle}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleConfirmFollow}
                      className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 text-xs font-semibold lowercase text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>i followed — unlock</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Description Paragraph Underneath */}
            {drop.description && (
              <p className="text-xs leading-relaxed text-zinc-500 sm:text-sm dark:text-zinc-400">
                <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                  {drop.title}
                </span>{' '}
                — {drop.description}
              </p>
            )}

            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 text-xs text-zinc-400 transition-colors hover:text-zinc-800 dark:hover:text-zinc-200"
            >
              <ArrowLeft className="h-3 w-3" />
              <span>back to developrkit</span>
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
