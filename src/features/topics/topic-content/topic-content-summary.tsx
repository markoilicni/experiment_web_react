import Typography from '@mui/material/Typography'
import { parseTopicContent } from '@/features/topics/topic-content/parse-topic-content'

type TopicContentSummaryProps = {
  /** Raw `Topic.content` JSON from the API. */
  content: unknown
}

/**
 * Shows the short plain-text preview from topic content.
 * @param props - Raw content JSON, which may be null or an older shape.
 * @returns The summary, or a fallback when the lesson is missing.
 */
export function TopicContentSummary({ content }: TopicContentSummaryProps) {
  // Parsed lesson, or null when the JSON is not the documented shape.
  const parsed = parseTopicContent(content)
  // Trimmed summary used when the lesson is present.
  const summary = parsed?.summary.trim() ?? ''

  return (
    <Typography variant="body2" color="text.secondary">
      {summary.length > 0 ? summary : 'No content summary yet.'}
    </Typography>
  )
}
