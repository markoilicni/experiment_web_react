import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import { SampleCreateForm } from '@/pages/data-view/sample-create-form'
import {
  formatSampleFilters,
  removeSampleRow,
  sampleColumns,
  sampleFilterFields,
  sampleRows,
  type SampleRow,
} from '@/pages/data-view/sample-data'
import { DataView } from '@/shared/data-view'
import type {
  ActionAppearance,
  ActionLayout,
  DataViewExpansion,
  DataViewFilterState,
  DataViewSort,
  FilteringMode,
  PaginationMode,
  SortingMode,
} from '@/shared/data-view'

type CreatePresentation = 'off' | 'modal' | 'inline'
type ExpansionChoice = DataViewExpansion<SampleRow>['mode']

/**
 * Showcase for the shared data view: sorting, filters, paging, expansion, actions, and create.
 * The filter toolbar has a name field, a role list, and a manager list.
 * Server filtering prints the filter values and does not hide rows.
 * Server paging prints the page state and does not slice locally.
 * @returns The `/dev/data-view` screen.
 */
export function DataViewPage() {
  // Client sorts the loaded rows. Server only reports the sort.
  const [sortingMode, setSortingMode] = useState<SortingMode>('client')
  // The sort the table is showing, or null when no column is sorted.
  const [sorting, setSorting] = useState<DataViewSort | null>(null)
  // Whether the view slices locally or only reports page state.
  const [paginationMode, setPaginationMode] = useState<PaginationMode>('client')
  // Zero-based page currently shown in the pager.
  const [page, setPage] = useState(0)
  // How many top-level sample rows one page holds.
  const [pageSize, setPageSize] = useState(5)
  // Client hides rows that fail the filters. Server only reports the values.
  const [filteringMode, setFilteringMode] = useState<FilteringMode>('client')
  // Non-empty filter values. Keys match the future users query: `role`, `managerId`.
  const [filters, setFilters] = useState<DataViewFilterState>({})
  // Rows currently shown, after local create and delete.
  const [rows, setRows] = useState(sampleRows)
  // Which expansion sample is active.
  const [expansionMode, setExpansionMode] = useState<ExpansionChoice>('off')
  // Which create presentation is active. Off still passes a disabled create config.
  const [createMode, setCreateMode] = useState<CreatePresentation>('modal')
  // Icon buttons or buttons with text for row actions.
  const [appearance, setAppearance] = useState<ActionAppearance>('icon')
  // Reserved Actions column vs trailing overlay (#78 default is overlay).
  const [actionLayout, setActionLayout] = useState<ActionLayout>('overlay')
  // Last row action, announced on the page.
  const [notice, setNotice] = useState('No action yet')
  // Last page that still has rows after a delete or a larger page size.
  const lastPage = Math.max(0, Math.ceil(rows.length / pageSize) - 1)
  if (page > lastPage) {
    setPage(lastPage)
  }

  // Expansion config for the current toggle. Children and detail read the sample row.
  const expansion: DataViewExpansion<SampleRow> =
    expansionMode === 'subrows'
      ? { mode: 'subrows', getSubRows: (row) => row.children }
      : expansionMode === 'detail'
        ? { mode: 'detail', getDetail: (row) => row.detail }
        : { mode: 'off' }

  return (
    <div className="flex flex-col gap-4">
      <Typography variant="h4" component="h1">
        Data view
      </Typography>
      <div className="flex flex-col gap-1">
        <Typography variant="subtitle2" component="h2">
          Sorting
        </Typography>
        <ToggleButtonGroup
          exclusive
          size="small"
          value={sortingMode}
          onChange={(_event, value: SortingMode | null) => {
            if (value) {
              setSortingMode(value)
            }
          }}
          aria-label="Sorting mode"
        >
          <ToggleButton value="client">Client</ToggleButton>
          <ToggleButton value="server">Server</ToggleButton>
        </ToggleButtonGroup>
      </div>
      <div className="flex flex-col gap-1">
        <Typography variant="subtitle2" component="h2">
          Filtering
        </Typography>
        <ToggleButtonGroup
          exclusive
          size="small"
          value={filteringMode}
          onChange={(_event, value: FilteringMode | null) => {
            if (value) {
              setFilteringMode(value)
            }
          }}
          aria-label="Filtering mode"
        >
          <ToggleButton value="client">Client</ToggleButton>
          <ToggleButton value="server">Server</ToggleButton>
        </ToggleButtonGroup>
      </div>
      <div className="flex flex-col gap-1">
        <Typography variant="subtitle2" component="h2">
          Pagination
        </Typography>
        <ToggleButtonGroup
          exclusive
          size="small"
          value={paginationMode}
          onChange={(_event, value: PaginationMode | null) => {
            if (value) {
              setPaginationMode(value)
            }
          }}
          aria-label="Pagination mode"
        >
          <ToggleButton value="client">Client</ToggleButton>
          <ToggleButton value="server">Server</ToggleButton>
        </ToggleButtonGroup>
      </div>
      <ToggleButtonGroup
        exclusive
        size="small"
        value={expansionMode}
        onChange={(_event, value: ExpansionChoice | null) => {
          if (value) {
            setExpansionMode(value)
          }
        }}
        aria-label="Expansion"
      >
        <ToggleButton value="off">Off</ToggleButton>
        <ToggleButton value="subrows">Children</ToggleButton>
        <ToggleButton value="detail">Detail</ToggleButton>
      </ToggleButtonGroup>
      <ToggleButtonGroup
        exclusive
        size="small"
        value={createMode}
        onChange={(_event, value: CreatePresentation | null) => {
          if (value) {
            setCreateMode(value)
          }
        }}
        aria-label="Create"
      >
        <ToggleButton value="off">Create off</ToggleButton>
        <ToggleButton value="modal">Modal</ToggleButton>
        <ToggleButton value="inline">Inline</ToggleButton>
      </ToggleButtonGroup>
      <ToggleButtonGroup
        exclusive
        size="small"
        value={appearance}
        onChange={(_event, value: ActionAppearance | null) => {
          if (value) {
            setAppearance(value)
          }
        }}
        aria-label="Action appearance"
      >
        <ToggleButton value="icon">Icon</ToggleButton>
        <ToggleButton value="labeled">Labeled</ToggleButton>
      </ToggleButtonGroup>
      <div className="flex flex-col gap-1">
        <Typography variant="subtitle2" component="h2">
          Action layout
        </Typography>
        <ToggleButtonGroup
          exclusive
          size="small"
          value={actionLayout}
          onChange={(_event, value: ActionLayout | null) => {
            if (value) {
              setActionLayout(value)
            }
          }}
          aria-label="Action layout"
        >
          <ToggleButton value="inline">Inline</ToggleButton>
          <ToggleButton value="overlay">Overlay</ToggleButton>
        </ToggleButtonGroup>
      </div>
      {sortingMode === 'server' ? (
        <Typography component="p">
          sortBy={sorting?.sortBy ?? 'none'} sortOrder=
          {sorting?.sortOrder ?? 'none'}
        </Typography>
      ) : null}
      {filteringMode === 'server' ? (
        <Typography component="p">{formatSampleFilters(filters)}</Typography>
      ) : null}
      {paginationMode === 'server' ? (
        <Typography component="p">
          page={page} pageSize={pageSize} totalCount={rows.length}
        </Typography>
      ) : null}
      <Typography component="p" aria-live="polite">
        {notice}
      </Typography>
      <DataView
        key={expansionMode}
        columns={sampleColumns}
        data={rows}
        getRowId={(row) => row.id}
        getRowLabel={(row) => row.name}
        sortingMode={sortingMode}
        sorting={sorting}
        onSortingChange={setSorting}
        paginationMode={paginationMode}
        page={page}
        pageSize={pageSize}
        totalCount={paginationMode === 'server' ? rows.length : undefined}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
        filteringMode={filteringMode}
        filterFields={sampleFilterFields}
        filters={filters}
        onFiltersChange={setFilters}
        expansion={expansion}
        actions={{
          appearance,
          actionLayout,
          view: {
            permission: true,
            onClick: (row) => setNotice(`View ${row.name}`),
          },
          edit: {
            permission: (row) => row.canEdit,
            onClick: (row) => setNotice(`Edit ${row.name}`),
          },
          delete: {
            permission: (row) => row.canDelete,
            onClick: (row) => {
              setRows((current) => removeSampleRow(current, row.id))
              setNotice(`Delete ${row.name}`)
            },
          },
          custom: [
            {
              id: 'copy',
              label: 'Copy name',
              icon: <ContentCopyIcon fontSize="small" />,
              permission: true,
              onClick: (row) => setNotice(`Copy ${row.name}`),
            },
          ],
        }}
        create={
          createMode === 'off'
            ? {
                canCreate: false,
                presentation: 'modal',
                renderForm: () => null,
              }
            : {
                canCreate: true,
                presentation: createMode,
                renderForm: ({ onClose }) => (
                  <SampleCreateForm
                    onClose={onClose}
                    onCreate={(created) => {
                      setRows((current) => [created, ...current])
                      setNotice(`Created ${created.name}`)
                    }}
                  />
                ),
              }
        }
      />
    </div>
  )
}
