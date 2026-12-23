import Typography from '@mui/material/Typography'
import type { TopicResource } from '@/features/topics/topic-content/topic-content-types'

type TopicResourcesListProps = {
  /** Curated links from `content.resources`. */
  resources: readonly TopicResource[]
}

/**
 * Lists primary resources stored beside the lesson Markdown.
 * @param props - The resource rows to show.
 * @returns The resources section, or nothing when the list is empty.
 */
export function TopicResourcesList({ resources }: TopicResourcesListProps) {
  if (resources.length === 0) {
    return null
  }

  return (
    <section className="flex flex-col gap-2">
      <Typography variant="h6" component="h2">
        Resources
      </Typography>
      <ul className="flex flex-col gap-2">
        {resources.map((resource) => (
          <li key={`${resource.title}:${resource.url}`}>
            <a
              href={resource.url}
              rel="noreferrer"
              target="_blank"
              className="text-blue-700 underline"
            >
              {resource.title}
            </a>
            {resource.why ? (
              <Typography variant="body2" color="text.secondary">
                {resource.why}
              </Typography>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  )
}
