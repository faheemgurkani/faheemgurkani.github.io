/**
 * Returns the URL only when it is an absolute http(s) link.
 * Guards hrefs built from third-party data (RSS feeds, GitHub repo fields)
 * against `javascript:` / `data:` URLs.
 */
export function safeHttpUrl(raw: string | null | undefined): string | undefined {
  if (!raw) return undefined
  try {
    const url = new URL(raw.trim())
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : undefined
  } catch {
    return undefined
  }
}
