// ============================================================================
// Stateless X-Link Drop Payload Helpers — DeveloprKit
// Encodes and decodes phone-created Drop Gate links (?d=<base64url>) cleanly
// in the browser with zero backend or GitHub commit required.
// ============================================================================

function hashString36(input) {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

// Reject unsafe schemes (javascript:, data:, vbscript:) while allowing http(s) and root-relative paths
export function isSafeDropTargetUrl(rawUrl) {
  const value = String(rawUrl || '').trim();
  if (!value) return false;
  if (value.startsWith('/')) {
    return !value.startsWith('//');
  }
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function encodeDropPayload({
  title,
  description = '',
  targetUrl,
  expectedPostIdOrUrl = '',
  creatorHandle = 'mujebolnedo',
}) {
  const cleanHandle = String(creatorHandle || 'mujebolnedo')
    .trim()
    .replace(/^@+/, '');

  const compact = {
    t: String(title || '').trim().slice(0, 120),
    d: String(description || '').trim().slice(0, 240),
    u: String(targetUrl || '').trim(),
    e: String(expectedPostIdOrUrl || '').trim().slice(0, 160),
    c: cleanHandle || 'mujebolnedo',
  };

  const json = JSON.stringify(compact);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });

  return btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

export function decodeDropPayload(encoded) {
  if (!encoded || typeof encoded !== 'string') return null;

  try {
    const normalized = encoded.replace(/-/g, '+').replace(/_/g, '/');
    const padded = normalized.padEnd(
      normalized.length + ((4 - (normalized.length % 4)) % 4),
      '='
    );
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const parsed = JSON.parse(new TextDecoder().decode(bytes));

    if (!parsed || typeof parsed !== 'object') return null;
    if (!parsed.t || !isSafeDropTargetUrl(parsed.u)) return null;

    return {
      slug: `link-${hashString36(encoded)}`,
      title: String(parsed.t).trim(),
      description: String(parsed.d || '').trim(),
      targetUrl: String(parsed.u).trim(),
      expectedPostIdOrUrl: String(parsed.e || '').trim(),
      creatorHandle:
        String(parsed.c || 'mujebolnedo')
          .trim()
          .replace(/^@+/, '') || 'mujebolnedo',
      isDynamic: true,
    };
  } catch {
    return null;
  }
}

