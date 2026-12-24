import { useState } from 'react'
import {
  readSkillExpanded,
  writeSkillExpanded,
  type SkillExpandKind,
} from '@/features/user-topics/skill-view/skill-expand-session'

/**
 * Open state for one skill group or topic, restored from this tab's session.
 * @param disciplineId - Discipline whose skill accordion is open.
 * @param kind - Whether `id` is a topic group or a topic.
 * @param id - Topic group id or topic id.
 * @returns The open flag and a setter that also writes sessionStorage.
 */
export function useSkillExpandFlag(
  disciplineId: string,
  kind: SkillExpandKind,
  id: string,
): [boolean, (nextExpanded: boolean) => void] {
  // Restored from sessionStorage so returning to the page keeps the accordion open.
  const [expanded, setExpanded] = useState(() =>
    readSkillExpanded(disciplineId, kind, id),
  )

  /**
   * Updates React state and the tab session together.
   * @param nextExpanded - Desired open state.
   */
  function setSkillExpanded(nextExpanded: boolean): void {
    setExpanded(nextExpanded)
    writeSkillExpanded(disciplineId, kind, id, nextExpanded)
  }

  return [expanded, setSkillExpanded]
}
