import { createHash } from "crypto";

interface RateBucket {
  timestamps: number[];
  windowMs: number;
}

const buckets = new Map<string, RateBucket>();

const MAX_BUCKETS = 2000;
const SWEEP_INTERVAL_MS = 60 * 1000;
let lastSweepAt = Date.now();

function cleanupExpired(now: number, force = false) {
  if (!force && buckets.size < MAX_BUCKETS && now - lastSweepAt < SWEEP_INTERVAL_MS) {
    return;
  }
  lastSweepAt = now;
  for (const [key, bucket] of buckets.entries()) {
    const fresh = bucket.timestamps.filter((t) => now - t < bucket.windowMs);
    if (fresh.length === 0) {
      buckets.delete(key);
    } else {
      bucket.timestamps = fresh;
    }
  }
}

export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): { allowed: boolean; retryAfterSeconds: number; remaining: number } {
  const now = Date.now();
  cleanupExpired(now);

  const safeKey = key.slice(0, 128);
  const bucket = buckets.get(safeKey) ?? { timestamps: [], windowMs };
  bucket.windowMs = windowMs;
  bucket.timestamps = bucket.timestamps.filter((t) => now - t < windowMs);

  if (bucket.timestamps.length >= maxRequests) {
    const oldest = bucket.timestamps[0];
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    buckets.set(safeKey, bucket);
    return { allowed: false, retryAfterSeconds, remaining: 0 };
  }

  // Guard against unbounded map growth under distributed spray attacks
  if (!buckets.has(safeKey) && buckets.size >= MAX_BUCKETS) {
    cleanupExpired(now, true);
    if (buckets.size >= MAX_BUCKETS) {
      const oldestKey = buckets.keys().next().value;
      if (oldestKey) buckets.delete(oldestKey);
    }
  }

  bucket.timestamps.push(now);
  buckets.set(safeKey, bucket);

  return {
    allowed: true,
    retryAfterSeconds: 0,
    remaining: Math.max(0, maxRequests - bucket.timestamps.length),
  };
}

export function resetRateLimitBuckets(): void {
  buckets.clear();
}

export function hashIdentifier(raw: string): string {
  return createHash("sha256")
    .update(`${raw.slice(0, 128)}:${process.env.SESSION_SECRET ?? "portfolio-ip-salt"}`)
    .digest("hex")
    .slice(0, 24);
}

export function extractClientIp(headers: Headers): string {
  const trusted =
    headers.get("x-vercel-forwarded-for") ||
    headers.get("cf-connecting-ip") ||
    headers.get("x-real-ip");
  if (trusted) {
    return trusted.split(",")[0]?.trim().slice(0, 64) || "unknown";
  }
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim().slice(0, 64) || "unknown";
  }
  return "unknown";
}
