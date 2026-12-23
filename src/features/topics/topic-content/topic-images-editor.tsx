import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import { markdownReferencesImage } from '@/features/topics/topic-content/markdown-references-image'
import { TopicImageCard } from '@/features/topics/topic-content/topic-image-card'
import type { TopicImage } from '@/features/topics/topic-content/topic-content-types'
import { ApiError } from '@/shared/api/errors'

type TopicImagesEditorProps = {
  /** Current image rows on the content draft. */
  images: TopicImage[]
  /** Markdown used to warn when a removed file is still embedded. */
  markdown: string
  /** True while an upload request is in flight. */
  uploading: boolean
  /**
   * Uploads a file and returns the stored image row.
   * @param file - Image chosen by the admin.
   */
  onUpload: (file: File) => Promise<TopicImage>
  /**
   * Replaces the image list after upload, alt edits, or remove.
   * @param images - Next image rows.
   */
  onChange: (images: TopicImage[]) => void
}

/**
 * Upload, preview, alt-edit, and remove topic images on the content editor.
 * Removing a row updates `content.images` only. The API has no delete-file
 * endpoint yet, so the stored bytes stay on disk.
 * @param props - Image list, markdown, upload handler, and list change handler.
 * @returns The images editor.
 */
export function TopicImagesEditor({
  images,
  markdown,
  uploading,
  onUpload,
  onChange,
}: TopicImagesEditorProps) {
  // Upload or unexpected error shown above the grid.
  const [uploadError, setUploadError] = useState<string | null>(null)

  /**
   * Sends the chosen file, then appends `{ name, alt? }` to the list.
   * @param file - File from the hidden input, if any.
   */
  async function handleFile(file: File | undefined) {
    if (!file) {
      return
    }
    setUploadError(null)
    try {
      // Stored file returned by the upload API.
      const uploaded = await onUpload(file)
      onChange([...images, { name: uploaded.name }])
    } catch (error) {
      setUploadError(
        error instanceof ApiError
          ? error.message
          : 'Unable to upload the image',
      )
    }
  }

  /**
   * Updates alt text for one image.
   * @param name - Stored file name.
   * @param alt - Next alt text.
   */
  function updateAlt(name: string, alt: string) {
    onChange(
      images.map((image) =>
        image.name === name ? { ...image, alt } : image,
      ),
    )
  }

  /**
   * Removes one image from content after a confirm, warning when Markdown still uses it.
   * The stored file is not deleted because the API has no delete endpoint.
   * @param name - Stored file name to drop from the list.
   */
  function removeImage(name: string) {
    // True when the lesson body still embeds or names this file.
    const referenced = markdownReferencesImage(markdown, name)
    // Confirm copy; referenced files get an extra warning.
    const warning = referenced
      ? `${name} is referenced in the markdown. Remove it from content.images anyway? The file stays on the server.`
      : `Remove ${name} from content.images? The file stays on the server.`
    if (!window.confirm(warning)) {
      return
    }
    onChange(images.filter((image) => image.name !== name))
  }

  return (
    <section className="flex flex-col gap-3">
      <Typography variant="h6" component="h2">
        Images
      </Typography>
      <Typography variant="body2" color="text.secondary">
        Upload SVG, PNG, or JPEG. Save content to persist the list. Removing an
        image drops it from content; the API does not yet delete the stored
        file.
      </Typography>
      {uploadError ? <Alert severity="error">{uploadError}</Alert> : null}
      <div>
        <Button variant="outlined" component="label" disabled={uploading}>
          {uploading ? 'Uploading…' : 'Upload image'}
          <input
            hidden
            type="file"
            accept="image/svg+xml,image/png,image/jpeg"
            onChange={(event) => {
              // First selected file, if the picker returned one.
              const file = event.target.files?.[0]
              event.target.value = ''
              void handleFile(file)
            }}
          />
        </Button>
      </div>
      {images.length > 0 ? (
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {images.map((image) => (
            <TopicImageCard
              key={image.name}
              image={image}
              onAltChange={(alt) => updateAlt(image.name, alt)}
              onRemove={() => removeImage(image.name)}
            />
          ))}
        </ul>
      ) : (
        <Typography variant="body2" color="text.secondary">
          No images on this topic yet.
        </Typography>
      )}
    </section>
  )
}
