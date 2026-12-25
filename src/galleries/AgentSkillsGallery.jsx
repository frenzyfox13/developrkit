// ============================================================================
// AI Agent Skills Gallery — DeveloprKit
// Calm, zero-numbers interface inspired by clean modern skill directories:
//   - Quiet top bar: Search + Grid/List toggle + Connect MCP + Skill Hubs modal
//   - Soft rounded Domain pills (All, Design, Frontend, Motion, Automation, Research)
//   - Breathable Cards & 1-line List rows with optional soft "Trending" pill
//   - Click any card/row to inspect full SKILL.md, CLI installer & Download
//   - Subtle inline Copy & + Kit quick buttons (zero card bloat)
// Add or edit skills inside src/data/agentSkills.js.
// ============================================================================

import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  ExternalLink,
  Copy,
  Check,
  Download,
  X,
  FileCode2,
  Terminal,
  Plus,
  Plug,
  FolderGit2,
  Link2,
} from 'lucide-react';
import ViewModeToggle from '../components/ViewModeToggle.jsx';
import {
  EXTERNAL_SKILL_DIRS,
  SKILL_DOMAINS,
  AGENT_SKILLS,
} from '../data/agentSkills.js';

const CLI_TARGET_DIRS = [
  '.cursor/skills/',
  '.claude/skills/',
  '.agent/skills/',
];

const MCP_ENDPOINT_URL = 'https://developrkit.netlify.app/api/mcp';

const MCP_SNIPPETS = [
  {
    id: 'antigravity',
    label: 'Antigravity',
    filename: 'mcp_config.json',
    code: JSON.stringify(
      {
        mcpServers: {
          developrkit: {
            serverUrl: MCP_ENDPOINT_URL,
          },
        },
      },
      null,
      2
    ),
  },
  {
    id: 'claude',
    label: 'Claude Code',
    filename: 'Terminal command',
    code: `claude mcp add --transport http developrkit ${MCP_ENDPOINT_URL}`,
  },
  {
    id: 'cursor',
    label: 'Cursor',
    filename: '.cursor/mcp.json',
    code: JSON.stringify(
      {
        mcpServers: {
          developrkit: {
            url: MCP_ENDPOINT_URL,
          },
        },
      },
      null,
      2
    ),
  },
];

const DOMAIN_DOT_COLORS = {
  Design: 'bg-sky-500',
  Frontend: 'bg-indigo-500',
  Motion: 'bg-amber-500',
  Automation: 'bg-emerald-500',
  Research: 'bg-violet-500',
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
  const [activeDomain, setActiveDomain] = useState('All');
  const [viewMode, setViewMode] = useState('grid');
  const [cliTarget, setCliTarget] = useState(CLI_TARGET_DIRS[0]);
  const [copiedId, setCopiedId] = useState('');
  const [inspectedSkill, setInspectedSkill] = useState(() => {
    try {
      const pathMatch = window.location.pathname.match(/^\/skills\/([^/]+)\/?$/i);
      const param =
        (pathMatch && pathMatch[1] ? decodeURIComponent(pathMatch[1]).trim() : '') ||
        new URLSearchParams(window.location.search).get('skill');
      return param ? AGENT_SKILLS.find((s) => s.id === param) || null : null;
    } catch {
      return null;
    }
  });

  // Sync inspected skill to clean canonical path (/skills/<slug>) for X sharing
  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      if (inspectedSkill) {
        const next = `/skills/${encodeURIComponent(inspectedSkill.id)}`;
        if (window.location.pathname !== next) {
          window.history.replaceState(null, '', next);
        }
      } else if (/^\/skills\/[^/]+/i.test(window.location.pathname)) {
        window.history.replaceState(null, '', '/?tab=skills');
      } else {
        url.searchParams.delete('skill');
        window.history.replaceState(null, '', `${url.pathname}${url.search}`);
      }
    } catch {
      // Ignore history restrictions
    }
  }, [inspectedSkill]);

  const handleCopySkillLink = async (skill) => {
    const shareUrl = `https://developrkit.netlify.app/skills/${encodeURIComponent(skill.id)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedId(`${skill.id}-link`);
      if (showToast) showToast(`Copied direct link to ${skill.name}!`);
      setTimeout(() => setCopiedId(''), 1400);
    } catch {
      if (showToast) showToast('Clipboard unavailable.');
    }
  };
  const [isMcpOpen, setIsMcpOpen] = useState(false);
  const [isHubsOpen, setIsHubsOpen] = useState(false);
  const [activeMcpClient, setActiveMcpClient] = useState('antigravity');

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

  // Close active modal on Escape
  useEffect(() => {
    if (!inspectedSkill && !isMcpOpen && !isHubsOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setInspectedSkill(null);
        setIsMcpOpen(false);
        setIsHubsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inspectedSkill, isMcpOpen, isHubsOpen]);

  const filteredSkills = useMemo(() => {
    const clean = activeQuery.trim().toLowerCase();
    return AGENT_SKILLS.filter((skill) => {
      if (activeDomain !== 'All' && skill.domain !== activeDomain) {
        return false;
      }
      if (!clean) return true;

      const haystack = [
        skill.name,
        skill.domain,
        skill.category,
        skill.source || '',
        skill.summary,
        ...skill.compatibleWith,
        ...skill.tags,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(clean);
    });
  }, [activeQuery, activeDomain]);

  const copyText = async (key, value, message) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(key);
      notify(message);
      setTimeout(() => {
        setCopiedId((current) => (current === key ? '' : current));
      }, 1300);
    } catch {
      notify('Clipboard unavailable — please copy manually.');
    }
  };

  const handleCopySkill = (skill) =>
    copyText(skill.id, skill.skillMd, `Copied ${skill.name} SKILL.md.`);

  const handleCopyCli = (skill) => {
    const cleanDir = cliTarget.replace(/\/$/, '');
    const command = `mkdir -p ${cleanDir}/${skill.id} && cat << 'EOF' > ${cleanDir}/${skill.id}/SKILL.md\n${skill.skillMd}\nEOF`;
    copyText(
      `${skill.id}-cli`,
      command,
      `Copied CLI command (${cleanDir}/${skill.id}/SKILL.md).`
    );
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

  const activeSnippet =
    MCP_SNIPPETS.find((item) => item.id === activeMcpClient) || MCP_SNIPPETS[0];

  return (
    <div className="mt-5 space-y-5">
      {/* --------------------------------------------------------------------
          Calm Top Toolbar: Search + Grid/List Toggle + Connect MCP + Hubs
         -------------------------------------------------------------------- */}
      <div className="space-y-3 rounded-2xl border border-zinc-200/80 bg-zinc-50/50 p-3.5 sm:p-4 dark:border-zinc-800 dark:bg-zinc-900/30">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          {/* Search Input */}
          <div className="relative w-full sm:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={activeQuery}
              onChange={(event) => updateQuery(event.target.value)}
              placeholder="Search skills..."
              className="h-9 w-full rounded-xl border border-zinc-200 bg-white pl-8 pr-8 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-600"
            />
            {activeQuery && (
              <button
                type="button"
                onClick={() => updateQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                aria-label="Clear skills search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Right Quiet Controls: View Toggle, Connect MCP, Skill Hubs */}
          <div className="flex flex-wrap items-center gap-2">
            <ViewModeToggle
              viewMode={viewMode}
              onChange={setViewMode}
              label="Skills layout view"
            />

            {/* Connect MCP Modal Button */}
            <button
              type="button"
              onClick={() => setIsMcpOpen(true)}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
            >
              <Plug className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
              <span>Connect MCP</span>
            </button>

            {/* Skill Hubs & Submit Modal Button (keeps top view calm) */}
            <button
              type="button"
              onClick={() => setIsHubsOpen(true)}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-600 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
            >
              <FolderGit2 className="h-3.5 w-3.5 shrink-0" />
              <span>Skill Hubs</span>
            </button>
          </div>
        </div>

        {/* Soft Rounded Domain Filter Pills (Zero Numbers) */}
        <div className="flex flex-wrap items-center gap-1.5">
          {['All', ...SKILL_DOMAINS].map((domain) => {
            const isActive = activeDomain === domain;
            return (
              <button
                key={domain}
                type="button"
                onClick={() => setActiveDomain(domain)}
                className={`inline-flex h-8 shrink-0 items-center whitespace-nowrap rounded-full border px-3.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'border-sky-300 bg-sky-100 text-sky-900 dark:border-sky-700 dark:bg-sky-950/70 dark:text-sky-100'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100'
                }`}
              >
                {domain}
              </button>
            );
          })}
        </div>
      </div>

      {/* --------------------------------------------------------------------
          Skills Display (Calm Cards Grid or Quiet 1-Line List)
         -------------------------------------------------------------------- */}
      {filteredSkills.length === 0 ? (
        <div className="rounded-2xl border border-zinc-200 bg-zinc-50/40 p-10 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/30 dark:text-zinc-400">
          No AI skills match your current filters.{' '}
          <button
            type="button"
            onClick={() => {
              updateQuery('');
              setActiveDomain('All');
            }}
            className="font-medium text-zinc-900 underline underline-offset-2 dark:text-zinc-100"
          >
            Show all skills
          </button>
        </div>
      ) : viewMode === 'list' ? (
        /* Quiet 1-Line List View */
        <div className="overflow-hidden rounded-2xl border border-zinc-200/80 bg-white divide-y divide-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:divide-zinc-900">
          {filteredSkills.map((skill) => {
            const isInKit = starterKit?.skills?.some(
              (item) => item.id === skill.id
            );
            const isCopied = copiedId === skill.id;
            const dotClass =
              DOMAIN_DOT_COLORS[skill.domain] || 'bg-zinc-400';

            return (
              <div
                key={skill.id}
                onClick={() => setInspectedSkill(skill)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setInspectedSkill(skill);
                  }
                }}
                role="button"
                tabIndex={0}
                className="group flex cursor-pointer flex-col gap-2.5 px-4 py-3.5 text-left transition-colors hover:bg-zinc-50/80 focus:bg-zinc-50 focus:outline-none md:grid md:grid-cols-[270px_minmax(0,1fr)_96px_auto] md:items-center md:gap-4 md:py-3 dark:hover:bg-zinc-900/40 dark:focus:bg-zinc-900/40"
              >
                {/* Col 1: Fixed-width dot + skill name + optional TRENDING badge */}
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${dotClass}`}
                    aria-hidden="true"
                  />
                  <span className="truncate font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                    {skill.name}
                  </span>
                  {skill.trending && (
                    <span className="shrink-0 rounded-full border border-sky-200 bg-sky-50 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-sky-700 dark:border-sky-800/70 dark:bg-sky-950/50 dark:text-sky-300">
                      Trending
                    </span>
                  )}
                </div>

                {/* Col 2: Flex single-line summary aligned to exact same vertical edge */}
                <span className="block min-w-0 truncate pl-4 text-xs text-zinc-500 md:pl-0 dark:text-zinc-400">
                  {skill.summary}
                </span>

                {/* Col 3: Fixed-width aligned uppercase domain tag */}
                <span className="hidden font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-400 md:block md:text-right dark:text-zinc-500">
                  {skill.domain}
                </span>

                {/* Col 4: Flush-right actions */}
                <div
                  className="flex shrink-0 items-center justify-end gap-1.5 pl-4 md:pl-0"
                  onClick={(e) => e.stopPropagation()}
                >

                  {onToggleKitSkill && (
                    <button
                      type="button"
                      onClick={() => onToggleKitSkill(skill)}
                      className={`inline-flex h-7 items-center gap-1 whitespace-nowrap rounded-lg border px-2 text-[11px] font-medium transition-colors ${
                        isInKit
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                          : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                      }`}
                    >
                      {isInKit ? (
                        <Check className="h-3 w-3 shrink-0" />
                      ) : (
                        <Plus className="h-3 w-3 shrink-0" />
                      )}
                      <span>{isInKit ? 'In Kit' : 'Kit'}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => handleCopySkill(skill)}
                    className="inline-flex h-7 items-center gap-1 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-2.5 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
                  >
                    {isCopied ? (
                      <Check className="h-3 w-3 shrink-0 text-emerald-500" />
                    ) : (
                      <Copy className="h-3 w-3 shrink-0" />
                    )}
                    <span>{isCopied ? 'Copied' : 'Copy'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopySkillLink(skill)}
                    title="Copy direct share link"
                    aria-label={`Copy share link for ${skill.name}`}
                    className="inline-flex h-7 items-center gap-1 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-2 text-[11px] font-medium text-zinc-600 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
                  >
                    {copiedId === `${skill.id}-link` ? (
                      <Check className="h-3 w-3 shrink-0 text-emerald-500" />
                    ) : (
                      <Link2 className="h-3 w-3 shrink-0" />
                    )}
                    <span className="sm:hidden">{copiedId === `${skill.id}-link` ? 'Copied' : 'Link'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Breathable, Minimal Cards Grid */
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill) => {
            const isInKit = starterKit?.skills?.some(
              (item) => item.id === skill.id
            );
            const isCopied = copiedId === skill.id;
            const dotClass =
              DOMAIN_DOT_COLORS[skill.domain] || 'bg-zinc-400';

            return (
              <article
                key={skill.id}
                onClick={() => setInspectedSkill(skill)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setInspectedSkill(skill);
                  }
                }}
                role="button"
                tabIndex={0}
                className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-zinc-200/80 bg-white p-5 text-left transition-all hover:border-zinc-300 hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700 dark:focus:ring-zinc-700"
              >
                <div>
                  {/* Quiet Header Row: Subtle Icon + Optional Trending Badge */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200/80 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                      <FileCode2 className="h-3.5 w-3.5 shrink-0" />
                    </span>

                    {skill.trending && (
                      <span className="inline-flex h-5 items-center whitespace-nowrap rounded-full border border-sky-200 bg-sky-50 px-2 text-[10px] font-medium uppercase tracking-wide text-sky-700 dark:border-sky-800/70 dark:bg-sky-950/50 dark:text-sky-300">
                        Trending
                      </span>
                    )}
                  </div>

                  {/* Bold Skill Name */}
                  <h3 className="mt-3.5 truncate font-mono text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                    {skill.name}
                  </h3>

                  {/* Calm 2-Line Summary */}
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {skill.summary}
                  </p>
                </div>

                {/* Quiet Footer: Domain Label + Subtle Quick Actions */}
                <div
                  className="mt-5 flex items-center justify-between gap-2 border-t border-zinc-100 pt-3 dark:border-zinc-900"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${dotClass}`}
                      aria-hidden="true"
                    />
                    <span>{skill.domain}</span>
                  </span>

                  <div className="flex items-center gap-1.5">
                    {onToggleKitSkill && (
                      <button
                        type="button"
                        onClick={() => onToggleKitSkill(skill)}
                        className={`inline-flex h-7 items-center gap-1 whitespace-nowrap rounded-lg border px-2 text-[11px] font-medium transition-colors ${
                          isInKit
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                            : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                        }`}
                        title={
                          isInKit ? 'Remove from Starter Kit' : 'Pin to Starter Kit'
                        }
                      >
                        {isInKit ? (
                          <Check className="h-3 w-3 shrink-0" />
                        ) : (
                          <Plus className="h-3 w-3 shrink-0" />
                        )}
                        <span>{isInKit ? 'In Kit' : 'Kit'}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleCopySkill(skill)}
                      className="inline-flex h-7 items-center gap-1 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-2.5 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
                    >
                      {isCopied ? (
                        <Check className="h-3 w-3 shrink-0 text-emerald-500" />
                      ) : (
                        <Copy className="h-3 w-3 shrink-0" />
                      )}
                      <span>{isCopied ? 'Copied' : 'Copy'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopySkillLink(skill)}
                      title="Copy direct share link"
                      aria-label={`Copy share link for ${skill.name}`}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-500 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
                    >
                      {copiedId === `${skill.id}-link` ? (
                        <Check className="h-3 w-3 shrink-0 text-emerald-500" />
                      ) : (
                        <Link2 className="h-3 w-3 shrink-0" />
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* --------------------------------------------------------------------
          Inspect SKILL.md Modal (Full Spec + CLI Installer + Download)
         -------------------------------------------------------------------- */}
      {inspectedSkill && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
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
                  <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                    {inspectedSkill.domain}
                  </span>
                  {inspectedSkill.source && (
                    <span className="text-[11px] text-zinc-400 dark:text-zinc-500">
                      · {inspectedSkill.source}
                    </span>
                  )}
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

            {/* CLI Target Directory Switcher inside Modal */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 bg-zinc-50/70 px-5 py-2.5 dark:border-zinc-900 dark:bg-zinc-900/40">
              <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                Install folder for Copy CLI:
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {CLI_TARGET_DIRS.map((dir) => (
                  <button
                    key={dir}
                    type="button"
                    onClick={() => setCliTarget(dir)}
                    className={`h-7 rounded-md border px-2 font-mono text-[11px] transition-colors ${
                      cliTarget === dir
                        ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                        : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400'
                    }`}
                  >
                    {dir}
                  </button>
                ))}
              </div>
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
                <button
                  type="button"
                  onClick={() => handleCopySkillLink(inspectedSkill)}
                  className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900"
                  title="Copy direct share link"
                >
                  {copiedId === `${inspectedSkill.id}-link` ? (
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  ) : (
                    <Link2 className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span>{copiedId === `${inspectedSkill.id}-link` ? 'Copied' : 'Link'}</span>
                </button>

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
                  <span>Download</span>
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
                    {copiedId === inspectedSkill.id
                      ? 'Copied'
                      : 'Copy SKILL.md'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --------------------------------------------------------------------
          Connect Zero-Auth Read-Only MCP Modal (/api/mcp)
         -------------------------------------------------------------------- */}
      {isMcpOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setIsMcpOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Connect DeveloprKit MCP Server"
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-zinc-200 px-5 py-4 dark:border-zinc-800">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300">
                  <Plug className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    Connect DeveloprKit MCP
                  </h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Zero-auth read-only HTTP MCP server for AI coding editors.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsMcpOpen(false)}
                aria-label="Close Connect MCP modal"
                className="rounded-lg border border-zinc-200 p-1.5 text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 p-5">
              {/* Live Endpoint Box */}
              <div className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-zinc-50/80 px-3 py-2.5 dark:border-zinc-800 dark:bg-zinc-900/50">
                <div className="min-w-0">
                  <div className="text-[10px] font-medium uppercase tracking-wider text-zinc-400">
                    Streamable HTTP Endpoint
                  </div>
                  <div className="truncate font-mono text-xs text-zinc-800 dark:text-zinc-200">
                    {MCP_ENDPOINT_URL}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      'mcp-url',
                      MCP_ENDPOINT_URL,
                      'Copied DeveloprKit MCP endpoint URL.'
                    )
                  }
                  className="inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                >
                  {copiedId === 'mcp-url' ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copiedId === 'mcp-url' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* Client Switcher Pills */}
              <div>
                <div className="mb-2 flex items-center gap-1.5">
                  {MCP_SNIPPETS.map((client) => (
                    <button
                      key={client.id}
                      type="button"
                      onClick={() => setActiveMcpClient(client.id)}
                      className={`h-8 rounded-lg border px-3 text-xs font-medium transition-colors ${
                        activeMcpClient === client.id
                          ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                          : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400'
                      }`}
                    >
                      {client.label}
                    </button>
                  ))}
                </div>

                <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900">
                  <div className="flex items-center justify-between border-b border-zinc-200 px-3 py-2 dark:border-zinc-800">
                    <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                      {activeSnippet.filename}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        copyText(
                          `mcp-${activeSnippet.id}`,
                          activeSnippet.code,
                          `Copied ${activeSnippet.label} MCP snippet.`
                        )
                      }
                      className="inline-flex h-7 items-center gap-1 rounded-md border border-zinc-200 bg-white px-2 text-[11px] font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300"
                    >
                      {copiedId === `mcp-${activeSnippet.id}` ? (
                        <Check className="h-3 w-3 text-emerald-500" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                      <span>
                        {copiedId === `mcp-${activeSnippet.id}`
                          ? 'Copied'
                          : 'Copy'}
                      </span>
                    </button>
                  </div>
                  <pre className="overflow-x-auto p-3 font-mono text-[11px] leading-relaxed text-zinc-800 dark:text-zinc-200">
                    <code>{activeSnippet.code}</code>
                  </pre>
                </div>
              </div>

              {/* Exposed Read-Only Tools */}
              <div className="rounded-xl border border-zinc-200/80 bg-zinc-50/50 p-3 dark:border-zinc-800 dark:bg-zinc-900/30">
                <div className="text-[11px] font-medium text-zinc-600 dark:text-zinc-400">
                  Exposed read-only MCP tools:
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {[
                    'search_developrkit',
                    'list_skills',
                    'get_install_command',
                  ].map((toolName) => (
                    <span
                      key={toolName}
                      className="rounded-md border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                    >
                      {toolName}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --------------------------------------------------------------------
          Verified Skill Hubs Modal (keeps main Skills view uncluttered)
         -------------------------------------------------------------------- */}
      {isHubsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setIsHubsOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Verified Open-Source Skill Hubs"
        >
          <div
            className="flex max-h-[82vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4 dark:border-zinc-800">
              <div>
                <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  Verified Open-Source Skill Hubs
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Community directories &amp; MIT pattern libraries.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsHubsOpen(false)}
                aria-label="Close skill hubs modal"
                className="rounded-lg border border-zinc-200 p-1.5 text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="divide-y divide-zinc-100 overflow-y-auto px-5 py-2 dark:divide-zinc-900">
              {EXTERNAL_SKILL_DIRS.map((hub) => (
                <a
                  key={hub.id}
                  href={hub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 py-3 text-left transition-colors hover:opacity-80"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                      {hub.name}
                    </div>
                    <div className="truncate text-[11px] text-zinc-500 dark:text-zinc-400">
                      {hub.description}
                    </div>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                </a>
              ))}
            </div>

            <div className="flex items-center justify-end border-t border-zinc-200 bg-zinc-50/70 px-5 py-3 dark:border-zinc-800 dark:bg-zinc-900/40">
              <a
                href="https://github.com/frenzyfox13/developrkit/issues/new?template=submit-resource.md"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
              >
                <span>Submit a Skill</span>
                <ExternalLink className="h-3 w-3 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
