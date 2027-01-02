/** Saved favorite property ids, persisted in localStorage. */

const FAVORITES_KEY = "favorites"

/**
 * The stored favorite ids, or an empty list when nothing usable is
 * stored. A corrupt or non-array value (older build, manual edit)
 * must not break the pages that read it, so anything that is not an
 * array of numbers is treated as "no favorites".
 */
export function readFavoriteIds(): number[] {
  try {
    const saved = localStorage.getItem(FAVORITES_KEY)
    if (!saved) return []
    const parsed: unknown = JSON.parse(saved)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((id): id is number => typeof id === "number")
  } catch {
    return []
  }
}

export function writeFavoriteIds(ids: number[]): void {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids))
}
