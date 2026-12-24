import Accordion from '@mui/material/Accordion'
import AccordionDetails from '@mui/material/AccordionDetails'
import AccordionSummary from '@mui/material/AccordionSummary'
import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import { useQuery } from '@tanstack/react-query'
import type { DisciplineTopicGroupLink } from '@/features/disciplines/curriculum/curriculum-types'
import { listTopics } from '@/features/topics'
import { topicsKeys } from '@/features/topics/topics-keys'
import {
  isSkillTopicFilterActive,
  skillGroupTopicsForView,
  type SkillTopicFilter,
} from '@/features/user-topics/skill-view/skill-topic-filter'
import { TopicSkillRow } from '@/features/user-topics/skill-view/topic-skill-row'
import { useSkillExpandFlag } from '@/features/user-topics/skill-view/use-skill-expand-flag'
import { useSetUserTopic } from '@/features/user-topics/use-user-topic-mutations'

type TopicGroupSkillPanelProps = {
  /** Discipline whose skill page opened this accordion. */
  disciplineId: string
  /** Curriculum link for this accordion section (PDP links sort first upstream). */
  link: DisciplineTopicGroupLink
  /** Topic ids excluded for this discipline. */
  excludedTopicIds: ReadonlySet<string>
  /** Topic ids the subject currently has checked. */
  checkedTopicIds: ReadonlySet<string>
  /** Subject user whose skills are edited. */
  subjectUserId: string
  /** True when checkboxes accept writes. */
  canWrite: boolean
  /** PDP and checked filters applied to topics in this group. */
  filter: SkillTopicFilter
}

/**
 * Accordion section for one linked topic group and its effective topics.
 * @param props - Discipline id, link, exclusions, skill state, write gate, and filters.
 * @returns One accordion panel, or null when filters hide every topic.
 */
export function TopicGroupSkillPanel({
  disciplineId,
  link,
  excludedTopicIds,
  checkedTopicIds,
  subjectUserId,
  canWrite,
  filter,
}: TopicGroupSkillPanelProps) {
  // Loads catalog topics for this group when the panel can expand.
  const topicsQuery = useQuery({
    queryKey: topicsKeys.list(link.topicGroupId),
    queryFn: () => listTopics(link.topicGroupId),
  })
  // Writes check / uncheck for the subject.
  const setSkill = useSetUserTopic()
  // True while this group panel is open, restored from this tab's session.
  const [expanded, setExpanded] = useSkillExpandFlag(
    disciplineId,
    'group',
    link.topicGroupId,
  )

  // Topics that pass the curriculum, skill-view order, and the active filters.
  const visibleTopics = skillGroupTopicsForView(
    topicsQuery.data ?? [],
    link,
    excludedTopicIds,
    filter,
    checkedTopicIds,
  )
  // True when a filter is on and this loaded group has nothing left to show.
  const hiddenByFilter =
    isSkillTopicFilterActive(filter) &&
    !topicsQuery.isLoading &&
    !topicsQuery.isError &&
    visibleTopics.length === 0

  if (hiddenByFilter) {
    return null
  }

  return (
    <Accordion
      disableGutters
      elevation={0}
      square
      expanded={expanded}
      onChange={(_event, nextExpanded) => setExpanded(nextExpanded)}
    >
      <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        sx={{ bgcolor: expanded ? '#f1f5f9' : 'transparent' }}
      >
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <Typography
            component="span"
            variant="subtitle1"
            sx={{ fontWeight: expanded ? 700 : 400 }}
          >
            {link.topicGroup.name}
          </Typography>
          {link.isPdp ? (
            <Typography component="span" variant="body2" color="text.secondary">
              PDP
            </Typography>
          ) : null}
          {link.maxLevel != null ? (
            <Typography component="span" variant="body2" color="text.secondary">
              Max level {link.maxLevel}
            </Typography>
          ) : null}
        </div>
      </AccordionSummary>
      <AccordionDetails
        sx={{
          bgcolor: expanded ? '#f1f5f9' : 'transparent',
          p: expanded ? 1.5 : 2,
        }}
      >
        <div
          className={
            expanded
              ? 'rounded border border-slate-200 bg-slate-50 p-3'
              : undefined
          }
        >
          {topicsQuery.isLoading ? (
            <div className="flex justify-center py-3">
              <CircularProgress size={24} />
            </div>
          ) : null}
          {topicsQuery.isError ? (
            <Typography component="p" color="error" variant="body2">
              {topicsQuery.error instanceof Error
                ? topicsQuery.error.message
                : 'Failed to load topics'}
            </Typography>
          ) : null}
          {!topicsQuery.isLoading && visibleTopics.length === 0 ? (
            <Typography variant="body2" color="text.secondary">
              No effective topics in this group.
            </Typography>
          ) : null}
          {visibleTopics.map((topic) => (
            <TopicSkillRow
              key={topic.id}
              topic={topic}
              disciplineId={disciplineId}
              checked={checkedTopicIds.has(topic.id)}
              canWrite={canWrite}
              pending={
                setSkill.isPending && setSkill.variables?.topicId === topic.id
              }
              onCheckedChange={(nextChecked) => {
                setSkill.mutate({
                  userId: subjectUserId,
                  topicId: topic.id,
                  input: { checked: nextChecked },
                })
              }}
            />
          ))}
        </div>
      </AccordionDetails>
    </Accordion>
  )
}
