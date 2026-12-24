import Alert from '@mui/material/Alert'
import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'
import { useQueries } from '@tanstack/react-query'
import { useMemo, useState } from 'react'
import { useSessionStore } from '@/features/auth/session-store'
import {
  useDisciplineTopicGroupsQuery,
  useTopicExclusionsQuery,
} from '@/features/disciplines/curriculum/use-curriculum-query'
import { listTopics } from '@/features/topics'
import { topicsKeys } from '@/features/topics/topics-keys'
import { useUserDisciplinesQuery } from '@/features/user-disciplines'
import { canWriteUserTopic } from '@/features/user-topics/can-write-user-topic'
import {
  emptySkillTopicFilter,
  isSkillTopicFilterActive,
  skillGroupTopicsForView,
  type SkillTopicFilter,
} from '@/features/user-topics/skill-view/skill-topic-filter'
import { SkillTopicFilters } from '@/features/user-topics/skill-view/skill-topic-filters'
import { TopicGroupSkillPanel } from '@/features/user-topics/skill-view/topic-group-skill-panel'
import { useUserTopicsQuery } from '@/features/user-topics/use-user-topics-query'

type DisciplineSkillAccordionProps = {
  /** Discipline id from `/my/disciplines/:disciplineId`. */
  disciplineId: string
}

/**
 * Skill accordion for one of the signed-in user's disciplines.
 * Lists linked groups (PDP first) and effective topics with checkboxes.
 * @param props - Discipline id from the route.
 * @returns The skill accordion, or loading / error states.
 */
export function DisciplineSkillAccordion({
  disciplineId,
}: DisciplineSkillAccordionProps) {
  // Signed-in person whose skills are shown and edited.
  const sessionUser = useSessionStore((state) => state.user)
  // Subject is always the signed-in user on this home skill route.
  const subjectUserId = sessionUser?.id ?? ''

  // Assignments used to read the lock flag for this discipline.
  const assignmentsQuery = useUserDisciplinesQuery(subjectUserId)
  // Linked topic groups for this discipline (API already sorts PDP first).
  const linksQuery = useDisciplineTopicGroupsQuery(disciplineId)
  // Exclusions that hide topics inside linked groups.
  const exclusionsQuery = useTopicExclusionsQuery(disciplineId)
  // Checked skills already effective in this discipline.
  const skillsQuery = useUserTopicsQuery(subjectUserId, disciplineId)
  // PDP and checked filters; ALL is the default and is not persisted.
  const [filter, setFilter] = useState<SkillTopicFilter>(() =>
    emptySkillTopicFilter(),
  )

  // Assignment row for this discipline, when the user has one.
  const assignment = useMemo(
    () =>
      assignmentsQuery.data?.find((row) => row.disciplineId === disciplineId),
    [assignmentsQuery.data, disciplineId],
  )

  // Topic ids currently checked for the subject in this discipline.
  const checkedTopicIds = useMemo(() => {
    // Ids from the filtered skills list.
    const ids = new Set<string>()
    for (const skill of skillsQuery.data ?? []) {
      ids.add(skill.topicId)
    }
    return ids
  }, [skillsQuery.data])

  // Topic ids excluded for this discipline.
  const excludedTopicIds = useMemo(() => {
    // Ids from the exclusions list.
    const ids = new Set<string>()
    for (const row of exclusionsQuery.data ?? []) {
      ids.add(row.topicId)
    }
    return ids
  }, [exclusionsQuery.data])

  // Linked groups in API order (PDP links first). Empty until the links query loads.
  const links = linksQuery.data ?? []
  // Catalog topics for each linked group, used to hide groups that filters empty.
  const groupTopicQueries = useQueries({
    queries: links.map((link) => ({
      queryKey: topicsKeys.list(link.topicGroupId),
      queryFn: () => listTopics(link.topicGroupId),
    })),
  })

  // True when the UI may write skills for this subject/discipline.
  const canWrite = canWriteUserTopic(
    sessionUser?.role,
    subjectUserId,
    sessionUser?.id,
    assignment?.locked ?? true,
  )

  // True while any required query is still loading.
  const loading =
    assignmentsQuery.isLoading ||
    linksQuery.isLoading ||
    exclusionsQuery.isLoading ||
    skillsQuery.isLoading

  // First hard failure among the required queries.
  const error =
    assignmentsQuery.error ??
    linksQuery.error ??
    exclusionsQuery.error ??
    skillsQuery.error

  if (!sessionUser) {
    return null
  }

  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <CircularProgress />
      </div>
    )
  }

  if (error) {
    return (
      <Typography component="p" color="error">
        {error instanceof Error ? error.message : 'Failed to load skills'}
      </Typography>
    )
  }

  if (!assignment) {
    return (
      <Alert severity="info">
        This discipline is not associated with your account.
      </Alert>
    )
  }

  // True when PDP, CHECKED, or NOT CHECKED is narrowing the accordion.
  const filterActive = isSkillTopicFilterActive(filter)
  // True while any linked group's topics are still loading.
  const groupTopicsLoading = groupTopicQueries.some((query) => query.isLoading)
  // Groups that still have at least one topic after the active filters.
  const visibleLinks = links.filter((link, index) => {
    if (!filterActive) {
      return true
    }
    // Query result for this linked group.
    const query = groupTopicQueries[index]
    if (query == null || query.isLoading || query.isError) {
      return true
    }
    return (
      skillGroupTopicsForView(
        query.data ?? [],
        link,
        excludedTopicIds,
        filter,
        checkedTopicIds,
      ).length > 0
    )
  })
  // True when filters hid every loaded group.
  const noFilterMatches =
    filterActive && !groupTopicsLoading && visibleLinks.length === 0

  return (
    <div className="flex flex-col gap-3">
      {assignment.locked && !canWrite ? (
        <Alert severity="info">
          This discipline is locked. You can view skills but not change them.
        </Alert>
      ) : null}
      {links.length === 0 ? (
        <Typography variant="body2" color="text.secondary">
          No topic groups are linked to this discipline yet.
        </Typography>
      ) : (
        <>
          <SkillTopicFilters value={filter} onChange={setFilter} />
          {noFilterMatches ? (
            <Typography variant="body2" color="text.secondary">
              No topics match these filters.
            </Typography>
          ) : (
            <div className="flex flex-col border-y border-slate-200">
              {visibleLinks.map((link) => (
                <TopicGroupSkillPanel
                  key={link.id}
                  disciplineId={disciplineId}
                  link={link}
                  excludedTopicIds={excludedTopicIds}
                  checkedTopicIds={checkedTopicIds}
                  subjectUserId={subjectUserId}
                  canWrite={canWrite}
                  filter={filter}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}
