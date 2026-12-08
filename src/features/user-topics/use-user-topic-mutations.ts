import { useMutation, useQueryClient } from '@tanstack/react-query'
import { setUserTopic } from '@/features/user-topics/user-topics-api'
import { invalidateUserTopics } from '@/features/user-topics/user-topics-keys'
import type { SetUserTopicVariables } from '@/features/user-topics/user-topics-types'

/**
 * Checks or unchecks a topic skill and refreshes that user's skill lists.
 * @returns The set-skill mutation.
 */
export function useSetUserTopic() {
  // Cache used to refresh skill lists after a write.
  const client = useQueryClient()
  return useMutation({
    mutationFn: ({ userId, topicId, input }: SetUserTopicVariables) =>
      setUserTopic(userId, topicId, input),
    onSuccess: (_data, variables) =>
      invalidateUserTopics(client, variables.userId),
  })
}
