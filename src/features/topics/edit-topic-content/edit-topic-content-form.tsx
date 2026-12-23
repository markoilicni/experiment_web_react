import { zodResolver } from '@hookform/resolvers/zod'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import { useState } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { TopicImagesEditor } from '@/features/topics/topic-content/topic-images-editor'
import { TopicMarkdownEditor } from '@/features/topics/topic-content/topic-markdown-editor'
import { TopicResourcesEditor } from '@/features/topics/topic-content/topic-resources-editor'
import {
  topicContentEditorSchema,
  type TopicContentEditorValues,
} from '@/features/topics/topic-content/topic-content-schema'
import type {
  TopicContent,
  TopicImage,
} from '@/features/topics/topic-content/topic-content-types'
import { toTopicContentPayload } from '@/features/topics/topic-content/topic-content-draft'
import { ApiError } from '@/shared/api/errors'

type EditTopicContentFormProps = {
  /** Starting lesson, including any images to persist on save. */
  draft: TopicContent
  /** True while an image upload is in flight. */
  uploading: boolean
  /** Called after a successful save so the page can navigate away. */
  onSaved: () => void
  /** Called when the user cancels without saving. */
  onCancel: () => void
  /**
   * Uploads one image file for this topic.
   * @param file - Image chosen in the images editor.
   */
  onUpload: (file: File) => Promise<TopicImage>
  /**
   * Persists the content payload.
   * @param content - Documented lesson JSON, including the current images list.
   */
  onSubmit: (content: TopicContent) => Promise<void>
}

/**
 * Admin form for summary, markdown, resources, and images.
 * Image rows stay in local state and are sent with the content save.
 * @param props - Draft, upload handler, save handler, and navigation callbacks.
 * @returns The content editor form.
 */
export function EditTopicContentForm({
  draft,
  uploading,
  onSaved,
  onCancel,
  onUpload,
  onSubmit,
}: EditTopicContentFormProps) {
  // API or unexpected error shown above the fields.
  const [formError, setFormError] = useState<string | null>(null)
  // True while the parent mutation is running.
  const [pending, setPending] = useState(false)
  // Image rows edited on this form and saved with content.
  const [images, setImages] = useState<TopicImage[]>(draft.images ?? [])
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TopicContentEditorValues>({
    resolver: zodResolver(topicContentEditorSchema),
    defaultValues: {
      summary: draft.summary,
      markdown: draft.markdown,
      resources: draft.resources.map((resource) => ({
        title: resource.title,
        url: resource.url,
        why: resource.why ?? '',
      })),
    },
  })
  // Current markdown, used to warn when a removed image is still embedded.
  const markdown = useWatch({ control, name: 'markdown' })

  /**
   * Validates, then saves content with the current images list.
   * @param values - Values that passed the schema.
   */
  async function onValid(values: TopicContentEditorValues) {
    setFormError(null)
    setPending(true)
    try {
      await onSubmit(
        toTopicContentPayload({
          ...values,
          images,
        }),
      )
      onSaved()
    } catch (error) {
      setFormError(
        error instanceof ApiError
          ? error.message
          : 'Unable to save topic content',
      )
    } finally {
      setPending(false)
    }
  }

  // Per-row resource errors from React Hook Form.
  const resourceErrors = Array.isArray(errors.resources)
    ? errors.resources.map((row) =>
        row
          ? {
              title: row.title?.message,
              url: row.url?.message,
            }
          : undefined,
      )
    : undefined

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={handleSubmit((values) => void onValid(values))}
      noValidate
    >
      {formError ? <Alert severity="error">{formError}</Alert> : null}
      <TextField
        label="Summary"
        multiline
        minRows={2}
        error={Boolean(errors.summary)}
        helperText={
          errors.summary?.message ??
          'Short plain-text preview, no Markdown'
        }
        slotProps={{ htmlInput: register('summary') }}
      />
      <Controller
        name="markdown"
        control={control}
        render={({ field }) => (
          <TopicMarkdownEditor
            value={field.value}
            error={errors.markdown?.message}
            onChange={field.onChange}
          />
        )}
      />
      <Controller
        name="resources"
        control={control}
        render={({ field }) => (
          <TopicResourcesEditor
            resources={field.value}
            errors={resourceErrors}
            onChange={field.onChange}
          />
        )}
      />
      <TopicImagesEditor
        images={images}
        markdown={markdown}
        uploading={uploading}
        onUpload={onUpload}
        onChange={setImages}
      />
      <div className="flex justify-end gap-2">
        <Button type="button" onClick={onCancel} disabled={pending}>
          Cancel
        </Button>
        <Button type="submit" variant="contained" disabled={pending}>
          {pending ? 'Saving…' : 'Save content'}
        </Button>
      </div>
    </form>
  )
}
