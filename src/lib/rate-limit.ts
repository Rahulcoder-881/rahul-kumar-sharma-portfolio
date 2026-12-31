import { createHash } from "crypto";
import { isUpstashConfigured } from "@/lib/env";
import { logger } from "@/lib/logger";

export interface RateLimitResult {
  allowed: boolean;
  retryAfterSeconds: number;
  remaining: number;
  backend: "upstash-redis" | "memory-fallback";
}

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

/**
 * Synchronous in-memory sliding-window limiter.
 * Used as a fallback when Upstash Redis is not configured, and for unit tests.
 */
export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): RateLimitResult {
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
    return {
      allowed: false,
      retryAfterSeconds,
      remaining: 0,
      backend: "memory-fallback",
    };
  }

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
    backend: "memory-fallback",
  };
}

/**
 * Distributed persistent rate limiter backed by Upstash Redis REST pipeline.
 * Falls back safely to the bounded in-memory sliding-window limiter if Upstash
 * environment variables are not configured or temporarily unreachable.
 */
export async function checkDistributedRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): Promise<RateLimitResult> {
  if (!isUpstashConfigured()) {
    return checkRateLimit(key, maxRequests, windowMs);
  }

  const baseUrl = process.env.UPSTASH_REDIS_REST_URL!.trim().replace(/\/+$/, "");
  const token = process.env.UPSTASH_REDIS_REST_TOKEN!.trim();
  const safeKey = `rl:${key.slice(0, 128)}`;
  const windowSeconds = Math.max(1, Math.ceil(windowMs / 1000));

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2500);

    try {
      // Atomic fixed-window counter with NX expiry fallback via Upstash REST pipeline
      const response = await fetch(`${baseUrl}/pipeline`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([
          ["INCR", safeKey],
          ["EXPIRE", safeKey, String(windowSeconds), "NX"],
          ["TTL", safeKey],
        ]),
        signal: controller.signal,
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error(`Upstash responded with HTTP ${response.status}`);
      }

      const results = (await response.json()) as Array<{
        result?: number;
        error?: string;
      }>;

      const count = Number(results?.[0]?.result ?? 0);
      const ttl = Number(results?.[2]?.result ?? windowSeconds);

      if (!Number.isFinite(count) || count <= 0) {
        throw new Error("Unexpected Upstash counter response");
      }

      if (count > maxRequests) {
        return {
          allowed: false,
          retryAfterSeconds: Math.max(1, ttl > 0 ? ttl : windowSeconds),
          remaining: 0,
          backend: "upstash-redis",
        };
      }

      return {
        allowed: true,
        retryAfterSeconds: 0,
        remaining: Math.max(0, maxRequests - count),
        backend: "upstash-redis",
      };
    } finally {
      clearTimeout(timeout);
    }
  } catch (error) {
    logger.warn("rate-limit", "Upstash unavailable; falling back to local memory", {
      error,
    });
    return checkRateLimit(key, maxRequests, windowMs);
  }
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
