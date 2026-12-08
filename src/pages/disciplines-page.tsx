import AccountTreeOutlinedIcon from '@mui/icons-material/AccountTreeOutlined'
import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useSessionStore } from '@/features/auth/session-store'
import {
  CreateDisciplineEntry,
  DeleteDisciplineDialog,
  EditDisciplineDialog,
  ViewDisciplineDialog,
  canWriteDisciplines,
  useDisciplinesQuery,
  type Discipline,
} from '@/features/disciplines'
import { disciplinesColumns } from '@/pages/disciplines/disciplines-columns'
import { disciplinesFilterFields } from '@/pages/disciplines/disciplines-filters'
import { DataView } from '@/shared/data-view'
import { DEFAULT_PAGE_SIZE } from '@/shared/data-view/components/pagination-config'
import type { DataViewFilterState, DataViewSort } from '@/shared/data-view'

/**
 * Disciplines catalog with client name filter and SUPER writes.
 * Opening curriculum goes to the nested topic-groups route.
 * @returns The `/disciplines` screen.
 */
export function DisciplinesPage() {
  // Sends the browser to the curriculum links route for a row.
  const navigate = useNavigate()
  // Role used for write actions.
  const role = useSessionStore((state) => state.user?.role)
  // True when create, edit, and delete are allowed.
  const canWrite = canWriteDisciplines(role)

  // Column sort applied on the client.
  const [sorting, setSorting] = useState<DataViewSort | null>(null)
  // Zero-based page the pager is showing.
  const [page, setPage] = useState(0)
  // How many rows one page shows.
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
  // Client filter values. Name is matched as a substring.
  const [filters, setFilters] = useState<DataViewFilterState>({})
  // Row opened in the view dialog.
  const [viewed, setViewed] = useState<Discipline | null>(null)
  // Row opened in the edit dialog.
  const [edited, setEdited] = useState<Discipline | null>(null)
  // Row opened in the delete dialog.
  const [deleted, setDeleted] = useState<Discipline | null>(null)

  // Full catalog from the API.
  const disciplinesQuery = useDisciplinesQuery()
  // Rows for the table. Empty while loading or on error.
  const rows = disciplinesQuery.data ?? []

  return (
    <div className="flex flex-col gap-4">
      <Typography variant="h4" component="h1">
        Disciplines
      </Typography>
      <CreateDisciplineEntry />
      {disciplinesQuery.isError ? (
        <Typography component="p" color="error">
          {disciplinesQuery.error instanceof Error
            ? disciplinesQuery.error.message
            : 'Failed to load disciplines'}
        </Typography>
      ) : null}
      {disciplinesQuery.isLoading ? (
        <div className="flex justify-center py-8">
          <CircularProgress />
        </div>
      ) : (
        <DataView
          columns={disciplinesColumns()}
          data={rows}
          getRowId={(row) => row.id}
          getRowLabel={(row) => row.name}
          sortingMode="client"
          sorting={sorting}
          onSortingChange={setSorting}
          paginationMode="client"
          page={page}
          pageSize={pageSize}
          onPageChange={setPage}
          onPageSizeChange={(nextSize) => {
            setPageSize(nextSize)
            setPage(0)
          }}
          filteringMode="client"
          filterFields={disciplinesFilterFields()}
          filters={filters}
          onFiltersChange={(next) => {
            setFilters(next)
            setPage(0)
          }}
          actions={{
            view: {
              permission: true,
              onClick: (row) => setViewed(row),
            },
            edit: {
              permission: () => canWrite,
              onClick: (row) => setEdited(row),
            },
            delete: {
              permission: () => canWrite,
              onClick: (row) => setDeleted(row),
            },
            custom: [
              {
                id: 'curriculum',
                label: 'Curriculum',
                icon: <AccountTreeOutlinedIcon fontSize="small" />,
                permission: true,
                onClick: (row) =>
                  navigate(`/disciplines/${row.id}/topic-groups`),
              },
            ],
          }}
          create={{
            canCreate: false,
            presentation: 'modal',
            renderForm: () => null,
          }}
        />
      )}
      <ViewDisciplineDialog
        discipline={viewed}
        onClose={() => setViewed(null)}
      />
      <EditDisciplineDialog
        discipline={edited}
        onClose={() => setEdited(null)}
      />
      <DeleteDisciplineDialog
        discipline={deleted}
        onClose={() => setDeleted(null)}
      />
    </div>
  )
}
