import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import Collapse from '@mui/material/Collapse'
import FormControlLabel from '@mui/material/FormControlLabel'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import { useState } from 'react'
import { Link } from 'react-router'
import type { Topic } from '@/features/topics'
import { topicCanonicalPath } from '@/features/topics/canonical/topic-canonical-path'
import { TopicSkillDetails } from '@/features/user-topics/skill-view/topic-skill-details'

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
 * One effective topic: skill checkbox, expandable lesson, and a View link
 * to the canonical topic page.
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
  // Whether the lesson / comments panel is open.
  const [expanded, setExpanded] = useState(false)
  // Canonical topic URL that remembers this discipline skill page.
  const viewTo = topicCanonicalPath(topic.slug, disciplineId)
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
      <div className={`flex items-start gap-1 ${expanded ? 'px-2' : ''}`}>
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
        <Button
          component={Link}
          to={viewTo}
          size="small"
          sx={{ mt: 0.5 }}
        >
          View
        </Button>
        <IconButton
          aria-label={
            expanded
              ? `Hide details for ${topic.name}`
              : `Show details for ${topic.name}`
          }
          aria-expanded={expanded}
          size="small"
          onClick={() => setExpanded((open) => !open)}
          sx={{
            transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.2s',
          }}
        >
          <ExpandMoreIcon fontSize="small" />
        </IconButton>
      </div>
      <Collapse in={expanded}>
        {expanded ? (
          <div className="px-2 pb-2 pt-1">
            <div className="rounded border border-slate-200 bg-slate-50 p-3">
              <TopicSkillDetails topic={topic} />
            </div>
          </div>
        ) : null}
      </Collapse>
    </div>
  )
}
