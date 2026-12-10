interface RateLimitBucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, RateLimitBucket>();

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number;
}

/**
 * Basic in-memory sliding-window rate limiter for preview route handlers.
 * TODO: Replace with a distributed store (e.g. Upstash Redis) before production launch.
 */
export function checkRateLimit(
  key: string,
  maxRequests = 10,
  windowMs = 10 * 60 * 1000,
): RateLimitResult {
  const now = Date.now();

  if (buckets.size > 500) {
    buckets.forEach((bucket, bucketKey) => {
      if (bucket.resetAt <= now) {
        buckets.delete(bucketKey);
      }
    });
  }

  const existing = buckets.get(key);
  if (!existing || existing.resetAt <= now) {
    const resetAt = now + windowMs;
    buckets.set(key, { count: 1, resetAt });
    return { allowed: true, remaining: maxRequests - 1, resetAt };
  }

  if (existing.count >= maxRequests) {
    return { allowed: false, remaining: 0, resetAt: existing.resetAt };
  }

  existing.count += 1;
  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - existing.count),
    resetAt: existing.resetAt,
  };
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0]?.trim() || 'unknown';
  }
  return request.headers.get('x-real-ip') || 'unknown';
}
