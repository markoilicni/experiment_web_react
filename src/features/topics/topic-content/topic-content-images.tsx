import Typography from '@mui/material/Typography'
import { topicAssetUrl } from '@/features/topics/topic-content/topic-asset-url'
import type { TopicImage } from '@/features/topics/topic-content/topic-content-types'

type TopicContentImagesProps = {
  /** Uploaded images from `content.images`. */
  images: readonly TopicImage[]
}

/**
 * Shows uploaded topic images from the content JSON.
 * Markdown may already embed the same files; this gallery still lists them
 * so a missing embed does not hide an uploaded diagram.
 * @param props - Image rows with stored names and optional alt text.
 * @returns The image gallery, or nothing when the list is empty.
 */
export function TopicContentImages({ images }: TopicContentImagesProps) {
  if (images.length === 0) {
    return null
  }

  return (
    <section className="flex flex-col gap-2">
      <Typography variant="h6" component="h2">
        Images
      </Typography>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {images.map((image) => (
          <li key={image.name} className="flex flex-col gap-1">
            <img
              src={topicAssetUrl(image.name)}
              alt={image.alt ?? image.name}
              className="max-h-64 w-full rounded border border-slate-200 object-contain bg-white"
            />
            <Typography variant="caption" color="text.secondary">
              {image.name}
            </Typography>
          </li>
        ))}
      </ul>
    </section>
  )
}
