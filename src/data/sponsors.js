// ============================================================================
// Sponsor Placements & Support Links — DeveloprKit
// Edit any details below to activate live sponsors or update support URLs:
//   - SUPPORT_LINKS: Direct Buy Me a Coffee & GitHub star URLs
//   - SPONSOR_CONTACT: X handle, contact email & starting monthly rate
//   - HEADLINE_SPONSOR: Top "Powered by" spotlight slot
//   - SPONSOR_SLOTS: 4 homepage Bento strip mini-tiles
//   - IN_GRID_SPONSOR: Native AD card inside Icons & Directory grids
// ============================================================================

export const SUPPORT_LINKS = {
  coffeeUrl: 'https://buymeacoffee.com/keval13',
  githubUrl: 'https://github.com/frenzyfox13/developrkit',
};

export const SPONSOR_CONTACT = {
  xHandle: 'frenzyfox13',
  xUrl: 'https://x.com/frenzyfox13',
  email: 'hello@developrkit.dev',
  startingPrice: '$29/mo',
};

export const HEADLINE_SPONSOR = {
  active: false,
  name: 'Your Brand Here',
  tagline: 'Headline "Powered by" slot — featured at the top of DeveloprKit',
  url: '#sponsor',
  badge: 'Headline Slot',
};

export const SPONSOR_SLOTS = [
  {
    id: 'bento-1',
    available: true,
    name: 'Open Sponsor Slot',
    tagline: 'Open Sponsor Slot — Reach devs & UI builders',
    shortCode: '01',
    url: '#sponsor',
  },
  {
    id: 'bento-2',
    available: true,
    name: 'Open Sponsor Slot',
    tagline: 'Feature your UI kit, API, or SaaS below the hero',
    shortCode: '02',
    url: '#sponsor',
  },
  {
    id: 'bento-3',
    available: true,
    name: 'Open Sponsor Slot',
    tagline: 'Direct privacy-first link with zero tracking scripts',
    shortCode: '03',
    url: '#sponsor',
  },
  {
    id: 'bento-4',
    available: true,
    name: 'Open Sponsor Slot',
    tagline: 'Support 100% free browser tools for builders',
    shortCode: '04',
    url: '#sponsor',
  },
];

export const IN_GRID_SPONSOR = {
  available: true,
  badge: 'AD',
  title: 'Your Product Here',
  description: 'Native card inside Icons & Directory grids — From $29/mo',
  url: '#sponsor',
};

export const SPONSOR_PLACEMENTS = [
  {
    id: 'headline',
    name: 'Headline Slot',
    description:
      'Top "Powered by" spotlight banner positioned directly above the homepage sponsor strip.',
  },
  {
    id: 'bento',
    name: 'Bento Tile',
    description:
      'Clean homepage mini-tile visible across every session with direct link and zero trackers.',
  },
  {
    id: 'in-grid',
    name: 'In-Grid Native AD',
    description:
      'Blended native card embedded inside the SVG Icons and Curated Directory grids — From $29/mo.',
  },
];

