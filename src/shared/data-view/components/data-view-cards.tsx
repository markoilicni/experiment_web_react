import { DetailPanel } from '@/shared/data-view/components/detail-panel'
import { ExpandButton } from '@/shared/data-view/components/expand-button'
import { RowActions } from '@/shared/data-view/components/row-actions'
import type { DataViewBodyProps } from '@/shared/data-view/components/view-model'

/**
 * Phone card list for the shared data view.
 * Inline keeps actions in the top chrome; overlay pins them to the trailing edge
 * without covering the expand control.
 */
export function DataViewCards<T extends Record<string, unknown>>({
  columns,
  rows,
  expansion,
  actions,
  showExpand,
  showActions,
  actionLayout,
  rowLabel,
}: DataViewBodyProps<T>) {
  return (
    <div className="flex flex-col gap-3 md:hidden">
      {rows.map((row) => {
        // Expand alone, or expand + inline actions in the top chrome row.
        const showInlineChrome =
          showExpand || (showActions && actionLayout === 'inline')

        return (
          <article
            key={row.id}
            className="relative rounded-lg bg-white p-4 shadow-sm"
            style={row.depth > 0 ? { marginLeft: row.depth * 16 } : undefined}
          >
            {showInlineChrome ? (
              <div className="mb-2 flex items-center justify-between gap-2">
                {showExpand && row.canExpand ? (
                  <ExpandButton
                    expanded={row.expanded}
                    label={rowLabel(row.original)}
                    onToggle={row.toggleExpanded}
                  />
                ) : (
                  <span />
                )}
                {showActions && actionLayout === 'inline' ? (
                  <RowActions actions={actions} row={row.original} />
                ) : null}
              </div>
            ) : null}
            {showActions && actionLayout === 'overlay' ? (
              <div className="absolute right-2 top-2 z-10 rounded bg-white/95 pl-2">
                <RowActions actions={actions} row={row.original} />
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
          </article>
        )
      })}
    </div>
  )
}
