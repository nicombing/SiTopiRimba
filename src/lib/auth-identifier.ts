export const INTERNAL_LOGIN_DOMAIN = "sitopirimba.local";

/**
 * Accepts either a plain username (e.g. "client1") or a full email address.
 * Plain usernames map to "<username>@sitopirimba.local" so Supabase Auth and
 * RLS policies work uniformly without separate auth tables.
 */
export function resolveLoginEmail(input: string): string | null {
  const cleaned = input.trim().toLowerCase();
  if (!cleaned) return null;

  if (cleaned.includes("@")) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned) ? cleaned : null;
  }

  return /^[a-z0-9][a-z0-9._-]{1,30}[a-z0-9]$/.test(cleaned)
    ? `${cleaned}@${INTERNAL_LOGIN_DOMAIN}`
    : null;
}

/** Shows the short username for internal test accounts, or the full email. */
export function formatUserIdentity(email: string | null | undefined): string {
  if (!email) return "";
  const suffix = `@${INTERNAL_LOGIN_DOMAIN}`;
  return email.toLowerCase().endsWith(suffix)
    ? email.slice(0, -suffix.length)
    : email;
}
