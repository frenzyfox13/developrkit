// ============================================================================
// MakeDropPage Component — Phone-Friendly Clean /drop/<slug> Creator
// Bookmark /make-drop on your phone:
//   1. Enter Title, Secret Resource Link & optional Note (auto-builds clean slug)
//   2. Tap "Publish Drop on GitHub ↗" (every field comes pre-filled cleanly)
//   3. Copy & share your short, clean link: https://developrkit.netlify.app/drop/<slug>
// Also allows previewing existing /drop/<slug> entries and live gate previews.
// ============================================================================

import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  Eye,
  Layers,
  Link2,
  Moon,
  Rocket,
  Smartphone,
  Sparkles,
  Sun,
} from 'lucide-react';
import {
  encodeDropPayload,
  isSafeDropTargetUrl,
} from '../utils/dropPayload.js';

const SITE_ORIGIN = 'https://developrkit.netlify.app';
const GITHUB_DROP_ISSUE_BASE =
  'https://github.com/frenzyfox13/developrkit/issues/new';

const QUICK_EXAMPLES = [
  {
    label: 'Glass UI Alarm',
    title: 'Glass UI Alarm Component',
    slug: 'glass-ui-alarm',
    description: 'Paste the X post link to grab the Glass UI Alarm source code.',
    targetUrl: '/?tab=blocks',
  },
  {
    label: 'Themes',
    title: '30 Startup DESIGN.md Blueprints',
    slug: 'startup-design-md',
    description:
      'Grab ready-to-paste DESIGN.md & SKILL.md design systems for Cursor & Claude.',
    targetUrl: '/?tab=themes',
  },
  {
    label: 'WebGL Lab',
    title: 'Zero-Dependency WebGL Shaders Pack',
    slug: 'webgl-shaders-pack',
    description:
      'Copy or install MIT React + WebGL aurora, orb, and 3D device frame components.',
    targetUrl: '/?tab=lab',
  },
];

function slugifyTitle(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

export default function MakeDropPage({
  isDark,
  onToggleTheme,
  onNavigateHome,
  onOpenDropPreview,
  showToast,
}) {
  const [title, setTitle] = useState('');
  const [customSlug, setCustomSlug] = useState('');
  const [slugEditedManually, setSlugEditedManually] = useState(false);
  const [description, setDescription] = useState('');
  const [targetUrl, setTargetUrl] = useState('');
  const [expectedPostIdOrUrl, setExpectedPostIdOrUrl] = useState('');
  const [copied, setCopied] = useState(false);

  const effectiveSlug = useMemo(() => {
    const raw = slugEditedManually ? customSlug : slugifyTitle(title);
    return slugifyTitle(raw);
  }, [slugEditedManually, customSlug, title]);

  const hasTitle = title.trim().length > 0;
  const hasSlug = effectiveSlug.length > 0;
  const hasValidTarget = isSafeDropTargetUrl(targetUrl);
  const isReady = hasTitle && hasSlug && hasValidTarget;

  const cleanShareUrl = useMemo(() => {
    if (!hasSlug) return '';
    return `${SITE_ORIGIN}/drop/${effectiveSlug}`;
  }, [hasSlug, effectiveSlug]);

  const githubPublishUrl = useMemo(() => {
    if (!isReady) return '';
    const params = new URLSearchParams({
      template: 'add-x-drop.yml',
      title: `[X Drop] ${title.trim()}`,
      slug: effectiveSlug,
      drop_title: title.trim(),
      target_url: targetUrl.trim(),
    });
    if (description.trim()) {
      params.set('description', description.trim());
    }
    if (expectedPostIdOrUrl.trim()) {
      params.set('expected_post', expectedPostIdOrUrl.trim());
    }
    return `${GITHUB_DROP_ISSUE_BASE}?${params.toString()}`;
  }, [
    isReady,
    title,
    effectiveSlug,
    targetUrl,
    description,
    expectedPostIdOrUrl,
  ]);

  const previewPayload = useMemo(() => {
    if (!isReady) return '';
    return encodeDropPayload({
      title,
      description:
        description.trim() ||
        'Paste the X post link to unlock this resource right away.',
      targetUrl,
      expectedPostIdOrUrl,
      creatorHandle: 'mujebolnedo',
    });
  }, [isReady, title, description, targetUrl, expectedPostIdOrUrl]);

  const handleCopyCleanLink = async () => {
    if (!cleanShareUrl) return;
    try {
      await navigator.clipboard.writeText(cleanShareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
      if (showToast) {
        showToast(`Copied clean URL: /drop/${effectiveSlug}`);
      }
    } catch {
      if (showToast) {
        showToast('Clipboard unavailable — please copy from the box below.');
      }
    }
  };

  const applyPreset = (preset) => {
    setTitle(preset.title);
    setCustomSlug(preset.slug);
    setSlugEditedManually(true);
    setDescription(preset.description);
    setTargetUrl(preset.targetUrl);
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      {/* Header */}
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
              <span>Clean Drop Maker</span>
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

      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        {/* Intro Strip */}
        <div className="mb-5">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
            <Smartphone className="h-3 w-3 shrink-0" />
            <span>Bookmark /make-drop on your phone</span>
          </div>
          <h1 className="mt-2 text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            Publish a Clean /drop/slug Link
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
            Create short, trustworthy links like{' '}
            <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[11px] dark:bg-zinc-900">
              /drop/glass-ui-alarm
            </code>{' '}
            with zero spammy characters—straight from your phone.
          </p>
        </div>

        {/* Quick Fill Examples */}
        <div className="mb-5 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
            Quick test fill:
          </span>
          {QUICK_EXAMPLES.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => applyPreset(preset)}
              className="inline-flex h-7 items-center gap-1 whitespace-nowrap rounded-md border border-zinc-200 bg-zinc-50 px-2.5 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700"
            >
              <Sparkles className="h-3 w-3 shrink-0 text-amber-500" />
              <span>{preset.label}</span>
            </button>
          ))}
        </div>

        {/* Form Card */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="space-y-4">
            {/* Title + Slug */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="make-drop-title"
                  className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  1. Drop Title *
                </label>
                <input
                  id="make-drop-title"
                  type="text"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="e.g. Glass UI Alarm"
                  maxLength={120}
                  className="mt-1.5 h-10 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-600 dark:focus:bg-zinc-950"
                />
              </div>

              <div>
                <label
                  htmlFor="make-drop-slug"
                  className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  2. Clean URL Slug * (/drop/...)
                </label>
                <input
                  id="make-drop-slug"
                  type="text"
                  value={slugEditedManually ? customSlug : effectiveSlug}
                  onChange={(event) => {
                    setSlugEditedManually(true);
                    setCustomSlug(event.target.value);
                  }}
                  placeholder="glass-ui-alarm"
                  className="mt-1.5 h-10 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 font-mono text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-600 dark:focus:bg-zinc-950"
                />
              </div>
            </div>

            {/* Secret Target URL */}
            <div>
              <label
                htmlFor="make-drop-target"
                className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
              >
                3. Secret Resource Link * (Drive, Notion, GitHub, or /?tab=...)
              </label>
              <input
                id="make-drop-target"
                type="text"
                value={targetUrl}
                onChange={(event) => setTargetUrl(event.target.value)}
                placeholder="https://drive.google.com/... or https://github.com/..."
                className="mt-1.5 h-10 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 font-mono text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-600 dark:focus:bg-zinc-950"
              />
              {targetUrl.trim() && !hasValidTarget && (
                <p className="mt-1 text-[11px] text-rose-600 dark:text-rose-400">
                  Enter a valid https://, http://, or /path link.
                </p>
              )}
            </div>

            {/* Optional Note & Exact Post ID */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="make-drop-desc"
                  className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Short Note (Optional)
                </label>
                <input
                  id="make-drop-desc"
                  type="text"
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  placeholder="Paste the X link to unlock right away."
                  maxLength={240}
                  className="mt-1.5 h-9 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-600 dark:focus:bg-zinc-950"
                />
              </div>

              <div>
                <label
                  htmlFor="make-drop-expected"
                  className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Exact Post ID (Optional)
                </label>
                <input
                  id="make-drop-expected"
                  type="text"
                  value={expectedPostIdOrUrl}
                  onChange={(event) =>
                    setExpectedPostIdOrUrl(event.target.value)
                  }
                  placeholder="Leave blank for any X link"
                  className="mt-1.5 h-9 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 font-mono text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-600 dark:focus:bg-zinc-950"
                />
              </div>
            </div>
          </div>

          {/* Clean URL & Mobile Publish Box */}
          <div className="mt-6 rounded-xl border border-zinc-200 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-900/40">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                <Link2 className="h-3.5 w-3.5 text-emerald-500" />
                <span>Your Clean X Post Link</span>
              </span>
              {isReady && (
                <span className="rounded bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  Short &amp; clean URL
                </span>
              )}
            </div>

            {isReady ? (
              <>
                <div className="mt-2.5 flex items-center justify-between gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2.5 dark:border-zinc-800 dark:bg-zinc-950">
                  <span className="truncate font-mono text-xs text-zinc-800 dark:text-zinc-200">
                    {cleanShareUrl}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyCleanLink}
                    className="inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-zinc-200 bg-zinc-50 px-2 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                  >
                    {copied ? (
                      <Check className="h-3 w-3 shrink-0 text-emerald-500" />
                    ) : (
                      <Copy className="h-3 w-3 shrink-0" />
                    )}
                    <span>{copied ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <a
                    href={githubPublishUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-900 bg-zinc-900 px-3 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                  >
                    <Rocket className="h-3.5 w-3.5 shrink-0" />
                    <span>Publish via GitHub</span>
                    <ExternalLink className="h-3 w-3 shrink-0 opacity-75" />
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenDropPreview && onOpenDropPreview(previewPayload)
                    }
                    className="inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                  >
                    <Eye className="h-3.5 w-3.5 shrink-0" />
                    <span>Preview Gate</span>
                  </button>
                </div>

                <p className="mt-2.5 text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
                  Step 1: Tap <strong>Publish via GitHub</strong> (everything is
                  pre-filled — just tap Create). Step 2: Wait ~30 seconds, then
                  post <span className="font-mono">{cleanShareUrl}</span> on X!
                </p>
              </>
            ) : (
              <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
                Enter a Drop Title and Secret Resource Link above to prepare
                your clean <span className="font-mono">/drop/slug</span> link.
              </p>
            )}
          </div>
        </div>
      </main>

      <footer className="border-t border-zinc-200 py-5 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          Clean Drop Links by{' '}
          <a
            href="https://x.com/mujebolnedo"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-zinc-800 underline underline-offset-2 hover:text-zinc-950 dark:text-zinc-200 dark:hover:text-white"
          >
            @mujebolnedo
          </a>{' '}
          · Zero spammy query strings.
        </div>
      </footer>
    </div>
  );
}
