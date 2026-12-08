import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'
import { useMemo, useState } from 'react'
import { useSessionStore } from '@/features/auth/session-store'
import { buildCommentTree } from '@/features/comments/build-comment-tree'
import { canAdminDeleteComments } from '@/features/comments/comment-permissions'
import { CommentComposer } from '@/features/comments/topic-comments/comment-composer'
import { CommentNode } from '@/features/comments/topic-comments/comment-node'
import { DeleteCommentDialog } from '@/features/comments/topic-comments/delete-comment-dialog'
import { useCreateComment } from '@/features/comments/use-comment-mutations'
import { useCommentsQuery } from '@/features/comments/use-comments-query'
import type { Comment } from '@/features/comments/comments-types'

type TopicCommentsThreadProps = {
  /** Topic id whose comments are listed. */
  topicId: string
}

/**
 * Threaded comments for one topic: list, compose, reply, edit own, delete.
 * Soft-deleted comments are omitted by the API and do not show placeholders.
 * @param props - Topic id from the admin view dialog.
 * @returns The comments section.
 */
export function TopicCommentsThread({ topicId }: TopicCommentsThreadProps) {
  // Signed-in identity for edit/delete gates.
  const sessionUser = useSessionStore((state) => state.user)
  // Flat comment list for this topic.
  const commentsQuery = useCommentsQuery('TOPIC', topicId)
  // Posts a new top-level comment.
  const createMutation = useCreateComment()
  // Comment selected in the delete confirmation dialog.
  const [deleted, setDeleted] = useState<Comment | null>(null)

  // Nested forest for rendering.
  const tree = useMemo(
    () => buildCommentTree(commentsQuery.data ?? []),
    [commentsQuery.data],
  )

  // True when the delete confirm should warn about hiding a subtree.
  const adminDelete = canAdminDeleteComments(sessionUser?.role)

  if (commentsQuery.isLoading) {
    return (
      <div className="flex justify-center py-4">
        <CircularProgress size={24} />
      </div>
    )
  }

  if (commentsQuery.isError) {
    return (
      <Typography component="p" color="error" variant="body2">
        {commentsQuery.error instanceof Error
          ? commentsQuery.error.message
          : 'Failed to load comments'}
      </Typography>
    )
  }

  return (
    <section className="flex flex-col gap-3 pt-2">
      <Typography variant="h6" component="h3">
        Comments
      </Typography>
      <CommentComposer
        submitLabel="Post comment"
        onSubmit={async (body) => {
          await createMutation.mutateAsync({
            entityType: 'TOPIC',
            entityId: topicId,
            body,
          })
        }}
      />
      {tree.length === 0 ? (
        <Typography variant="body2" color="text.secondary">
          No comments yet.
        </Typography>
      ) : (
        <div className="flex flex-col gap-1">
          {tree.map((node) => (
            <CommentNode
              key={node.id}
              node={node}
              depth={0}
              sessionUserId={sessionUser?.id}
              role={sessionUser?.role}
              onRequestDelete={setDeleted}
            />
          ))}
        </div>
      )}
      <DeleteCommentDialog
        comment={deleted}
        adminDelete={adminDelete}
        onClose={() => setDeleted(null)}
      />
    </section>
  )
}
