import { logger } from "@/lib/logger";
import type { CertificationDTO } from "@/types/portfolio";

interface CredlyBadgeTemplate {
  name?: string;
  vanity_slug?: string;
  issuer?: {
    entities?: Array<{
      entity?: {
        name?: string;
      };
    }>;
  };
}

interface CredlyBadgeItem {
  id?: string;
  image_url?: string;
  issued_at_date?: string;
  issued_at?: string;
  badge_template?: CredlyBadgeTemplate;
  issuer?: {
    entities?: Array<{
      entity?: {
        name?: string;
      };
    }>;
  };
}

interface CredlyApiResponse {
  data?: CredlyBadgeItem[];
}

const USERNAME_REGEX = /^[a-zA-Z0-9._-]{2,80}$/;

/**
 * Strictly extracts a safe Credly username from a plain handle or official
 * credly.com profile URL. Rejects any other host to prevent SSRF.
 */
export function extractCredlyUsername(input: string | null | undefined): string | null {
  if (!input) return null;
  const trimmed = input.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    try {
      const parsed = new URL(trimmed);
      const host = parsed.hostname.toLowerCase();
      if (host !== "www.credly.com" && host !== "credly.com") {
        return null;
      }
      const match = parsed.pathname.match(/^\/users\/([^/?#]+)/i);
      const handle = match?.[1]?.trim();
      if (!handle || !USERNAME_REGEX.test(handle)) return null;
      return handle;
    } catch {
      return null;
    }
  }

  const cleaned = trimmed.replace(/^@/, "");
  return USERNAME_REGEX.test(cleaned) ? cleaned : null;
}

function formatBadgeDate(rawDate: string | undefined): string {
  if (!rawDate) return "Issued";
  const parsed = new Date(rawDate);
  if (Number.isNaN(parsed.getTime())) return rawDate.slice(0, 10);
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
  }).format(parsed);
}

function isSafeCredlyImageUrl(url: string | undefined): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (
      parsed.protocol === "https:" &&
      (parsed.hostname === "images.credly.com" ||
        parsed.hostname.endsWith(".credly.com"))
    ) {
      return url;
    }
    return null;
  } catch {
    return null;
  }
}

export async function fetchCredlyBadges(
  usernameOrUrl: string
): Promise<{ ok: true; username: string; badges: CertificationDTO[] } | { ok: false; error: string }> {
  const username = extractCredlyUsername(usernameOrUrl);
  if (!username) {
    return {
      ok: false,
      error:
        "Invalid Credly username or URL. Enter your public Credly handle (e.g. rahul-sharma) or https://www.credly.com/users/your-handle.",
    };
  }

  const endpoint = `https://www.credly.com/users/${encodeURIComponent(username)}/badges.json`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 7000);

  try {
    const res = await fetch(endpoint, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "User-Agent": "RahulKumarSharma-Portfolio/1.0",
      },
      signal: controller.signal,
      next: { revalidate: 3600 },
    });

    if (res.status === 404) {
      return {
        ok: false,
        error: `No public Credly profile found for "${username}". Make sure your Credly profile is set to Public.`,
      };
    }

    if (!res.ok) {
      return {
        ok: false,
        error: `Credly responded with HTTP ${res.status}. Please try again shortly.`,
      };
    }

    const payload = (await res.json()) as CredlyApiResponse;
    const rawItems = Array.isArray(payload?.data) ? payload.data : [];

    const badges: CertificationDTO[] = rawItems
      .filter((item) => Boolean(item?.id && item?.badge_template?.name))
      .map((item, idx) => {
        const badgeId = item.id!;
        const issuerName =
          item.badge_template?.issuer?.entities?.[0]?.entity?.name ||
          item.issuer?.entities?.[0]?.entity?.name ||
          "Credly Verified Issuer";

        return {
          id: `credly-${badgeId}`,
          name: item.badge_template!.name!.trim(),
          organization: issuerName.trim(),
          issueDate: formatBadgeDate(item.issued_at_date ?? item.issued_at),
          imageUrl: isSafeCredlyImageUrl(item.image_url),
          verifyUrl: `https://www.credly.com/badges/${encodeURIComponent(badgeId)}/public_url`,
          isTemplate: false,
          sortOrder: idx + 1,
        };
      });

    logger.info("credly", "Fetched public Credly badges", {
      username,
      count: badges.length,
    });

    return { ok: true, username, badges };
  } catch (err) {
    logger.warn("credly", "Failed to fetch Credly badges", { username, error: err });
    return {
      ok: false,
      error: "Unable to reach Credly right now. Please try again later.",
    };
  } finally {
    clearTimeout(timeout);
  }
}
