// lib/utils/project-links.ts

/**
 * The KMJ site moved from kmj-beige.vercel.app to its current domain, but
 * the CMS row still carries the old live URL. Normalize it in code at every
 * data boundary so cards, case studies and the API never render the old
 * link, even before the CMS value is corrected.
 */
export const KMJ_LIVE_URL = "https://kmjcateringinstitute.vercel.app/";

const KMJ_OLD_HOST = "kmj-beige.vercel.app";

/**
 * Cleans a project live URL and rewrites the old KMJ deployment host to
 * the current KMJ site. Returns undefined for missing or "#" placeholders.
 */
export function normalizeProjectLiveUrl(url: unknown): string | undefined {
  if (typeof url !== "string") return undefined;
  const trimmed = url.trim();
  if (trimmed === "" || trimmed === "#") return undefined;

  try {
    if (new URL(trimmed).hostname.toLowerCase() === KMJ_OLD_HOST) {
      return KMJ_LIVE_URL;
    }
  } catch {
    // Protocol-less CMS values, for example "kmj-beige.vercel.app/menu".
    const host = trimmed.toLowerCase().split(/[/?#]/)[0];
    if (host === KMJ_OLD_HOST) return KMJ_LIVE_URL;
  }

  return trimmed;
}

/**
 * Returns a copy of a project-like record with links.live normalized.
 * Records without a links object are returned unchanged.
 */
export function normalizeProjectLinks<T>(project: T): T {
  if (!project || typeof project !== "object") return project;

  const record = project as Record<string, unknown>;
  const links = record.links;
  if (!links || typeof links !== "object") return project;

  const live = normalizeProjectLiveUrl(
    (links as Record<string, unknown>).live,
  );
  if (live === (links as Record<string, unknown>).live) return project;

  return {
    ...record,
    links: { ...(links as Record<string, unknown>), live },
  } as T;
}
