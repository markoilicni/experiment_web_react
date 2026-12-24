import Checkbox from '@mui/material/Checkbox'
import Collapse from '@mui/material/Collapse'
import FormControlLabel from '@mui/material/FormControlLabel'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import type { Topic } from '@/features/topics'
import { TopicSkillDetails } from '@/features/user-topics/skill-view/topic-skill-details'
import { useSkillExpandFlag } from '@/features/user-topics/skill-view/use-skill-expand-flag'

type TopicSkillRowProps = {
  /** Effective topic shown in this row. */
  topic: Topic
  /** Discipline skill page that should reopen after View. */
  disciplineId: string
  /** True when the signed-in user has this skill checked. */
  checked: boolean
  /** True when the checkbox accepts writes. */
  canWrite: boolean
  /** True while a skill mutation for this topic is in flight. */
  pending: boolean
  /**
   * Called when the user toggles the skill checkbox.
   * @param nextChecked - Desired checked state.
   */
  onCheckedChange: (nextChecked: boolean) => void
}

/**
 * One effective topic: skill checkbox and expandable lesson.
 * View and Edit live in the expanded body.
 * @param props - Topic, discipline return id, skill state, and write handlers.
 * @returns The topic skill row.
 */
export function TopicSkillRow({
  topic,
  disciplineId,
  checked,
  canWrite,
  pending,
  onCheckedChange,
}: TopicSkillRowProps) {
  // Whether the lesson / comments panel is open, restored from this tab's session.
  const [expanded, setExpanded] = useSkillExpandFlag(
    disciplineId,
    'topic',
    topic.id,
  )
  // Non-PDP rows use a light yellow so they stand out from PDP topics.
  const rowBackground = topic.isPdp
    ? expanded
      ? 'bg-slate-100'
      : ''
    : expanded
      ? 'bg-amber-100'
      : 'bg-amber-50'

  return (
    <div
      className={`flex flex-col gap-1 border-t border-slate-200 py-2 first:border-t-0 ${rowBackground}`}
    >
      <div className="flex items-start gap-1 px-2">
        <FormControlLabel
          className="min-w-0 flex-1"
          control={
            <Checkbox
              checked={checked}
              disabled={!canWrite || pending}
              onChange={(event) => onCheckedChange(event.target.checked)}
            />
          }
          label={
            <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <Typography
                component="span"
                variant="body1"
                sx={{
                  fontSize: '1.125rem',
                  fontWeight: expanded ? 700 : 500,
                }}
              >
                {topic.name}
              </Typography>
              <Typography
                component="span"
                variant="caption"
                sx={{ color: 'text.disabled' }}
              >
                Level {topic.level}
              </Typography>
              {topic.isPdp ? (
                <Typography
                  component="span"
                  variant="caption"
                  sx={{ color: 'text.disabled' }}
                >
                  PDP
                </Typography>
              ) : null}
            </span>
          }
        />
        <IconButton
          aria-label={
            expanded
              ? `Hide details for ${topic.name}`
              : `Show details for ${topic.name}`
          }
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
          sx={{
            width: { xs: 48, md: 40 },
            height: { xs: 48, md: 40 },
            transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.2s',
          }}
        >
          <ExpandMoreIcon />
        </IconButton>
      </div>
      <Collapse in={expanded}>
        {expanded ? (
          <div className="px-2 pb-2 pt-1">
            <div className="rounded border border-slate-200 bg-slate-50 p-3">
              <TopicSkillDetails topic={topic} disciplineId={disciplineId} />
            </div>
          </div>
        ) : null}
      </Collapse>
    </div>
  )
}
