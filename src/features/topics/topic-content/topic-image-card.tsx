import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { topicAssetUrl } from '@/features/topics/topic-content/topic-asset-url'
import type { TopicImage } from '@/features/topics/topic-content/topic-content-types'

type TopicImageCardProps = {
  /** Image row shown in the admin grid. */
  image: TopicImage
  /**
   * Called when the optional alt text changes.
   * @param alt - Next alt text.
   */
  onAltChange: (alt: string) => void
  /** Removes this image from `content.images`. */
  onRemove: () => void
}

/**
 * One uploaded topic image: preview, file name, alt field, and remove.
 * @param props - Image row and edit handlers.
 * @returns The image card.
 */
export function TopicImageCard({
  image,
  onAltChange,
  onRemove,
}: TopicImageCardProps) {
  return (
    <li className="flex flex-col gap-2 rounded border border-slate-200 p-3">
      <img
        src={topicAssetUrl(image.name)}
        alt={image.alt ?? image.name}
        className="max-h-40 w-full rounded object-contain bg-white"
      />
      <Typography variant="caption" color="text.secondary">
        {image.name}
      </Typography>
      <TextField
        label="Alt text"
        value={image.alt ?? ''}
        helperText="Optional"
        onChange={(event) => onAltChange(event.target.value)}
      />
      <div className="flex justify-end">
        <Button color="error" onClick={onRemove}>
          Remove image
        </Button>
      </div>
    </li>
  )
}
