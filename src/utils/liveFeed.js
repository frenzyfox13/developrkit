// ============================================================================
// Live Radar Feed Utilities — DeveloprKit
// Shared memory-cached /live-feed.json loader and relative time helpers used
// by both LiveRadarTicker.jsx and LiveRadarDrawer.jsx.
// ============================================================================

let cachedFeed = null;
let inflightPromise = null;

export async function loadLiveFeed(forceRefresh = false) {
  if (!forceRefresh && cachedFeed) {
    return cachedFeed;
  }
  if (!forceRefresh && inflightPromise) {
    return inflightPromise;
  }

  inflightPromise = fetch('/live-feed.json', {
    cache: forceRefresh ? 'no-store' : 'default',
  })
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      const normalized = {
        updatedAt: data?.updatedAt || '',
        count:
          data?.count ?? (Array.isArray(data?.items) ? data.items.length : 0),
        items: Array.isArray(data?.items) ? data.items : [],
      };
      cachedFeed = normalized;
      return normalized;
    })
    .finally(() => {
      inflightPromise = null;
    });

  return inflightPromise;
}

export function isFreshItem(isoDate) {
  if (!isoDate) return false;
  const time = new Date(isoDate).getTime();
  if (Number.isNaN(time)) return false;
  const diffHours = (Date.now() - time) / (1000 * 60 * 60);
  return diffHours >= 0 && diffHours <= 36;
}

export function formatRelativeAge(isoDate) {
  if (!isoDate) return '';
  const parsed = new Date(isoDate);
  const time = parsed.getTime();
  if (Number.isNaN(time)) return '';

  const diffSeconds = Math.floor((Date.now() - time) / 1000);
  if (diffSeconds < 0 || diffSeconds >= 60 * 60 * 24 * 14) {
    return parsed.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  }

  const mins = Math.floor(diffSeconds / 60);
  if (mins < 60) {
    return mins <= 1 ? 'Just now' : `${mins} minutes ago`;
  }

  const hours = Math.floor(mins / 60);
  if (hours < 24) {
    return hours === 1 ? '1 hour ago' : `${hours} hours ago`;
  }

  const days = Math.floor(hours / 24);
  return days === 1 ? '1 day ago' : `${days} days ago`;
}

export function formatSyncTimestamp(isoDate) {
  if (!isoDate) return 'Not synced yet';
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

