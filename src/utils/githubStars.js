// ============================================================================
// Cached GitHub Star Count Helper — DeveloprKit
// Fetches live stargazers_count from GitHub's public API with:
//   - 24-hour localStorage cache to stay polite & fast
//   - In-flight request deduplication (no duplicate calls per repo)
//   - Silent fallback (returns null if rate-limited or offline — never fake)
// ============================================================================

const CACHE_KEY = 'developrkit_gh_stars_v1';
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;

const inflightRequests = new Map();
let memoryCache = null;

function readCache() {
  if (memoryCache) return memoryCache;
  try {
    const parsed = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}');
    memoryCache = parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    memoryCache = {};
  }
  return memoryCache;
}

function writeCache(cache) {
  memoryCache = cache;
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch {
    // Ignore storage quota errors in private browsing modes
  }
}

/** Extracts "owner/repo" from a canonical GitHub URL, or null if invalid. */
export function parseGitHubRepo(githubUrl) {
  if (!githubUrl) return null;
  try {
    const parsed = new URL(githubUrl);
    if (!parsed.hostname.includes('github.com')) return null;
    const parts = parsed.pathname.split('/').filter(Boolean);
    if (parts.length < 2) return null;
    const owner = parts[0];
    const repo = parts[1].replace(/\.git$/i, '');
    return `${owner}/${repo}`;
  } catch {
    return null;
  }
}

/** Returns cached star count if fresh (<24h), otherwise null. */
export function getCachedStarCount(githubUrl) {
  const fullRepo = parseGitHubRepo(githubUrl);
  if (!fullRepo) return null;
  const entry = readCache()[fullRepo];
  if (!entry || typeof entry.stars !== 'number') return null;
  if (Date.now() - (entry.ts || 0) > CACHE_TTL_MS) return null;
  return entry.stars;
}

/** Formats star counts concisely: 42310 -> "42.3k", 950 -> "950". */
export function formatStarCount(count) {
  if (typeof count !== 'number' || Number.isNaN(count) || count < 0) return '';
  if (count >= 1000) {
    const k = count / 1000;
    return k >= 100 ? `${Math.round(k)}k` : `${k.toFixed(1).replace(/\.0$/, '')}k`;
  }
  return String(count);
}

/** Fetches star count once per repo with 24h cache & silent fallback. */
export async function fetchGitHubStars(githubUrl) {
  const fullRepo = parseGitHubRepo(githubUrl);
  if (!fullRepo) return null;

  const cached = getCachedStarCount(githubUrl);
  if (cached !== null) return cached;

  if (inflightRequests.has(fullRepo)) {
    return inflightRequests.get(fullRepo);
  }

  const promise = fetch(`https://api.github.com/repos/${fullRepo}`, {
    headers: { Accept: 'application/vnd.github+json' },
  })
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (typeof data?.stargazers_count === 'number') {
        const cache = { ...readCache() };
        cache[fullRepo] = { stars: data.stargazers_count, ts: Date.now() };
        writeCache(cache);
        return data.stargazers_count;
      }
      return null;
    })
    .catch(() => null)
    .finally(() => {
      inflightRequests.delete(fullRepo);
    });

  inflightRequests.set(fullRepo, promise);
  return promise;
}

