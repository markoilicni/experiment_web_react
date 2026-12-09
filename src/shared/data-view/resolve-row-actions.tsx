import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined'
import EditIcon from '@mui/icons-material/Edit'
import VisibilityIcon from '@mui/icons-material/Visibility'
import type { ReactNode } from 'react'
import type {
  DataViewActions,
  DataViewCustomAction,
  DataViewPermission,
  DataViewRowAction,
} from '@/shared/data-view/types'

/** One permitted row action ready to render as a button. */
export type ResolvedRowAction = {
  id: string
  label: string
  icon: ReactNode
  onClick: () => void
}

/**
 * Evaluates a boolean or row predicate permission.
 * @param permission - Static flag or function of the row.
 * @param row - Row the action would run on.
 * @returns Whether the action may show.
 */
function isPermitted<T>(permission: DataViewPermission<T>, row: T) {
  if (typeof permission === 'function') {
    return permission(row)
  }
  return permission
}

/**
 * Builds a built-in action when the caller configured it and permission passes.
 * @param id - Stable action id (`view` / `edit` / `delete`).
 * @param label - Accessible label and labeled-button text.
 * @param icon - Material icon node for the button.
 * @param action - Caller config, or undefined when omitted.
 * @param row - Row the click handler receives.
 * @returns The resolved action, or null when hidden.
 */
function builtInAction<T>(
  id: string,
  label: string,
  icon: ReactNode,
  action: DataViewRowAction<T> | undefined,
  row: T,
): ResolvedRowAction | null {
  if (!action || !isPermitted(action.permission, row)) {
    return null
  }
  return {
    id,
    label,
    icon,
    onClick: () => action.onClick(row),
  }
}

/**
 * Builds a custom action when permission passes.
 * @param action - Custom action config from the caller.
 * @param row - Row the click handler receives.
 * @returns The resolved action, or null when hidden.
 */
function customAction<T>(
  action: DataViewCustomAction<T>,
  row: T,
): ResolvedRowAction | null {
  if (!isPermitted(action.permission, row)) {
    return null
  }
  return {
    id: action.id,
    label: action.label,
    icon: action.icon,
    onClick: () => action.onClick(row),
  }
}

/**
 * Resolves built-in and custom actions that this row is allowed to show.
 * Order is view, edit, delete, then custom in caller order.
 * @param actions - View actions config, or undefined when the view has none.
 * @param row - Row used for permissions and click handlers.
 * @returns Permitted actions ready to render.
 */
export function resolveRowActions<T>(
  actions: DataViewActions<T> | undefined,
  row: T,
): ResolvedRowAction[] {
  if (!actions) {
    return []
  }
  return [
    builtInAction(
      'view',
      'View',
      <VisibilityIcon fontSize="small" />,
      actions.view,
      row,
    ),
    builtInAction(
      'edit',
      'Edit',
      <EditIcon fontSize="small" />,
      actions.edit,
      row,
    ),
    builtInAction(
      'delete',
      'Delete',
      <DeleteOutlinedIcon fontSize="small" />,
      actions.delete,
      row,
    ),
    ...(actions.custom ?? []).map((action) => customAction(action, row)),
  ].filter((action): action is ResolvedRowAction => action !== null)
}
