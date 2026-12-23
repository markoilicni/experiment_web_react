/**
 * True when a resource URL is an absolute `http` or `https` link.
 * Other schemes, including `javascript:`, are rejected so the list cannot
 * navigate to script URLs.
 * @param url - Candidate URL from `content.resources`.
 * @returns Whether the resources list may render this href.
 */
export function isSafeResourceUrl(url: string): boolean {
  try {
    // Parsed absolute URL; relative values throw and are rejected.
    const parsed = new URL(url)
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch {
    return false
  }
}
