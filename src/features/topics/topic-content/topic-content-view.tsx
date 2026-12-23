import Typography from '@mui/material/Typography'
import type { ReactNode } from 'react'
import { parseTopicContent } from '@/features/topics/topic-content/parse-topic-content'
import { TopicContentImages } from '@/features/topics/topic-content/topic-content-images'
import { TopicMarkdown } from '@/features/topics/topic-content/topic-markdown'
import { TopicQuizPlaceholder } from '@/features/topics/topic-content/topic-quiz-placeholder'
import { TopicResourcesList } from '@/features/topics/topic-content/topic-resources-list'

type TopicContentViewProps = {
  /** Raw `Topic.content` JSON from the API. */
  content: unknown
  /**
   * Optional quiz slot. When omitted, the placeholder is shown so callers
   * can reserve the space before quizzes exist.
   */
  quizSlot?: ReactNode
}

/**
 * Full topic lesson: Markdown, resources, uploaded images, and a quiz slot.
 * @param props - Raw content JSON and an optional quiz replacement.
 * @returns The lesson view, or a fallback when content cannot be parsed.
 */
export function TopicContentView({ content, quizSlot }: TopicContentViewProps) {
  // Parsed lesson, or null when the JSON is not the documented shape.
  const parsed = parseTopicContent(content)

  if (!parsed) {
    return (
      <div className="flex flex-col gap-3">
        <Typography variant="body2" color="text.secondary">
          No topic content yet.
        </Typography>
        {quizSlot === undefined ? <TopicQuizPlaceholder /> : quizSlot}
      </div>
    )
  }

  // Uploaded images listed on the lesson, if any.
  const images = parsed.images ?? []

  return (
    <div className="flex flex-col gap-4">
      <TopicMarkdown markdown={parsed.markdown} />
      <TopicResourcesList resources={parsed.resources} />
      <TopicContentImages images={images} />
      {quizSlot === undefined ? <TopicQuizPlaceholder /> : quizSlot}
    </div>
  )
}
