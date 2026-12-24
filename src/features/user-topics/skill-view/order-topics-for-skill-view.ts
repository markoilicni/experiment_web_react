/** Topic fields used when ordering a skill accordion group. */
export type SkillViewOrderTopic = {
  isPdp: boolean
  level: number
}

/**
 * Orders skill-view topics with PDP topics first, then lower levels first.
 * Relative order is kept when PDP flag and level both match.
 * @param topics - Effective topics in one group.
 * @returns A new array in skill-view reading order.
 */
export function orderTopicsForSkillView<T extends SkillViewOrderTopic>(
  topics: readonly T[],
): T[] {
  return [...topics].sort((left, right) => {
    if (left.isPdp !== right.isPdp) {
      return left.isPdp ? -1 : 1
    }
    return left.level - right.level
  })
}
