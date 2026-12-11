import "server-only";

/**
 * Rate limiter adapter. The default is an in-memory sliding window, which is
 * enough for one server instance and for development. On Vercel, each
 * serverless instance has its own memory, so for stricter limits swap in a
 * shared store (Vercel KV / Upstash Redis) by implementing RateLimiter.
 */
export interface RateLimiter {
  check(key: string): Promise<{ ok: boolean; retryAfterSeconds: number }>;
}

export function createMemoryRateLimiter(limit: number, windowMs: number): RateLimiter {
  const hits = new Map<string, number[]>();
  return {
    async check(key) {
      const now = Date.now();
      const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
      if (recent.length >= limit) {
        hits.set(key, recent);
        const oldest = recent[0] ?? now;
        return { ok: false, retryAfterSeconds: Math.ceil((windowMs - (now - oldest)) / 1000) };
      }
      recent.push(now);
      hits.set(key, recent);
      // Keep memory bounded.
      if (hits.size > 5000) {
        for (const [k, v] of hits) if (v.every((t) => now - t >= windowMs)) hits.delete(k);
      }
      return { ok: true, retryAfterSeconds: 0 };
    },
  };
}

/** 5 form submissions per minute per client, across all forms. */
export const formRateLimiter: RateLimiter = createMemoryRateLimiter(5, 60_000);
