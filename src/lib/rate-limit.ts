interface RateBucket {
  timestamps: number[];
}

const globalForRate = globalThis as unknown as { __bgcRateBuckets?: Map<string, RateBucket> };

function getStore(): Map<string, RateBucket> {
  if (!globalForRate.__bgcRateBuckets) {
    globalForRate.__bgcRateBuckets = new Map();
  }
  return globalForRate.__bgcRateBuckets;
}

export interface RateLimitResult {
  ok: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

/** Simple in-memory rate limiting (sliding window) — sufficient for a self-hosted instance. */
export function checkRateLimit(key: string, limit: number, windowMs: number): RateLimitResult {
  const store = getStore();
  const now = Date.now();
  const bucket = store.get(key) ?? { timestamps: [] };
  bucket.timestamps = bucket.timestamps.filter((time) => now - time < windowMs);
  if (bucket.timestamps.length >= limit) {
    const oldest = bucket.timestamps[0] ?? now;
    const retryAfterMs = Math.max(0, windowMs - (now - oldest));
    store.set(key, bucket);
    return { ok: false, remaining: 0, retryAfterSeconds: Math.ceil(retryAfterMs / 1000) };
  }
  bucket.timestamps.push(now);
  store.set(key, bucket);

  // We occasionally clean up expired buckets so the store does not grow unbounded.
  if (store.size > 2000) {
    for (const [bucketKey, value] of store) {
      if (value.timestamps.length === 0 || now - (value.timestamps.at(-1) ?? 0) > windowMs) {
        store.delete(bucketKey);
      }
    }
  }
  return { ok: true, remaining: limit - bucket.timestamps.length, retryAfterSeconds: 0 };
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0]?.trim() || 'unknown';
  return request.headers.get('x-real-ip')?.trim() || 'local';
}

export function resetRateLimits(): void {
  getStore().clear();
}
