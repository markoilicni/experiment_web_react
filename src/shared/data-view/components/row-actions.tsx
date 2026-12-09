import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import { resolveRowActions } from '@/shared/data-view/resolve-row-actions'
import type { DataViewActions } from '@/shared/data-view/types'

/**
 * Flat strip of permitted row actions for the desktop table (and legacy chrome).
 * @param props - Actions config and the row they apply to.
 * @returns Icon or labeled buttons, or null when nothing is permitted.
 */
export function RowActions<T>({
  actions,
  row,
}: {
  actions: DataViewActions<T> | undefined
  row: T
}) {
  // Permitted actions for this row in view / edit / delete / custom order.
  const resolved = resolveRowActions(actions, row)
  if (resolved.length === 0) {
    return null
  }
  // Icon-only is the shared default when the caller omits appearance.
  const appearance = actions?.appearance ?? 'icon'
  return (
    <div className="flex items-center justify-end gap-1">
      {resolved.map((action) =>
        appearance === 'labeled' ? (
          <Button
            key={action.id}
            size="small"
            color={action.id === 'delete' ? 'error' : 'inherit'}
            startIcon={<span aria-hidden>{action.icon}</span>}
            onClick={action.onClick}
          >
            {action.label}
          </Button>
        ) : (
          <IconButton
            key={action.id}
            size="small"
            color={action.id === 'delete' ? 'error' : 'default'}
            aria-label={action.label}
            onClick={action.onClick}
          >
            <span aria-hidden>{action.icon}</span>
          </IconButton>
        ),
      )}
    </div>
  )
}
