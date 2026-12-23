import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'
import { Link, useNavigate, useParams } from 'react-router'
import { useSessionStore } from '@/features/auth/session-store'
import { EditTopicContentForm } from '@/features/topics/edit-topic-content/edit-topic-content-form'
import { topicContentDraft } from '@/features/topics/topic-content/topic-content-draft'
import { canWriteTopicContent } from '@/features/topics/topic-content-permissions'
import {
  useTopicQuery,
  useUpdateTopic,
  useUploadTopicImage,
} from '@/features/topics'

/**
 * Dedicated admin page for editing one topic's `content` JSON.
 * No comments are shown on this path.
 * @returns The `/topic-groups/:topicGroupId/topics/:topicId/content` screen.
 */
export function TopicContentEditPage() {
  // Group id and topic id from the admin content route.
  const { topicGroupId = '', topicId = '' } = useParams()
  // Sends the browser back to the group's topics admin list.
  const navigate = useNavigate()
  // Role used for the content-write gate.
  const role = useSessionStore((state) => state.user?.role)
  // SUPER and PDP may save lesson content.
  const allowed = canWriteTopicContent(role)
  // Topic loaded by id so the editor has the latest content JSON.
  const topicQuery = useTopicQuery(topicId)
  // Patches `{ content }` and refreshes catalog caches.
  const mutation = useUpdateTopic(topicGroupId)
  // Uploads a file; the editor then adds `{ name }` to content.images.
  const uploadMutation = useUploadTopicImage()

  if (!allowed) {
    return (
      <Typography component="p" color="error">
        You cannot edit topic content.
      </Typography>
    )
  }

  if (topicQuery.isLoading) {
    return (
      <div className="flex justify-center py-8">
        <CircularProgress />
      </div>
    )
  }

  if (topicQuery.isError || !topicQuery.data) {
    return (
      <Typography component="p" color="error">
        {topicQuery.error instanceof Error
          ? topicQuery.error.message
          : 'Topic not found'}
      </Typography>
    )
  }

  // Loaded topic for the heading and editor draft.
  const topic = topicQuery.data
  // Editor draft, including images that must survive save.
  const draft = topicContentDraft(topic.content)
  // Admin list path for this group.
  const listPath = `/topic-groups/${topicGroupId}/topics`

  return (
    <div className="flex flex-col gap-4">
      <Typography
        variant="body2"
        component={Link}
        to={listPath}
        sx={{ color: 'text.secondary', textDecoration: 'none' }}
      >
        ← Topics
      </Typography>
      <Typography variant="h4" component="h1">
        Edit content: {topic.name}
      </Typography>
      <EditTopicContentForm
        key={topic.id}
        draft={draft}
        uploading={uploadMutation.isPending}
        onCancel={() => navigate(listPath)}
        onSaved={() => navigate(listPath)}
        onUpload={async (file) => {
          // Stored file from POST /topics/:id/images.
          const uploaded = await uploadMutation.mutateAsync({
            topicId: topic.id,
            file,
          })
          return { name: uploaded.name }
        }}
        onSubmit={async (content) => {
          await mutation.mutateAsync({
            id: topic.id,
            input: { content },
          })
        }}
      />
    </div>
  )
}
