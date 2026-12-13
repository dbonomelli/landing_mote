const INSTAGRAM_HOSTS = new Set(["instagram.com", "www.instagram.com"]);

export function buildInstagramContact(
  input: string,
): { url: string; handle: string } | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  let username: string;
  if (/^https?:\/\//i.test(trimmed)) {
    let parsed: URL;
    try {
      parsed = new URL(trimmed);
    } catch {
      return null;
    }
    if (!INSTAGRAM_HOSTS.has(parsed.hostname.toLowerCase())) return null;
    const segments = parsed.pathname.split("/").filter(Boolean);
    if (segments.length !== 1) return null;
    username = segments[0];
  } else {
    username = trimmed.replace(/^@/, "");
  }

  if (
    !/^[a-zA-Z0-9._]{1,30}$/.test(username) ||
    username.startsWith(".") ||
    username.endsWith(".") ||
    username.includes("..")
  ) {
    return null;
  }

  const normalized = username.toLowerCase();
  return {
    url: `https://www.instagram.com/${normalized}/`,
    handle: `@${normalized}`,
  };
}

export function buildMapUrls(query: string) {
  const encodedQuery = encodeURIComponent(query);
  return {
    embed: `https://maps.google.com/maps?q=${encodedQuery}&z=16&output=embed`,
    directions: `https://www.google.com/maps/dir/?api=1&destination=${encodedQuery}`,
  };
}
