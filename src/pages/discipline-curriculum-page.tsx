import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'
import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { useSessionStore } from '@/features/auth/session-store'
import { EditLinkDialog } from '@/features/disciplines/curriculum/edit-link-dialog'
import { LinkTopicGroupEntry } from '@/features/disciplines/curriculum/link-topic-group-entry'
import { TopicExclusionsPanel } from '@/features/disciplines/curriculum/topic-exclusions-panel'
import { UnlinkDialog } from '@/features/disciplines/curriculum/unlink-dialog'
import { useDisciplineTopicGroupsQuery } from '@/features/disciplines/curriculum/use-curriculum-query'
import type { DisciplineTopicGroupLink } from '@/features/disciplines/curriculum/curriculum-types'
import {
  canWriteDisciplines,
  useDisciplineQuery,
} from '@/features/disciplines'
import { useTopicGroupsQuery } from '@/features/topic-groups'
import { curriculumColumns } from '@/pages/disciplines/curriculum-columns'
import { DataView } from '@/shared/data-view'
import { DEFAULT_PAGE_SIZE } from '@/shared/data-view/components/pagination-config'
import type { DataViewSort } from '@/shared/data-view'

/**
 * Curriculum admin: link shared topic groups to one discipline.
 * SUPER can link, edit maxLevel/isPdp, and unlink. Exclusions stay light.
 * @returns The nested curriculum screen for one discipline.
 */
export function DisciplineCurriculumPage() {
  // Sends the browser to catalog topics for a linked group.
  const navigate = useNavigate()
  // Discipline id from `/disciplines/:disciplineId/topic-groups`.
  const { disciplineId = '' } = useParams()
  // Role used for write actions.
  const role = useSessionStore((state) => state.user?.role)
  // True when link / edit / unlink are allowed.
  const canWrite = canWriteDisciplines(role)

  // Column sort applied on the client. Links already arrive PDP-first from the API.
  const [sorting, setSorting] = useState<DataViewSort | null>(null)
  // Zero-based page the pager is showing.
  const [page, setPage] = useState(0)
  // How many rows one page shows.
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
  // Link opened in the edit dialog.
  const [edited, setEdited] = useState<DisciplineTopicGroupLink | null>(null)
  // Link opened in the unlink dialog.
  const [unlinked, setUnlinked] = useState<DisciplineTopicGroupLink | null>(
    null,
  )

  // Discipline name for the heading.
  const disciplineQuery = useDisciplineQuery(disciplineId)
  // Curriculum links for this discipline.
  const linksQuery = useDisciplineTopicGroupsQuery(disciplineId)
  // Full catalog used to pick groups that are not linked yet.
  const topicGroupsQuery = useTopicGroupsQuery()

  // Linked group ids for the exclusion picker.
  const linkedTopicGroupIds = useMemo(
    () => (linksQuery.data ?? []).map((link) => link.topicGroupId),
    [linksQuery.data],
  )
  // Catalog groups that are not already linked.
  const availableGroups = useMemo(() => {
    // Ids already present on this discipline.
    const linked = new Set(linkedTopicGroupIds)
    return (topicGroupsQuery.data ?? []).filter((group) => !linked.has(group.id))
  }, [linkedTopicGroupIds, topicGroupsQuery.data])

  if (disciplineQuery.isLoading) {
    return (
      <div className="flex justify-center py-8">
        <CircularProgress />
      </div>
    )
  }

  if (disciplineQuery.isError || !disciplineQuery.data) {
    return (
      <Typography component="p" color="error">
        {disciplineQuery.error instanceof Error
          ? disciplineQuery.error.message
          : 'Discipline not found'}
      </Typography>
    )
  }

  // Loaded discipline for the page title.
  const discipline = disciplineQuery.data
  // Link rows for the table.
  const rows = linksQuery.data ?? []

  return (
    <div className="flex flex-col gap-4">
      <Typography
        variant="body2"
        component={Link}
        to="/disciplines"
        sx={{ color: 'text.secondary', textDecoration: 'none' }}
      >
        ← Disciplines
      </Typography>
      <Typography variant="h4" component="h1">
        {discipline.name} curriculum
      </Typography>
      <Typography component="p" color="text.secondary">
        Link shared catalog topic groups here. Topic content stays in the
        catalog; PDP link and max level live on each link.
      </Typography>
      <LinkTopicGroupEntry
        disciplineId={disciplineId}
        availableGroups={availableGroups}
      />
      {linksQuery.isError ? (
        <Typography component="p" color="error">
          {linksQuery.error instanceof Error
            ? linksQuery.error.message
            : 'Failed to load curriculum links'}
        </Typography>
      ) : null}
      {linksQuery.isLoading ? (
        <div className="flex justify-center py-8">
          <CircularProgress />
        </div>
      ) : (
        <DataView
          columns={curriculumColumns()}
          data={rows}
          getRowId={(row) => row.id}
          getRowLabel={(row) => row.topicGroup.name}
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
          actions={{
            view: {
              permission: true,
              onClick: (row) =>
                navigate(`/topic-groups/${row.topicGroupId}/topics`),
            },
            edit: {
              permission: () => canWrite,
              onClick: (row) => setEdited(row),
            },
            delete: {
              permission: () => canWrite,
              onClick: (row) => setUnlinked(row),
            },
          }}
          create={{
            canCreate: false,
            presentation: 'modal',
            renderForm: () => null,
          }}
        />

      )}
      <TopicExclusionsPanel
        disciplineId={disciplineId}
        linkedTopicGroupIds={linkedTopicGroupIds}
      />
      <EditLinkDialog
        disciplineId={disciplineId}
        link={edited}
        onClose={() => setEdited(null)}
      />
      <UnlinkDialog
        disciplineId={disciplineId}
        link={unlinked}
        onClose={() => setUnlinked(null)}
      />
    </div>
  )
}
