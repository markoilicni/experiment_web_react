import ListAltOutlinedIcon from '@mui/icons-material/ListAltOutlined'
import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useSessionStore } from '@/features/auth/session-store'
import {
  CreateTopicGroupEntry,
  DeleteTopicGroupDialog,
  EditTopicGroupDialog,
  ViewTopicGroupDialog,
  canWriteTopicGroups,
  useTopicGroupsQuery,
  type TopicGroup,
} from '@/features/topic-groups'
import { topicGroupsColumns } from '@/pages/topic-groups/topic-groups-columns'
import { topicGroupsFilterFields } from '@/pages/topic-groups/topic-groups-filters'
import { DataView } from '@/shared/data-view'
import { DEFAULT_PAGE_SIZE } from '@/shared/data-view/components/pagination-config'
import type { DataViewFilterState, DataViewSort } from '@/shared/data-view'

/**
 * Shared topic-group catalog with client name filter and SUPER writes.
 * Opening topics goes to the nested topics route (admin topics land later).
 * @returns The `/topic-groups` screen.
 */
export function TopicGroupsPage() {
  // Sends the browser to the topics route for a row.
  const navigate = useNavigate()
  // Role used for write actions.
  const role = useSessionStore((state) => state.user?.role)
  // True when create, edit, and delete are allowed.
  const canWrite = canWriteTopicGroups(role)

  // Column sort applied on the client.
  const [sorting, setSorting] = useState<DataViewSort | null>(null)
  // Zero-based page the pager is showing.
  const [page, setPage] = useState(0)
  // How many rows one page shows.
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
  // Client filter values. Name is matched as a substring.
  const [filters, setFilters] = useState<DataViewFilterState>({})
  // Row opened in the view dialog.
  const [viewed, setViewed] = useState<TopicGroup | null>(null)
  // Row opened in the edit dialog.
  const [edited, setEdited] = useState<TopicGroup | null>(null)
  // Row opened in the delete dialog.
  const [deleted, setDeleted] = useState<TopicGroup | null>(null)

  // Full catalog from the API.
  const topicGroupsQuery = useTopicGroupsQuery()
  // Rows for the table. Empty while loading or on error.
  const rows = topicGroupsQuery.data ?? []

  return (
    <div className="flex flex-col gap-4">
      <Typography variant="h4" component="h1">
        Topic groups
      </Typography>
      <CreateTopicGroupEntry />
      {topicGroupsQuery.isError ? (
        <Typography component="p" color="error">
          {topicGroupsQuery.error instanceof Error
            ? topicGroupsQuery.error.message
            : 'Failed to load topic groups'}
        </Typography>
      ) : null}
      {topicGroupsQuery.isLoading ? (
        <div className="flex justify-center py-8">
          <CircularProgress />
        </div>
      ) : (
        <DataView
          columns={topicGroupsColumns()}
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
          filterFields={topicGroupsFilterFields()}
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
                id: 'topics',
                label: 'Topics',
                icon: <ListAltOutlinedIcon fontSize="small" />,
                permission: true,
                onClick: (row) => navigate(`/topic-groups/${row.id}/topics`),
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
      <ViewTopicGroupDialog
        topicGroup={viewed}
        onClose={() => setViewed(null)}
      />
      <EditTopicGroupDialog
        topicGroup={edited}
        onClose={() => setEdited(null)}
      />
      <DeleteTopicGroupDialog
        topicGroup={deleted}
        onClose={() => setDeleted(null)}
      />
    </div>
  )
}
