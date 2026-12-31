type LogLevel = "info" | "warn" | "error";

const REDACTED_KEYS = new Set([
  "password",
  "passwordhash",
  "token",
  "secret",
  "authorization",
  "cookie",
  "set-cookie",
  "database_url",
  "direct_url",
  "resend_api_key",
  "session_secret",
  "upstash_redis_rest_token",
  "email",
]);

function sanitizeMeta(value: unknown, depth = 0): unknown {
  if (depth > 3) return "[truncated]";
  if (value === null || value === undefined) return value;
  if (typeof value === "string") {
    return value.length > 280 ? `${value.slice(0, 280)}…` : value;
  }
  if (typeof value === "number" || typeof value === "boolean") {
    return value;
  }
  if (value instanceof Error) {
    return {
      name: value.name,
      message: value.message.slice(0, 280),
      code:
        "code" in value && typeof (value as { code?: unknown }).code === "string"
          ? (value as { code: string }).code
          : undefined,
    };
  }
  if (Array.isArray(value)) {
    return value.slice(0, 10).map((item) => sanitizeMeta(item, depth + 1));
  }
  if (typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
      if (REDACTED_KEYS.has(key.toLowerCase())) {
        out[key] = "[REDACTED]";
      } else {
        out[key] = sanitizeMeta(val, depth + 1);
      }
    }
    return out;
  }
  return String(value);
}

function writeLog(
  level: LogLevel,
  scope: string,
  message: string,
  meta?: Record<string, unknown>
) {
  const entry = {
    ts: new Date().toISOString(),
    level,
    scope,
    message,
    ...(meta ? { meta: sanitizeMeta(meta) } : {}),
  };

  const line = JSON.stringify(entry);
  if (level === "error") console.error(line);
  else if (level === "warn") console.warn(line);
  else console.log(line);
}

export const logger = {
  info: (scope: string, message: string, meta?: Record<string, unknown>) =>
    writeLog("info", scope, message, meta),
  warn: (scope: string, message: string, meta?: Record<string, unknown>) =>
    writeLog("warn", scope, message, meta),
  error: (scope: string, message: string, meta?: Record<string, unknown>) =>
    writeLog("error", scope, message, meta),
};
