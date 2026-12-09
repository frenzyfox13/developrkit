// ============================================================================
// AI Agent Skills Gallery — DeveloprKit
// Features:
//   - Top directory strip linking to 5 verified open-source SKILL.md hubs
//   - Instant search (syncs with Ctrl+K jump when passed searchQuery)
//   - Category filter pills (All, UI & Aesthetics, Tailwind & CSS, etc.)
//   - Card grid displaying name, category badge, summary, compatibility tags,
//     Inspect modal (full syntax-clean SKILL.md preview), Copy & Download
// Add or edit skills inside src/data/agentSkills.js.
// ============================================================================

import { useEffect, useMemo, useState } from 'react';
import {
  Bot,
  Search,
  ExternalLink,
  Copy,
  Check,
  Download,
  Eye,
  X,
  FileCode2,
  Terminal,
  Plus,
} from 'lucide-react';
import {
  EXTERNAL_SKILL_DIRS,
  SKILL_CATEGORIES,
  AGENT_SKILLS,
} from '../data/agentSkills.js';

const CLI_TARGET_DIRS = [
  '.cursor/skills/',
  '.claude/skills/',
  '.agent/skills/',
];

const CATEGORY_BADGE_STYLES = {
  'UI & Aesthetics':
    'border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-900/60 dark:bg-violet-950/40 dark:text-violet-300',
  'Tailwind & CSS':
    'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-900/60 dark:bg-sky-950/40 dark:text-sky-300',
  'Accessibility & UX':
    'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300',
  'Motion & Polish':
    'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-300',
};

export default function AgentSkillsGallery({
  searchQuery = '',
  onSearchChange,
  starterKit,
  onToggleKitSkill,
  showToast,
  onShowToast,
}) {
  const notify = showToast || onShowToast || (() => {});

  const [localQuery, setLocalQuery] = useState(searchQuery);
  const [activeCategory, setActiveCategory] = useState('All');
  const [cliTarget, setCliTarget] = useState(CLI_TARGET_DIRS[0]);
  const [copiedId, setCopiedId] = useState('');
  const [inspectedSkill, setInspectedSkill] = useState(null);

  useEffect(() => {
    setLocalQuery(searchQuery);
  }, [searchQuery]);

  const activeQuery = onSearchChange ? searchQuery : localQuery;

  const updateQuery = (value) => {
    if (onSearchChange) {
      onSearchChange(value);
    } else {
      setLocalQuery(value);
    }
  };

  // Close inspect modal with Escape key
  useEffect(() => {
    if (!inspectedSkill) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setInspectedSkill(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inspectedSkill]);

  const filteredSkills = useMemo(() => {
    const clean = activeQuery.trim().toLowerCase();
    return AGENT_SKILLS.filter((skill) => {
      if (activeCategory !== 'All' && skill.category !== activeCategory) {
        return false;
      }
      if (!clean) return true;

      const haystack = [
        skill.name,
        skill.category,
        skill.summary,
        ...skill.compatibleWith,
        ...skill.tags,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(clean);
    });
  }, [activeQuery, activeCategory]);

  const handleCopySkill = async (skill) => {
    try {
      await navigator.clipboard.writeText(skill.skillMd);
      setCopiedId(skill.id);
      notify(`Copied ${skill.name} SKILL.md to clipboard.`);
      setTimeout(() => {
        setCopiedId((current) => (current === skill.id ? '' : current));
      }, 1300);
    } catch {
      notify('Clipboard unavailable — use Inspect or Download SKILL.md.');
    }
  };

  const handleCopyCli = async (skill) => {
    const cleanDir = cliTarget.replace(/\/$/, '');
    const command = `mkdir -p ${cleanDir}/${skill.id} && cat << 'EOF' > ${cleanDir}/${skill.id}/SKILL.md\n${skill.skillMd}\nEOF`;
    const flashKey = `${skill.id}-cli`;
    try {
      await navigator.clipboard.writeText(command);
      setCopiedId(flashKey);
      notify(`Copied CLI installer (${cleanDir}/${skill.id}/SKILL.md).`);
      setTimeout(() => {
        setCopiedId((current) => (current === flashKey ? '' : current));
      }, 1300);
    } catch {
      notify('Clipboard unavailable — please copy from Inspect modal.');
    }
  };

  const handleDownloadSkill = (skill) => {
    const filename = `${skill.id}-SKILL.md`;
    const blob = new Blob([skill.skillMd], {
      type: 'text/markdown;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
    notify(`Downloaded ${filename}`);
  };

  return (
    <div className="mt-5 space-y-5">
      {/* --------------------------------------------------------------------
          Top Strip: Verified Open-Source SKILL.md Directories & Repos
         -------------------------------------------------------------------- */}
      <div className="rounded-xl border border-zinc-200 bg-zinc-50/60 p-3.5 sm:p-4 dark:border-zinc-800 dark:bg-zinc-900/30">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <Bot className="h-4 w-4 text-indigo-500" />
            <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
              Verified Skill Hubs &amp; Repositories
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">
            <span>CLI target:</span>
            {CLI_TARGET_DIRS.map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => setCliTarget(dir)}
                className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium transition-colors ${
                  cliTarget === dir
                    ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900'
                }`}
              >
                {dir}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          {EXTERNAL_SKILL_DIRS.map((dir) => (
            <a
              key={dir.id}
              href={dir.url}
              target="_blank"
              rel="noopener noreferrer"
              title={dir.description}
              className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
            >
              <span>{dir.name}</span>
              <span className="inline-flex items-center gap-0.5 text-[10px] text-zinc-400 dark:text-zinc-500">
                Open <ExternalLink className="h-2.5 w-2.5 shrink-0" />
              </span>
            </a>
          ))}

          <a
            href="https://github.com/frenzyfox13/developrkit/issues/new?template=submit-resource.md"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-dashed border-zinc-300 bg-white px-2.5 text-xs font-medium text-zinc-600 transition-colors hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-zinc-100"
          >
            <span>Submit Resource</span>
            <ExternalLink className="h-3 w-3 shrink-0" />
          </a>
        </div>
      </div>

      {/* --------------------------------------------------------------------
          Search Bar & Category Filter Pills
         -------------------------------------------------------------------- */}
      <div className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800 dark:bg-zinc-950">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={activeQuery}
            onChange={(e) => updateQuery(e.target.value)}
            placeholder="Filter skills (e.g. bento, dark, a11y)..."
            className="h-9 w-full rounded-lg border border-zinc-200 bg-zinc-50 pl-8 pr-8 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-700 dark:focus:bg-zinc-950"
          />
          {activeQuery && (
            <button
              type="button"
              onClick={() => updateQuery('')}
              aria-label="Clear skill search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {['All', ...SKILL_CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`inline-flex h-8 shrink-0 items-center whitespace-nowrap rounded-lg border px-2.5 text-xs font-medium transition-colors ${
                activeCategory === cat
                  ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                  : 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100'
              }`}
            >
              {cat}
            </button>
          ))}

          <span className="ml-1 inline-flex h-8 shrink-0 items-center whitespace-nowrap rounded-full border border-zinc-200 bg-zinc-50 px-2.5 font-mono text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
            {filteredSkills.length}{' '}
            {filteredSkills.length === 1 ? 'skill' : 'skills'}
          </span>
        </div>
      </div>

      {/* --------------------------------------------------------------------
          Skills Grid (10 Curated Ready-to-Use SKILL.md Packs)
         -------------------------------------------------------------------- */}
      {filteredSkills.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-200 bg-zinc-50/50 p-10 text-center dark:border-zinc-800 dark:bg-zinc-900/20">
          <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
            No skills match your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              updateQuery('');
              setActiveCategory('All');
            }}
            className="mt-3 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill) => {
            const isCopied = copiedId === skill.id;
            const isCliCopied = copiedId === `${skill.id}-cli`;
            const isPinned = Boolean(
              starterKit?.skills?.some((item) => item.id === skill.id)
            );
            const badgeStyle =
              CATEGORY_BADGE_STYLES[skill.category] ||
              'border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300';

            return (
              <article
                key={skill.id}
                className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700"
              >
                <div>
                  {/* Top Metadata Row: Category Pill & + Kit Pin Button */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-6 shrink-0 items-center whitespace-nowrap rounded-full border px-2.5 text-[10px] font-medium ${badgeStyle}`}
                    >
                      {skill.category}
                    </span>

                    {onToggleKitSkill && (
                      <button
                        type="button"
                        onClick={() => onToggleKitSkill(skill)}
                        className={`inline-flex h-6 shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2.5 text-[10px] font-medium transition-colors ${
                          isPinned
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                            : 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                        }`}
                      >
                        {isPinned ? (
                          <Check className="h-2.5 w-2.5 shrink-0" />
                        ) : (
                          <Plus className="h-2.5 w-2.5 shrink-0" />
                        )}
                        <span>{isPinned ? 'In Kit' : 'Kit'}</span>
                      </button>
                    )}
                  </div>

                  {/* Skill Slug Title */}
                  <div className="mt-2.5 flex items-center gap-1.5">
                    <FileCode2 className="h-3.5 w-3.5 shrink-0 text-indigo-500" />
                    <h3 className="truncate font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                      {skill.name}
                    </h3>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {skill.summary}
                  </p>

                  {/* Compatibility & Topic Tags */}
                  <div className="mt-3 flex flex-wrap gap-1">
                    {skill.compatibleWith.map((agent) => (
                      <span
                        key={agent}
                        className="whitespace-nowrap rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 text-[10px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
                      >
                        {agent}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Uniform 2x2 Action Footer (Fixed h-8 Single-Line Controls) */}
                <div className="mt-4 space-y-2 border-t border-zinc-100 pt-3 dark:border-zinc-900">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopySkill(skill)}
                      className="inline-flex h-8 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-zinc-900 px-2.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                    >
                      {isCopied ? (
                        <Check className="h-3.5 w-3.5 shrink-0" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 shrink-0" />
                      )}
                      <span className="truncate">
                        {isCopied ? 'Copied' : 'Copy SKILL.md'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopyCli(skill)}
                      title={`Copy CLI command for ${cliTarget}${skill.id}/SKILL.md`}
                      className="inline-flex h-8 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                    >
                      {isCliCopied ? (
                        <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      ) : (
                        <Terminal className="h-3.5 w-3.5 shrink-0" />
                      )}
                      <span className="truncate">
                        {isCliCopied ? 'CLI Copied' : 'Copy CLI'}
                      </span>
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setInspectedSkill(skill)}
                      className="inline-flex h-8 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-zinc-50/70 px-2.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                    >
                      <Eye className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">Inspect</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDownloadSkill(skill)}
                      title={`Download ${skill.id}-SKILL.md`}
                      aria-label={`Download ${skill.name} SKILL.md`}
                      className="inline-flex h-8 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-zinc-50/70 px-2.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                    >
                      <Download className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">Download</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* --------------------------------------------------------------------
          Inspect SKILL.md Modal
         -------------------------------------------------------------------- */}
      {inspectedSkill && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setInspectedSkill(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${inspectedSkill.name} SKILL.md preview`}
        >
          <div
            className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 border-b border-zinc-200 px-5 py-4 dark:border-zinc-800">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {inspectedSkill.name}/SKILL.md
                  </span>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${
                      CATEGORY_BADGE_STYLES[inspectedSkill.category] ||
                      'border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
                    }`}
                  >
                    {inspectedSkill.category}
                  </span>
                </div>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  {inspectedSkill.summary}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setInspectedSkill(null)}
                aria-label="Close modal"
                className="rounded-lg border border-zinc-200 p-1.5 text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Syntax-clean SKILL.md Preview */}
            <div className="overflow-y-auto p-5">
              <pre className="whitespace-pre-wrap break-words rounded-xl border border-zinc-200 bg-zinc-50 p-4 font-mono text-xs leading-relaxed text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
                <code>{inspectedSkill.skillMd}</code>
              </pre>
            </div>

            {/* Modal Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200 px-5 py-3.5 dark:border-zinc-800">
              <div className="flex flex-wrap items-center gap-1.5">
                {inspectedSkill.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {onToggleKitSkill && (
                  <button
                    type="button"
                    onClick={() => onToggleKitSkill(inspectedSkill)}
                    className={`inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border px-2.5 text-xs font-medium transition-colors ${
                      starterKit?.skills?.some(
                        (item) => item.id === inspectedSkill.id
                      )
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                        : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900'
                    }`}
                  >
                    {starterKit?.skills?.some(
                      (item) => item.id === inspectedSkill.id
                    ) ? (
                      <Check className="h-3.5 w-3.5 shrink-0" />
                    ) : (
                      <Plus className="h-3.5 w-3.5 shrink-0" />
                    )}
                    <span>
                      {starterKit?.skills?.some(
                        (item) => item.id === inspectedSkill.id
                      )
                        ? 'In Kit'
                        : 'Pin to Kit'}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleCopyCli(inspectedSkill)}
                  className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900"
                >
                  {copiedId === `${inspectedSkill.id}-cli` ? (
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  ) : (
                    <Terminal className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span>
                    {copiedId === `${inspectedSkill.id}-cli`
                      ? 'CLI Copied'
                      : 'Copy CLI'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDownloadSkill(inspectedSkill)}
                  className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900"
                >
                  <Download className="h-3.5 w-3.5 shrink-0" />
                  <span>Download SKILL.md</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopySkill(inspectedSkill)}
                  className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-zinc-900 px-3.5 text-xs font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                >
                  {copiedId === inspectedSkill.id ? (
                    <Check className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span>
                    {copiedId === inspectedSkill.id ? 'Copied' : 'Copy SKILL.md'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

