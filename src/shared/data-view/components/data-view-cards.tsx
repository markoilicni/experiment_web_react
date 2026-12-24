import { useState } from 'react'
import { CardActionOverlay } from '@/shared/data-view/components/card-action-overlay'
import { DetailPanel } from '@/shared/data-view/components/detail-panel'
import { ExpandButton } from '@/shared/data-view/components/expand-button'
import type { DataViewBodyProps } from '@/shared/data-view/components/view-model'
import { resolveRowActions } from '@/shared/data-view/resolve-row-actions'

/**
 * Phone card list for the shared data view.
 * Touching a card opens its action overlay; only one card is active at a time.
 */
export function DataViewCards<T extends Record<string, unknown>>({
  columns,
  rows,
  expansion,
  actions,
  showExpand,
  showActions,
  rowLabel,
}: DataViewBodyProps<T>) {
  // Row id whose full-card action overlay is open, or null when none.
  const [activeActionsId, setActiveActionsId] = useState<string | null>(null)

  return (
    <div className="flex flex-col gap-3 md:hidden">
      {rows.map((row) => {
        // Permitted actions for this card; empty means taps do not open an overlay.
        const resolved = showActions
          ? resolveRowActions(actions, row.original)
          : []
        // True while this card’s overlay covers the article without changing height.
        const overlayOpen = activeActionsId === row.id
        // Accessible name for the overlay dialog.
        const label = rowLabel(row.original)
        // True when a tap on the card body should open actions.
        const canOpenActions = resolved.length > 0

        return (
          <article
            key={row.id}
            className={`relative rounded-lg bg-white p-4 shadow-sm ${canOpenActions ? 'cursor-pointer' : ''}`}
            style={row.depth > 0 ? { marginLeft: row.depth * 16 } : undefined}
            onClick={() => {
              if (!canOpenActions) {
                return
              }
              // Same card toggles; another card’s overlay switches to this one.
              setActiveActionsId((current) =>
                current === row.id ? null : row.id,
              )
            }}
          >
            {showExpand && row.canExpand ? (
              <div
                className="mb-2"
                onClick={(event) => {
                  // Expanding must not open the action overlay.
                  event.stopPropagation()
                }}
              >
                <ExpandButton
                  expanded={row.expanded}
                  label={label}
                  onToggle={row.toggleExpanded}
                />
              </div>
            ) : null}
            {columns.map((column) => (
              <div
                key={column.id}
                className="flex items-start justify-between gap-4 py-1"
              >
                <span className="text-sm text-slate-500">{column.header}</span>
                <span className="min-w-0 flex-1 overflow-hidden text-right text-sm">
                  {column.cell(row.original)}
                </span>
              </div>
            ))}
            <DetailPanel expansion={expansion} row={row} />
            {overlayOpen ? (
              <CardActionOverlay
                actions={resolved}
                appearance={actions?.appearance ?? 'icon'}
                rowLabel={label}
                onClose={() => setActiveActionsId(null)}
              />
            ) : null}
          </article>
        )
      })}
    </div>
  )
}
