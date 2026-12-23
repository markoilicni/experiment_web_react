import { zodResolver } from '@hookform/resolvers/zod'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { TopicMarkdownEditor } from '@/features/topics/topic-content/topic-markdown-editor'
import { TopicResourcesEditor } from '@/features/topics/topic-content/topic-resources-editor'
import {
  topicContentEditorSchema,
  type TopicContentEditorValues,
} from '@/features/topics/topic-content/topic-content-schema'
import type { TopicContent } from '@/features/topics/topic-content/topic-content-types'
import { toTopicContentPayload } from '@/features/topics/topic-content/topic-content-draft'
import { ApiError } from '@/shared/api/errors'

type EditTopicContentFormProps = {
  /** Starting lesson, including any images to persist on save. */
  draft: TopicContent
  /** Called after a successful save so the page can navigate away. */
  onSaved: () => void
  /** Called when the user cancels without saving. */
  onCancel: () => void
  /**
   * Persists the content payload.
   * @param content - Documented lesson JSON, including preserved images.
   */
  onSubmit: (content: TopicContent) => Promise<void>
}

/**
 * Admin form for summary, markdown, and resources.
 * Existing `content.images` stay on the draft and are sent with the save.
 * @param props - Draft, save handler, and navigation callbacks.
 * @returns The content editor form.
 */
export function EditTopicContentForm({
  draft,
  onSaved,
  onCancel,
  onSubmit,
}: EditTopicContentFormProps) {
  // API or unexpected error shown above the fields.
  const [formError, setFormError] = useState<string | null>(null)
  // True while the parent mutation is running.
  const [pending, setPending] = useState(false)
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

  /**
   * Validates, then saves content while keeping draft images.
   * @param values - Values that passed the schema.
   */
  async function onValid(values: TopicContentEditorValues) {
    setFormError(null)
    setPending(true)
    try {
      await onSubmit(
        toTopicContentPayload({
          ...values,
          images: draft.images,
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
      {draft.images && draft.images.length > 0 ? (
        <Alert severity="info">
          {draft.images.length} uploaded image
          {draft.images.length === 1 ? '' : 's'} will be kept when you save.
        </Alert>
      ) : null}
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
