// ============================================================================
// Mock Data & SVG Avatar Studio — DeveloprKit (Tools Studio · Tool 11)
// 100% browser-local generator preventing broken Unsplash/placeholder URLs:
//   Mode A — Deterministic SVG Avatar Pack (Clay Orb, Soft Mesh, Monogram,
//            Geometric) with live seed, shape, size, palette & batch JSON export
//   Mode B — SaaS Mock Data Generator (Users, Invoices, Metrics, Feed, Products)
//            with optional inline SVG avatarDataUri, JSON & TypeScript export
// Add new avatar palettes or mock schemas directly below.
// ============================================================================

import { useMemo, useState } from 'react';
import {
  Copy,
  Check,
  Code2,
  Shuffle,
  Users,
  Database,
  Sparkles,
} from 'lucide-react';

const AVATAR_PALETTES = [
  { id: 'indigo', name: 'Indigo Sky', a: '#6366F1', b: '#06B6D4', fg: '#FFFFFF' },
  { id: 'emerald', name: 'Emerald Mint', a: '#10B981', b: '#34D399', fg: '#FFFFFF' },
  { id: 'sunset', name: 'Sunset Rose', a: '#F43F5E', b: '#FB923C', fg: '#FFFFFF' },
  { id: 'violet', name: 'Electric Plum', a: '#8B5CF6', b: '#EC4899', fg: '#FFFFFF' },
  { id: 'amber', name: 'Warm Amber', a: '#F59E0B', b: '#FDE047', fg: '#18181B' },
  { id: 'mono', name: 'Obsidian Ink', a: '#18181B', b: '#52525B', fg: '#FFFFFF' },
];

const AVATAR_STYLES = [
  { id: 'clay', label: 'Clay Orb' },
  { id: 'mesh', label: 'Soft Mesh' },
  { id: 'monogram', label: 'Monogram' },
  { id: 'geometric', label: 'Geometric' },
];

const AVATAR_SHAPES = [
  { id: 'circle', label: 'Circle', rx: 50 },
  { id: 'squircle', label: 'Squircle', rx: 28 },
  { id: 'rounded', label: 'Rounded', rx: 14 },
];

const MOCK_DATASETS = [
  { id: 'users', label: 'Users & Team' },
  { id: 'invoices', label: 'Invoices' },
  { id: 'metrics', label: 'SaaS Metrics' },
  { id: 'feed', label: 'Activity Feed' },
  { id: 'products', label: 'Products' },
];

const SAMPLE_PEOPLE = [
  { name: 'Aria Chen', role: 'Design Lead', email: 'aria@acme.dev', plan: 'Pro' },
  { name: 'Marcus Vance', role: 'Staff Engineer', email: 'marcus@acme.dev', plan: 'Team' },
  { name: 'Nadia Patel', role: 'Product Manager', email: 'nadia@acme.dev', plan: 'Pro' },
  { name: 'Lucas Meyer', role: 'Frontend Architect', email: 'lucas@acme.dev', plan: 'Enterprise' },
  { name: 'Sora Takahashi', role: 'Motion Designer', email: 'sora@acme.dev', plan: 'Free' },
  { name: 'Elena Rostova', role: 'Growth Lead', email: 'elena@acme.dev', plan: 'Team' },
  { name: 'Devon Brooks', role: 'Platform Ops', email: 'devon@acme.dev', plan: 'Enterprise' },
  { name: 'Hana Kim', role: 'AI Engineer', email: 'hana@acme.dev', plan: 'Pro' },
];

function hashSeed(input) {
  const str = String(input || 'DeveloprKit');
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function getInitials(name) {
  const parts = String(name || 'DK')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'DK';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function buildAvatarSvg({
  name,
  style,
  shape,
  size,
  palette,
  uidSuffix = '0',
}) {
  const hash = hashSeed(name);
  const rx = AVATAR_SHAPES.find((s) => s.id === shape)?.rx ?? 50;
  const initials = getInitials(name);
  const gradId = `dk-av-${hash}-${uidSuffix}`;
  const highlightId = `dk-hl-${hash}-${uidSuffix}`;
  const cx1 = 22 + (hash % 24);
  const cy1 = 20 + ((hash >> 3) % 24);
  const cx2 = 68 + ((hash >> 5) % 18);
  const cy2 = 70 + ((hash >> 7) % 18);

  let inner = '';

  if (style === 'clay') {
    inner = [
      `<defs>`,
      `  <radialGradient id="${gradId}" cx="32%" cy="28%" r="78%">`,
      `    <stop offset="0%" stop-color="${palette.b}" />`,
      `    <stop offset="65%" stop-color="${palette.a}" />`,
      `    <stop offset="100%" stop-color="#09090B" stop-opacity="0.72" />`,
      `  </radialGradient>`,
      `  <radialGradient id="${highlightId}" cx="30%" cy="24%" r="42%">`,
      `    <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.55" />`,
      `    <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0" />`,
      `  </radialGradient>`,
      `</defs>`,
      `<rect width="100" height="100" rx="${rx}" fill="url(#${gradId})" />`,
      `<circle cx="${cx1}" cy="${cy1}" r="26" fill="url(#${highlightId})" />`,
      `<text x="50" y="57" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="32" font-weight="700" fill="${palette.fg}">${initials}</text>`,
    ].join('\n  ');
  } else if (style === 'mesh') {
    inner = [
      `<defs>`,
      `  <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">`,
      `    <stop offset="0%" stop-color="${palette.a}" />`,
      `    <stop offset="100%" stop-color="${palette.b}" />`,
      `  </linearGradient>`,
      `</defs>`,
      `<rect width="100" height="100" rx="${rx}" fill="url(#${gradId})" />`,
      `<circle cx="${cx1}" cy="${cy1}" r="36" fill="${palette.b}" fill-opacity="0.45" />`,
      `<circle cx="${cx2}" cy="${cy2}" r="32" fill="#FFFFFF" fill-opacity="0.22" />`,
      `<text x="50" y="57" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="30" font-weight="700" fill="${palette.fg}">${initials}</text>`,
    ].join('\n  ');
  } else if (style === 'geometric') {
    const rot = (hash % 4) * 45;
    inner = [
      `<defs>`,
      `  <clipPath id="${gradId}"><rect width="100" height="100" rx="${rx}" /></clipPath>`,
      `</defs>`,
      `<g clip-path="url(#${gradId})">`,
      `  <rect width="100" height="100" fill="${palette.a}" />`,
      `  <g transform="rotate(${rot} 50 50)">`,
      `    <rect x="-10" y="50" width="120" height="60" fill="${palette.b}" fill-opacity="0.85" />`,
      `    <circle cx="${cx1}" cy="${cy1}" r="22" fill="#FFFFFF" fill-opacity="0.28" />`,
      `  </g>`,
      `</g>`,
    ].join('\n  ');
  } else {
    inner = [
      `<rect width="100" height="100" rx="${rx}" fill="${palette.a}" />`,
      `<rect x="4" y="4" width="92" height="92" rx="${Math.max(4, rx - 4)}" fill="none" stroke="${palette.b}" stroke-opacity="0.45" stroke-width="2" />`,
      `<text x="50" y="57" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="34" font-weight="700" letter-spacing="-1" fill="${palette.fg}">${initials}</text>`,
    ].join('\n  ');
  }

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100">`,
    `  ${inner}`,
    `</svg>`,
  ].join('\n');
}

function toDataUri(svg) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function buildMockDataset({ dataset, count, seedOffset, includeAvatars, style, shape, palette }) {
  const items = [];
  for (let i = 0; i < count; i += 1) {
    const idx = (i + seedOffset) % SAMPLE_PEOPLE.length;
    const person = SAMPLE_PEOPLE[idx];
    const avatarSvg = buildAvatarSvg({
      name: person.name,
      style,
      shape,
      size: 64,
      palette: AVATAR_PALETTES[(idx + seedOffset) % AVATAR_PALETTES.length] || palette,
      uidSuffix: `row-${i}`,
    });

    if (dataset === 'users') {
      items.push({
        id: `usr_${101 + i}`,
        name: person.name,
        email: person.email,
        role: person.role,
        plan: person.plan,
        status: i % 4 === 3 ? 'invited' : 'active',
        ...(includeAvatars ? { avatarDataUri: toDataUri(avatarSvg) } : {}),
      });
    } else if (dataset === 'invoices') {
      items.push({
        id: `inv_${2040 + i}`,
        customer: person.name,
        amountUsd: 49 * (i + 1) + (seedOffset % 3) * 20,
        status: i % 3 === 0 ? 'paid' : i % 3 === 1 ? 'pending' : 'paid',
        issuedAt: `2026-12-0${Math.min(9, i + 1)}`,
      });
    } else if (dataset === 'metrics') {
      items.push({
        month: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'][i % 8],
        mrr: 18400 + i * 4250 + seedOffset * 310,
        activeUsers: 1240 + i * 380,
        churnPct: Number((2.4 - i * 0.14).toFixed(2)),
      });
    } else if (dataset === 'feed') {
      const actions = [
        'pinned Linear Dark to Starter Kit',
        'exported tokens.css',
        'installed BrowserFrame via shadcn CLI',
        'generated WCAG AA shade scale',
        'copied SKILL.md rules',
      ];
      items.push({
        id: `evt_${500 + i}`,
        actor: person.name,
        action: actions[(i + seedOffset) % actions.length],
        timeAgo: `${(i + 1) * 4}m ago`,
        ...(includeAvatars ? { avatarDataUri: toDataUri(avatarSvg) } : {}),
      });
    } else {
      const titles = [
        'Starter UI Bundle',
        'Pro Design Tokens',
        'AI Agent Kit',
        'WebGL Hero Pack',
        'Mobile Frame Kit',
        'Analytics Dashboard',
        'Auth Flow Pack',
        'CLI Registry Suite',
      ];
      items.push({
        id: `prod_${300 + i}`,
        name: titles[(i + seedOffset) % titles.length],
        priceUsd: 29 + i * 15,
        category: i % 2 === 0 ? 'UI Kit' : 'Templates',
        inStock: true,
      });
    }
  }
  return items;
}

function buildTsInterface(dataset, rows) {
  const sample = rows[0] || {};
  const typeName =
    dataset === 'users'
      ? 'TeamMember'
      : dataset === 'invoices'
        ? 'InvoiceRecord'
        : dataset === 'metrics'
          ? 'MonthlyMetric'
          : dataset === 'feed'
            ? 'ActivityEvent'
            : 'ProductItem';

  const fields = Object.entries(sample)
    .map(([key, val]) => {
      const tsType = typeof val === 'number' ? 'number' : typeof val === 'boolean' ? 'boolean' : 'string';
      return `  ${key}: ${tsType};`;
    })
    .join('\n');

  const varName = `MOCK_${dataset.toUpperCase()}`;
  return [
    `export interface ${typeName} {`,
    fields,
    `}`,
    '',
    `export const ${varName}: ${typeName}[] = ${JSON.stringify(rows, null, 2)};`,
  ].join('\n');
}

export default function MockDataStudio({ copyText, copiedKey }) {
  const [mode, setMode] = useState('avatars'); // 'avatars' | 'data'

  // Avatar State
  const [seedName, setSeedName] = useState('Aria Chen');
  const [avatarStyle, setAvatarStyle] = useState('clay');
  const [avatarShape, setAvatarShape] = useState('circle');
  const [avatarSize, setAvatarSize] = useState(72);
  const [paletteId, setPaletteId] = useState('indigo');

  // Mock Data State
  const [dataset, setDataset] = useState('users');
  const [rowCount, setRowCount] = useState(5);
  const [seedOffset, setSeedOffset] = useState(0);
  const [includeAvatars, setIncludeAvatars] = useState(true);

  const activePalette =
    AVATAR_PALETTES.find((p) => p.id === paletteId) || AVATAR_PALETTES[0];

  const primarySvg = useMemo(
    () =>
      buildAvatarSvg({
        name: seedName,
        style: avatarStyle,
        shape: avatarShape,
        size: avatarSize,
        palette: activePalette,
        uidSuffix: 'main',
      }),
    [seedName, avatarStyle, avatarShape, avatarSize, activePalette]
  );

  const primaryDataUri = useMemo(() => toDataUri(primarySvg), [primarySvg]);

  const teamStrip = useMemo(
    () =>
      SAMPLE_PEOPLE.slice(0, 6).map((person, idx) => {
        const pal = AVATAR_PALETTES[idx % AVATAR_PALETTES.length];
        const svg = buildAvatarSvg({
          name: person.name,
          style: avatarStyle,
          shape: avatarShape,
          size: 56,
          palette: pal,
          uidSuffix: `team-${idx}`,
        });
        return {
          name: person.name,
          role: person.role,
          svg,
          dataUri: toDataUri(svg),
        };
      }),
    [avatarStyle, avatarShape]
  );

  const mockRows = useMemo(
    () =>
      buildMockDataset({
        dataset,
        count: rowCount,
        seedOffset,
        includeAvatars,
        style: avatarStyle,
        shape: avatarShape,
        palette: activePalette,
      }),
    [dataset, rowCount, seedOffset, includeAvatars, avatarStyle, avatarShape, activePalette]
  );

  const jsonExport = useMemo(() => JSON.stringify(mockRows, null, 2), [mockRows]);
  const tsExport = useMemo(
    () => buildTsInterface(dataset, mockRows),
    [dataset, mockRows]
  );

  return (
    <div className="space-y-4">
      {/* Sub-mode Toggle: SVG Avatar Pack vs SaaS Mock Data */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMode('avatars')}
            className={`inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 text-xs font-medium transition-colors ${
              mode === 'avatars'
                ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                : 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            <Users className="h-3.5 w-3.5 shrink-0" />
            <span>SVG Avatar Pack</span>
          </button>

          <button
            type="button"
            onClick={() => setMode('data')}
            className={`inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 text-xs font-medium transition-colors ${
              mode === 'data'
                ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                : 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            <Database className="h-3.5 w-3.5 shrink-0" />
            <span>SaaS Mock Data (JSON / TS)</span>
          </button>
        </div>

        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          Zero external URLs · Never 404s
        </span>
      </div>

      {/* Mode A: Deterministic SVG Avatar Pack */}
      {mode === 'avatars' && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left Controls */}
          <div className="space-y-4 rounded-xl border border-zinc-200 bg-white p-4 lg:col-span-5 dark:border-zinc-800 dark:bg-zinc-950">
            <div>
              <label className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-400">
                Name or Seed
              </label>
              <div className="mt-1.5 flex items-center gap-2">
                <input
                  type="text"
                  value={seedName}
                  onChange={(e) => setSeedName(e.target.value)}
                  className="h-9 flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs text-zinc-900 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                />
                <button
                  type="button"
                  onClick={() =>
                    setSeedName(
                      SAMPLE_PEOPLE[
                        Math.floor(Math.random() * SAMPLE_PEOPLE.length)
                      ].name
                    )
                  }
                  className="inline-flex h-9 shrink-0 items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
                >
                  <Shuffle className="h-3.5 w-3.5" />
                  <span>Random</span>
                </button>
              </div>
            </div>

            <div>
              <span className="text-[11px] font-medium text-zinc-600 dark:text-zinc-400">
                Avatar Style
              </span>
              <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                {AVATAR_STYLES.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setAvatarStyle(st.id)}
                    className={`h-8 rounded-lg border px-2 text-xs font-medium transition-colors ${
                      avatarStyle === st.id
                        ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                        : 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="text-[11px] font-medium text-zinc-600 dark:text-zinc-400">
                  Shape
                </span>
                <div className="mt-1.5 flex gap-1">
                  {AVATAR_SHAPES.map((sh) => (
                    <button
                      key={sh.id}
                      type="button"
                      onClick={() => setAvatarShape(sh.id)}
                      className={`h-8 flex-1 rounded-md border text-[11px] font-medium transition-colors ${
                        avatarShape === sh.id
                          ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                          : 'border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400'
                      }`}
                    >
                      {sh.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-medium text-zinc-600 dark:text-zinc-400">
                    Size
                  </span>
                  <span className="font-mono font-semibold">{avatarSize}px</span>
                </div>
                <input
                  type="range"
                  min={40}
                  max={96}
                  step={4}
                  value={avatarSize}
                  onChange={(e) => setAvatarSize(Number(e.target.value))}
                  className="mt-2.5 w-full accent-zinc-900 dark:accent-zinc-100"
                />
              </div>
            </div>

            <div>
              <span className="text-[11px] font-medium text-zinc-600 dark:text-zinc-400">
                Color Palette
              </span>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {AVATAR_PALETTES.map((pal) => (
                  <button
                    key={pal.id}
                    type="button"
                    onClick={() => setPaletteId(pal.id)}
                    title={pal.name}
                    className={`h-7 w-7 rounded-full border transition-transform hover:scale-110 ${
                      paletteId === pal.id
                        ? 'ring-2 ring-zinc-900 ring-offset-2 dark:ring-zinc-100 dark:ring-offset-zinc-950'
                        : 'border-black/15 dark:border-white/15'
                    }`}
                    style={{
                      background: `linear-gradient(135deg, ${pal.a}, ${pal.b})`,
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-1.5 border-t border-zinc-100 pt-3 dark:border-zinc-900">
              <button
                type="button"
                onClick={() =>
                  copyText(primarySvg, 'Copied SVG avatar!', 'av-svg')
                }
                className="inline-flex h-8 items-center justify-center gap-1 whitespace-nowrap rounded-lg bg-zinc-900 px-2 text-[11px] font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                {copiedKey === 'av-svg' ? (
                  <Check className="h-3 w-3 shrink-0 text-emerald-400 dark:text-emerald-600" />
                ) : (
                  <Copy className="h-3 w-3 shrink-0" />
                )}
                <span>Copy SVG</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  copyText(
                    `<img src="${primaryDataUri}" alt="${seedName}" width={${avatarSize}} height={${avatarSize}} />`,
                    'Copied <img> JSX with inline Data URI!',
                    'av-jsx'
                  )
                }
                className="inline-flex h-8 items-center justify-center gap-1 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-2 text-[11px] font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
              >
                {copiedKey === 'av-jsx' ? (
                  <Check className="h-3 w-3 shrink-0 text-emerald-500" />
                ) : (
                  <Code2 className="h-3 w-3 shrink-0" />
                )}
                <span>Copy JSX</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  copyText(
                    JSON.stringify(
                      teamStrip.map(({ name, role, dataUri }) => ({
                        name,
                        role,
                        avatarDataUri: dataUri,
                      })),
                      null,
                      2
                    ),
                    'Copied 6-avatar JSON bundle!',
                    'av-pack'
                  )
                }
                className="inline-flex h-8 items-center justify-center gap-1 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-2 text-[11px] font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
              >
                {copiedKey === 'av-pack' ? (
                  <Check className="h-3 w-3 shrink-0 text-emerald-500" />
                ) : (
                  <Sparkles className="h-3 w-3 shrink-0" />
                )}
                <span>6x JSON</span>
              </button>
            </div>
          </div>

          {/* Right Live Preview */}
          <div className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-5 lg:col-span-7 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Live SVG Preview
              </span>
              <span className="font-mono text-[11px] text-zinc-400">
                {avatarSize}×{avatarSize}px · Data URI ready
              </span>
            </div>

            <div className="my-6 flex flex-col items-center justify-center rounded-xl border border-zinc-100 bg-zinc-50/70 p-8 dark:border-zinc-900 dark:bg-zinc-900/40">
              <img
                src={primaryDataUri}
                alt={seedName}
                width={avatarSize}
                height={avatarSize}
                className="drop-shadow-md"
              />
              <div className="mt-3 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                {seedName || 'DeveloprKit'}
              </div>
              <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                Inline SVG · Zero external network calls
              </div>
            </div>

            <div>
              <div className="mb-2 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                6-Person Team Strip Preview
              </div>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                {teamStrip.map((member) => (
                  <div
                    key={member.name}
                    className="flex flex-col items-center rounded-lg border border-zinc-200 bg-zinc-50/60 p-2 text-center dark:border-zinc-800 dark:bg-zinc-900/40"
                  >
                    <img
                      src={member.dataUri}
                      alt={member.name}
                      width={36}
                      height={36}
                    />
                    <span className="mt-1.5 w-full truncate text-[10px] font-medium text-zinc-700 dark:text-zinc-300">
                      {member.name.split(' ')[0]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mode B: SaaS Mock Data Generator */}
      {mode === 'data' && (
        <div className="space-y-4 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {MOCK_DATASETS.map((ds) => (
                <button
                  key={ds.id}
                  type="button"
                  onClick={() => setDataset(ds.id)}
                  className={`inline-flex h-8 shrink-0 items-center whitespace-nowrap rounded-lg border px-2.5 text-xs font-medium transition-colors ${
                    dataset === ds.id
                      ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                      : 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  {ds.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
                {[3, 5, 8].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setRowCount(n)}
                    className={`h-7 rounded-md px-2 font-mono text-[11px] font-medium ${
                      rowCount === n
                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                        : 'text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    {n} rows
                  </button>
                ))}
              </div>

              {(dataset === 'users' || dataset === 'feed') && (
                <label className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-[11px] font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                  <input
                    type="checkbox"
                    checked={includeAvatars}
                    onChange={(e) => setIncludeAvatars(e.target.checked)}
                    className="accent-zinc-900 dark:accent-zinc-100"
                  />
                  <span>SVG Avatars</span>
                </label>
              )}

              <button
                type="button"
                onClick={() => setSeedOffset((prev) => prev + 1)}
                className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
              >
                <Shuffle className="h-3.5 w-3.5" />
                <span>Shuffle</span>
              </button>
            </div>
          </div>

          <pre className="max-h-72 overflow-auto rounded-xl border border-zinc-200 bg-zinc-950 p-4 font-mono text-[11px] leading-relaxed text-zinc-100 dark:border-zinc-800">
            <code>{jsonExport}</code>
          </pre>

          <div className="flex flex-wrap items-center justify-end gap-2">
            <button
              type="button"
              onClick={() =>
                copyText(jsonExport, `Copied ${dataset} JSON!`, 'mock-json')
              }
              className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-lg bg-zinc-900 px-3 text-xs font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              {copiedKey === 'mock-json' ? (
                <Check className="h-3.5 w-3.5 text-emerald-400 dark:text-emerald-600" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>Copy JSON</span>
            </button>

            <button
              type="button"
              onClick={() =>
                copyText(tsExport, `Copied TypeScript interface + mock data!`, 'mock-ts')
              }
              className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
            >
              {copiedKey === 'mock-ts' ? (
                <Check className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <Code2 className="h-3.5 w-3.5" />
              )}
              <span>Copy TypeScript</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

