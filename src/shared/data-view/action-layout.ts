import type { ActionLayout, DataViewActions } from '@/shared/data-view/types'

/** Layout used when a view omits `actionLayout` (#78: overlay for every grid). */
export const DEFAULT_ACTION_LAYOUT: ActionLayout = 'overlay'

/**
 * Picks the actions chrome for a view.
 * Missing `actionLayout` resolves to {@link DEFAULT_ACTION_LAYOUT}.
 * @param actions - Caller actions config, or undefined when the view has no actions.
 * @returns `inline` or `overlay`.
 */
export function resolveActionLayout<T>(
  actions: DataViewActions<T> | undefined,
): ActionLayout {
  return actions?.actionLayout ?? DEFAULT_ACTION_LAYOUT
}

/**
 * True when the desktop table should reserve a trailing Actions column.
 * Overlay draws actions over the row instead, so the column is omitted.
 * @param showActions - Whether the view passed an `actions` config.
 * @param actionLayout - Resolved layout for this view.
 * @returns Whether the Actions header and cell belong in the table.
 */
export function reservesActionsColumn(
  showActions: boolean,
  actionLayout: ActionLayout,
): boolean {
  return showActions && actionLayout === 'inline'
}
