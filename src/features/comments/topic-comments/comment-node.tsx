import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import {
  canDeleteComment,
  canEditOwnComment,
} from '@/features/comments/comment-permissions'
import { CommentComposer } from '@/features/comments/topic-comments/comment-composer'
import { CommentEditForm } from '@/features/comments/topic-comments/comment-edit-form'
import {
  useCreateComment,
  useUpdateComment,
} from '@/features/comments/use-comment-mutations'
import type {
  Comment,
  CommentTreeNode,
} from '@/features/comments/comments-types'
import type { Role } from '@/shared/auth/types'

type CommentNodeProps = {
  /** Comment and nested replies to render. */
  node: CommentTreeNode
  /** Nesting depth for indentation (0 = top-level). */
  depth: number
  /** Signed-in user id. */
  sessionUserId: string | undefined
  /** Signed-in role. */
  role: Role | undefined
  /**
   * Opens the delete confirmation for a comment.
   * @param comment - Comment selected for delete.
   */
  onRequestDelete: (comment: Comment) => void
}

/**
 * One comment in the thread with reply/edit/delete actions and nested replies.
 * @param props - Node, session identity, and delete handler.
 * @returns The comment block.
 */
export function CommentNode({
  node,
  depth,
  sessionUserId,
  role,
  onRequestDelete,
}: CommentNodeProps) {
  // Whether the inline edit form is open.
  const [editing, setEditing] = useState(false)
  // Whether the reply composer is open.
  const [replying, setReplying] = useState(false)
  // Creates a reply under this comment.
  const createMutation = useCreateComment()
  // Updates this comment's body.
  const updateMutation = useUpdateComment()

  // True when this node still has nested replies in the visible tree.
  const hasReplies = node.replies.length > 0
  // True when the signed-in user authored this comment.
  const canEdit = canEditOwnComment(sessionUserId, node.authorId)
  // True when delete should be offered for this role and reply state.
  const canDelete = canDeleteComment(
    role,
    sessionUserId,
    node.authorId,
    hasReplies,
  )

  return (
    <div
      className="flex flex-col gap-2 border-t border-slate-200 pt-3"
      style={{ marginLeft: depth === 0 ? 0 : 16 }}
    >
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <Typography component="span" variant="subtitle2">
          {node.author.name}
        </Typography>
        <Typography component="span" variant="caption" color="text.secondary">
          @{node.author.username}
        </Typography>
      </div>
      {editing ? (
        <CommentEditForm
          initialBody={node.body}
          onCancel={() => setEditing(false)}
          onSubmit={async (body) => {
            await updateMutation.mutateAsync({
              id: node.id,
              input: { body },
              entityType: node.entityType,
              entityId: node.entityId,
            })
            setEditing(false)
          }}
        />
      ) : (
        <Typography component="p" variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
          {node.body}
        </Typography>
      )}
      {!editing ? (
        <div className="flex flex-wrap gap-1">
          <Button
            size="small"
            onClick={() => {
              setReplying(true)
              setEditing(false)
            }}
          >
            Reply
          </Button>
          {canEdit ? (
            <Button
              size="small"
              onClick={() => {
                setEditing(true)
                setReplying(false)
              }}
            >
              Edit
            </Button>
          ) : null}
          {canDelete ? (
            <Button
              size="small"
              color="error"
              onClick={() => onRequestDelete(node)}
            >
              Delete
            </Button>
          ) : null}
        </div>
      ) : null}
      {replying ? (
        <CommentComposer
          submitLabel="Reply"
          onCancel={() => setReplying(false)}
          onSubmit={async (body) => {
            await createMutation.mutateAsync({
              entityType: node.entityType,
              entityId: node.entityId,
              body,
              parentCommentId: node.id,
            })
            setReplying(false)
          }}
        />
      ) : null}
      {node.replies.map((reply) => (
        <CommentNode
          key={reply.id}
          node={reply}
          depth={depth + 1}
          sessionUserId={sessionUserId}
          role={role}
          onRequestDelete={onRequestDelete}
        />
      ))}
    </div>
  )
}