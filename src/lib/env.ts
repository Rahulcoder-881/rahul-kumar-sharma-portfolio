export function isDatabaseConfigured(): boolean {
  const url = process.env.DATABASE_URL?.trim();
  return Boolean(
    url &&
      !url.includes("YOUR_") &&
      !url.includes("placeholder:placeholder@localhost") &&
      (url.startsWith("postgres://") || url.startsWith("postgresql://"))
  );
}

export function isResendConfigured(): boolean {
  const key = process.env.RESEND_API_KEY?.trim();
  return Boolean(key && key.startsWith("re_") && !key.includes("YOUR_"));
}

export function isSessionSecretConfigured(): boolean {
  const secret = process.env.SESSION_SECRET?.trim();
  return Boolean(secret && secret.length >= 32 && !secret.includes("REPLACE_WITH"));
}

export function isUpstashConfigured(): boolean {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  return Boolean(
    url &&
      token &&
      url.startsWith("https://") &&
      !url.includes("YOUR_") &&
      !token.includes("YOUR_")
  );
}

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw && (raw.startsWith("https://") || raw.startsWith("http://"))) {
    return raw.replace(/\/+$/, "");
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:3000";
}

export function getContactRecipient(): string | null {
  const recipient = process.env.CONTACT_TO_EMAIL?.trim();
  if (!recipient || !recipient.includes("@") || recipient.includes("example.com")) {
    return null;
  }
  return recipient;
}

export function getContactSender(): string {
  return process.env.CONTACT_FROM_EMAIL?.trim() || "Portfolio Contact <onboarding@resend.dev>";
}

export function getCredlyUsername(): string | null {
  const raw = process.env.CREDLY_USERNAME?.trim();
  if (!raw || raw.includes("YOUR_")) return null;
  return raw;
}

export function getGoogleSkillsUrl(): string | null {
  const raw = process.env.GOOGLE_SKILLS_URL?.trim();
  if (!raw || raw.includes("YOUR_")) return null;
  try {
    const parsed = new URL(raw);
    const host = parsed.hostname.toLowerCase();
    const allowed =
      host === "www.cloudskillsboost.google" ||
      host === "cloudskillsboost.google" ||
      host === "www.skills.google" ||
      host === "skills.google" ||
      host === "developers.google.com" ||
      host === "g.dev";
    if (parsed.protocol !== "https:" || !allowed) return null;
    return raw;
  } catch {
    return null;
  }
}
