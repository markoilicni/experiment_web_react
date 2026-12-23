import EditNoteIcon from '@mui/icons-material/EditNote'
import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { useSessionStore } from '@/features/auth/session-store'
import { useTopicGroupQuery } from '@/features/topic-groups'
import {
  BatchCreateTopicsEntry,
  CreateTopicEntry,
  DeleteTopicDialog,
  EditTopicDialog,
  ViewTopicDialog,
  canWriteTopicContent,
  canWriteTopicContentFlags,
  canWriteTopics,
  useTopicsQuery,
  type Topic,
} from '@/features/topics'
import { topicsColumns } from '@/pages/topics/topics-columns'
import { DataView } from '@/shared/data-view'
import type { DataViewSort } from '@/shared/data-view'

/**
 * Topics admin CRUD for one shared catalog topic group.
 * Writes are SUPER-only; editing a topic affects every linked discipline.
 * @returns The `/topic-groups/:topicGroupId/topics` screen.
 */
export function TopicGroupTopicsPage() {
  // Topic group id from `/topic-groups/:topicGroupId/topics`.
  const { topicGroupId = '' } = useParams()
  // Sends the browser to the dedicated content editor.
  const navigate = useNavigate()
  // Role used for write actions.
  const role = useSessionStore((state) => state.user?.role)
  // True when create, catalog edit, and delete are allowed (SUPER).
  const canWriteCatalog = canWriteTopics(role)
  // True when content-update flags may be edited (SUPER / MANAGER).
  const canWriteFlags = canWriteTopicContentFlags(role)
  // True when the lesson content editor may be opened (SUPER / PDP).
  const canEditContent = canWriteTopicContent(role)
  // True when the edit action should appear for this role.
  const canEdit = canWriteCatalog || canWriteFlags

  // Column sort applied on the client. Default order comes from the API.
  const [sorting, setSorting] = useState<DataViewSort | null>(null)
  // Row opened in the view dialog.
  const [viewed, setViewed] = useState<Topic | null>(null)
  // Row opened in the edit dialog.
  const [edited, setEdited] = useState<Topic | null>(null)
  // Row opened in the delete dialog.
  const [deleted, setDeleted] = useState<Topic | null>(null)

  // Group name for the heading when the detail loads.
  const topicGroupQuery = useTopicGroupQuery(topicGroupId)
  // Topics for this group from the API (isPdp desc, then createdAt desc).
  const topicsQuery = useTopicsQuery(topicGroupId)
  // Rows for the table. Empty while loading or on error.
  const rows = topicsQuery.data ?? []

  if (topicGroupQuery.isLoading) {
    return (
      <div className="flex justify-center py-8">
        <CircularProgress />
      </div>
    )
  }

  if (topicGroupQuery.isError || !topicGroupQuery.data) {
    return (
      <Typography component="p" color="error">
        {topicGroupQuery.error instanceof Error
          ? topicGroupQuery.error.message
          : 'Topic group not found'}
      </Typography>
    )
  }

  // Loaded group for the page title.
  const topicGroup = topicGroupQuery.data

  return (
    <div className="flex flex-col gap-4">
      <Typography
        variant="body2"
        component={Link}
        to="/topic-groups"
        sx={{ color: 'text.secondary', textDecoration: 'none' }}
      >
        ← Topic groups
      </Typography>
      <Typography variant="h4" component="h1">
        {topicGroup.name} topics
      </Typography>
      <Typography component="p" color="text.secondary">
        Editing a topic here updates the shared catalog for every discipline
        that links this group.
      </Typography>
      <div className="flex flex-wrap justify-end gap-2">
        <BatchCreateTopicsEntry topicGroupId={topicGroupId} />
        <CreateTopicEntry topicGroupId={topicGroupId} />
      </div>
      {topicsQuery.isError ? (
        <Typography component="p" color="error">
          {topicsQuery.error instanceof Error
            ? topicsQuery.error.message
            : 'Failed to load topics'}
        </Typography>
      ) : null}
      {topicsQuery.isLoading ? (
        <div className="flex justify-center py-8">
          <CircularProgress />
        </div>
      ) : (
        <DataView
          columns={topicsColumns()}
          data={rows}
          getRowId={(row) => row.id}
          getRowLabel={(row) => row.name}
          sortingMode="client"
          sorting={sorting}
          onSortingChange={setSorting}
          paginationMode="client"
          showPagination={false}
          actions={{
            view: {
              permission: true,
              onClick: (row) => setViewed(row),
            },
            edit: {
              permission: () => canEdit,
              onClick: (row) => setEdited(row),
            },
            delete: {
              permission: () => canWriteCatalog,
              onClick: (row) => setDeleted(row),
            },
            custom: [
              {
                id: 'edit-content',
                label: 'Edit content',
                icon: <EditNoteIcon fontSize="small" />,
                permission: () => canEditContent,
                onClick: (row) =>
                  navigate(
                    `/topic-groups/${topicGroupId}/topics/${row.id}/content`,
                  ),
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
      <ViewTopicDialog topic={viewed} onClose={() => setViewed(null)} />
      <EditTopicDialog
        topicGroupId={topicGroupId}
        topic={edited}
        onClose={() => setEdited(null)}
      />
      <DeleteTopicDialog
        topicGroupId={topicGroupId}
        topic={deleted}
        onClose={() => setDeleted(null)}
      />
    </div>
  )
}
