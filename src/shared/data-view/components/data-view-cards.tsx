import { useState } from 'react'
import { CardActionOverlay } from '@/shared/data-view/components/card-action-overlay'
import { CardActionsOpenButton } from '@/shared/data-view/components/card-actions-open-button'
import { DetailPanel } from '@/shared/data-view/components/detail-panel'
import { ExpandButton } from '@/shared/data-view/components/expand-button'
import type { DataViewBodyProps } from '@/shared/data-view/components/view-model'
import { resolveRowActions } from '@/shared/data-view/resolve-row-actions'

/**
 * Phone card list for the shared data view.
 * Actions open as a full-card overlay on first touch; only one card is active.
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
        // Permitted actions for this card; empty means no affordance.
        const resolved = showActions
          ? resolveRowActions(actions, row.original)
          : []
        // True while this card’s overlay covers the whole article.
        const overlayOpen = activeActionsId === row.id
        // Accessible name for the more button and the overlay dialog.
        const label = rowLabel(row.original)

        return (
          <article
            key={row.id}
            className="relative rounded-lg bg-white p-4 shadow-sm"
            style={row.depth > 0 ? { marginLeft: row.depth * 16 } : undefined}
            onClick={() => {
              // Touching another card dismisses the active overlay.
              if (activeActionsId !== null && activeActionsId !== row.id) {
                setActiveActionsId(null)
              }
            }}
          >
            {showExpand || (showActions && resolved.length > 0) ? (
              <div className="mb-2 flex items-center justify-between gap-2">
                {showExpand && row.canExpand ? (
                  <ExpandButton
                    expanded={row.expanded}
                    label={label}
                    onToggle={row.toggleExpanded}
                  />
                ) : (
                  <span />
                )}
                {showActions && resolved.length > 0 && !overlayOpen ? (
                  <CardActionsOpenButton
                    label={`Actions for ${label}`}
                    onOpen={() => setActiveActionsId(row.id)}
                  />
                ) : null}
              </div>
            ) : null}
            {columns.map((column) => (
              <div
                key={column.id}
                className="flex items-start justify-between gap-4 py-1"
              >
                <span className="text-sm text-slate-500">{column.header}</span>
                <span className="text-right text-sm">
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
