import AddIcon from '@mui/icons-material/Add'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import {
  useCreateTopicExclusion,
  useDeleteTopicExclusion,
} from '@/features/disciplines/curriculum/use-curriculum-mutations'
import {
  useLinkedGroupTopics,
  useTopicExclusionsQuery,
} from '@/features/disciplines/curriculum/use-curriculum-query'
import { canWriteDisciplines } from '@/features/disciplines/discipline-permissions'
import { useSessionStore } from '@/features/auth/session-store'
import { ApiError } from '@/shared/api/errors'

type TopicExclusionsPanelProps = {
  /** Discipline whose exclusions are managed. */
  disciplineId: string
  /** Linked catalog group ids; exclusions may only pick topics from these. */
  linkedTopicGroupIds: readonly string[]
}

/**
 * Light list / add / remove UI for discipline topic exclusions.
 * @param props - Discipline id and linked group ids.
 * @returns The exclusions section.
 */
export function TopicExclusionsPanel({
  disciplineId,
  linkedTopicGroupIds,
}: TopicExclusionsPanelProps) {
  // Signed-in role used for the write gate.
  const role = useSessionStore((state) => state.user?.role)
  // True only for SUPER in the phase-1 UI.
  const canWrite = canWriteDisciplines(role)
  // Dialog visibility for adding an exclusion.
  const [open, setOpen] = useState(false)
  // Topic id chosen in the add dialog.
  const [topicId, setTopicId] = useState('')
  // Error from add or remove.
  const [actionError, setActionError] = useState<string | null>(null)

  // Current exclusions for this discipline.
  const exclusionsQuery = useTopicExclusionsQuery(disciplineId)
  // Topics from linked groups for the picker.
  const { topics, isLoading: topicsLoading } =
    useLinkedGroupTopics(linkedTopicGroupIds)
  // Ids already excluded so the picker can hide them.
  const excludedIds = new Set(
    (exclusionsQuery.data ?? []).map((row) => row.topicId),
  )
  // Topics still available to exclude.
  const availableTopics = topics.filter((topic) => !excludedIds.has(topic.id))

  // Adds an exclusion and refreshes the list.
  const createMutation = useCreateTopicExclusion()
  // Removes an exclusion and refreshes the list.
  const deleteMutation = useDeleteTopicExclusion()

  /** Opens the add dialog with a fresh selection. */
  function openDialog() {
    setTopicId(availableTopics[0]?.id ?? '')
    setActionError(null)
    setOpen(true)
  }

  /** Submits the chosen topic as an exclusion. */
  function onAdd() {
    if (!topicId) {
      return
    }
    setActionError(null)
    createMutation.mutate(
      { disciplineId, input: { topicId } },
      {
        onSuccess: () => setOpen(false),
        onError: (error) => {
          setActionError(
            error instanceof ApiError
              ? error.message
              : 'Unable to add the exclusion',
          )
        },
      },
    )
  }

  /**
   * Removes one exclusion after a confirm via immediate delete.
   * @param excludedTopicId - Topic id to stop excluding.
   */
  function onRemove(excludedTopicId: string) {
    setActionError(null)
    deleteMutation.mutate(
      { disciplineId, topicId: excludedTopicId },
      {
        onError: (error) => {
          setActionError(
            error instanceof ApiError
              ? error.message
              : 'Unable to remove the exclusion',
          )
        },
      },
    )
  }

  return (
    <section className="flex flex-col gap-3 border-t border-slate-200 pt-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Typography variant="h6" component="h2">
          Topic exclusions
        </Typography>
        {canWrite ? (
          <Button
            size="small"
            startIcon={<AddIcon />}
            onClick={openDialog}
            disabled={availableTopics.length === 0 || topicsLoading}
          >
            Exclude topic
          </Button>
        ) : null}
      </div>
      <Typography variant="body2" color="text.secondary">
        Rare hides for topics inside a linked group. Only linked-group topics
        can be excluded.
      </Typography>
      {actionError ? <Alert severity="error">{actionError}</Alert> : null}
      {exclusionsQuery.isLoading ? (
        <div className="flex justify-center py-4">
          <CircularProgress size={24} />
        </div>
      ) : null}
      {exclusionsQuery.isError ? (
        <Typography component="p" color="error">
          {exclusionsQuery.error instanceof Error
            ? exclusionsQuery.error.message
            : 'Failed to load exclusions'}
        </Typography>
      ) : null}
      {(exclusionsQuery.data ?? []).length === 0 && !exclusionsQuery.isLoading ? (
        <Typography variant="body2" color="text.secondary">
          No exclusions yet.
        </Typography>
      ) : (
        <ul className="flex flex-col gap-2">
          {(exclusionsQuery.data ?? []).map((row) => (
            <li
              key={row.id}
              className="flex flex-wrap items-center justify-between gap-2 text-sm"
            >
              <span>
                {row.topic.name}
                <span className="text-slate-500"> (level {row.topic.level})</span>
              </span>
              {canWrite ? (
                <Button
                  size="small"
                  color="error"
                  disabled={deleteMutation.isPending}
                  onClick={() => onRemove(row.topicId)}
                >
                  Remove
                </Button>
              ) : null}
            </li>
          ))}
        </ul>
      )}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Exclude topic</DialogTitle>
        <DialogContent>
          <div className="flex flex-col gap-4 pt-1">
            {actionError ? <Alert severity="error">{actionError}</Alert> : null}
            <TextField
              select
              label="Topic"
              value={topicId}
              onChange={(event) => setTopicId(event.target.value)}
            >
              {availableTopics.map((topic) => (
                <MenuItem key={topic.id} value={topic.id}>
                  {topic.name} (level {topic.level})
                </MenuItem>
              ))}
            </TextField>
            <div className="flex justify-end gap-2">
              <Button onClick={() => setOpen(false)}>Cancel</Button>
              <Button
                variant="contained"
                disabled={!topicId || createMutation.isPending}
                onClick={onAdd}
              >
                {createMutation.isPending ? 'Saving…' : 'Exclude'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}
