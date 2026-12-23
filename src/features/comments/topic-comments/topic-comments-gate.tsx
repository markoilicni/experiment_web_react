import Typography from '@mui/material/Typography'
import { Link } from 'react-router'
import { useSessionStore } from '@/features/auth/session-store'
import { canReadTopicComments } from '@/features/comments/can-read-topic-comments'
import { TopicCommentsThread } from '@/features/comments/topic-comments/topic-comments-thread'

type TopicCommentsGateProps = {
  /** Topic id whose comments are listed when the visitor is signed in. */
  topicId: string
}

/**
 * Shows the comments thread only for a signed-in user.
 * Public catalog pages stay readable; posting still requires login.
 * @param props - Topic id from the canonical page.
 * @returns The thread, or a sign-in prompt.
 */
export function TopicCommentsGate({ topicId }: TopicCommentsGateProps) {
  // Signed-in person, or null when the catalog page is viewed anonymously.
  const user = useSessionStore((state) => state.user)

  if (!canReadTopicComments(user)) {
    return (
      <section className="flex flex-col gap-2 pt-2">
        <Typography variant="h6" component="h3">
          Comments
        </Typography>
        <Typography variant="body2" color="text.secondary">
          <Link to="/login">Sign in</Link> to read and post comments.
        </Typography>
      </section>
    )
  }

  return <TopicCommentsThread topicId={topicId} />
}
