/**
 * Max action buttons in one overlay row before wrapping (Close is separate).
 */
export const MAX_ACTIONS_PER_OVERLAY_ROW = 5

/**
 * Splits action buttons into balanced row lengths for the phone card overlay.
 * Close is not counted here. Counts through 10 follow 5-cap rows with a larger
 * first row when odd (6→3+3, 7→4+3, 8→4+4, 9→5+4, 10→5+5).
 * @param actionCount - How many permitted actions will render.
 * @returns Row lengths that sum to `actionCount`.
 */
export function actionOverlayRowSizes(actionCount: number): number[] {
  if (actionCount <= 0) {
    return []
  }
  if (actionCount <= MAX_ACTIONS_PER_OVERLAY_ROW) {
    return [actionCount]
  }
  if (actionCount <= MAX_ACTIONS_PER_OVERLAY_ROW * 2) {
    // First row takes the extra when the count is odd.
    const first = Math.ceil(actionCount / 2)
    return [first, actionCount - first]
  }
  // Above ten: fill as many rows of five as needed, leftover on the last row.
  const sizes: number[] = []
  let remaining = actionCount
  while (remaining > 0) {
    const take = Math.min(MAX_ACTIONS_PER_OVERLAY_ROW, remaining)
    sizes.push(take)
    remaining -= take
  }
  return sizes
}

/**
 * Groups a flat action list into the overlay's visual rows.
 * @param actions - Permitted actions in display order.
 * @returns Chunks matching {@link actionOverlayRowSizes}.
 */
export function chunkActionsForOverlay<T>(actions: readonly T[]): T[][] {
  const sizes = actionOverlayRowSizes(actions.length)
  // Cursor into the flat list while carving each row.
  let offset = 0
  return sizes.map((size) => {
    const slice = actions.slice(offset, offset + size)
    offset += size
    return slice
  })
}
