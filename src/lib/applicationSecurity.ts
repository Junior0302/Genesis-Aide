const memoryRateLimitStore = new Map<string, { count: number; resetAt: number }>();

const MAX_REQUEST_BYTES = 24_000;
const MIN_FILL_TIME_MS = 4_000;

function cleanupRateLimitStore(now: number) {
  for (const [key, value] of memoryRateLimitStore.entries()) {
    if (value.resetAt <= now) {
      memoryRateLimitStore.delete(key);
    }
  }
}

export function assertAllowedOrigin(origin: string | null, requestOrigin: string) {
  if (!origin) return true;

  try {
    const originUrl = new URL(origin);
    const requestUrl = new URL(requestOrigin);
    return originUrl.origin === requestUrl.origin;
  } catch {
    return false;
  }
}

export function isPayloadTooLarge(contentLengthHeader: string | null) {
  if (!contentLengthHeader) return false;
  const contentLength = Number(contentLengthHeader);
  return Number.isFinite(contentLength) && contentLength > MAX_REQUEST_BYTES;
}

export function isLikelyBot(honeypot: string | undefined, startedAt: number | undefined) {
  const now = Date.now();
  if (honeypot && honeypot.trim().length > 0) return true;
  if (!startedAt || !Number.isFinite(startedAt)) return true;
  return now - startedAt < MIN_FILL_TIME_MS;
}

export function getClientIp(forwardedFor: string | null) {
  if (!forwardedFor) return null;
  const [first] = forwardedFor.split(",");
  return first?.trim() || null;
}

export function consumeRateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  cleanupRateLimitStore(now);

  const current = memoryRateLimitStore.get(key);
  if (!current || current.resetAt <= now) {
    memoryRateLimitStore.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1 };
  }

  if (current.count >= limit) {
    return { allowed: false, remaining: 0 };
  }

  current.count += 1;
  memoryRateLimitStore.set(key, current);
  return { allowed: true, remaining: limit - current.count };
}
