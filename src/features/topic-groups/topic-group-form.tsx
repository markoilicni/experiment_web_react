import { zodResolver } from '@hookform/resolvers/zod'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import {
  topicGroupSchema,
  type TopicGroupFormValues,
} from '@/features/topic-groups/topic-group-schema'
import { ApiError } from '@/shared/api/errors'

type TopicGroupFormProps = {
  /** Starting field values. */
  defaultValues: TopicGroupFormValues
  /** Closes the host dialog without saving. */
  onClose: () => void
  /**
   * Saves the form. Rejects with an error the form can show.
   * @param values - Name and description from the fields.
   */
  onSubmit: (values: TopicGroupFormValues) => Promise<void>
  /** Idle label on the primary button. */
  submitLabel: string
  /** Pending label on the primary button. */
  pendingLabel: string
}

/**
 * Shared name and description fields for create and edit topic groups.
 * There is no `isPdp` field on the shared catalog form.
 * @param props - Defaults, close handler, and submit callback.
 * @returns The form controls.
 */
export function TopicGroupForm({
  defaultValues,
  onClose,
  onSubmit,
  submitLabel,
  pendingLabel,
}: TopicGroupFormProps) {
  // API or unexpected error shown above the fields.
  const [formError, setFormError] = useState<string | null>(null)
  // True while the parent mutation is running.
  const [pending, setPending] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TopicGroupFormValues>({
    resolver: zodResolver(topicGroupSchema),
    defaultValues,
  })

  /**
   * Validates, then runs the parent save and maps failures into the alert.
   * @param values - Values that passed the schema.
   */
  async function onValid(values: TopicGroupFormValues) {
    setFormError(null)
    setPending(true)
    try {
      await onSubmit(values)
    } catch (error) {
      setFormError(
        error instanceof ApiError
          ? error.message
          : 'Unable to save the topic group',
      )
    } finally {
      setPending(false)
    }
  }

  return (
    <form
      className="flex flex-col gap-4 pt-1"
      onSubmit={handleSubmit((values) => void onValid(values))}
      noValidate
    >
      {formError ? <Alert severity="error">{formError}</Alert> : null}
      <TextField
        label="Name"
        error={Boolean(errors.name)}
        helperText={errors.name?.message}
        slotProps={{ htmlInput: register('name') }}
      />
      <TextField
        label="Description"
        multiline
        minRows={3}
        error={Boolean(errors.description)}
        helperText={errors.description?.message ?? 'Optional'}
        slotProps={{ htmlInput: register('description') }}
      />
      <div className="flex justify-end gap-2">
        <Button type="button" onClick={onClose} disabled={pending}>
          Cancel
        </Button>
        <Button type="submit" variant="contained" disabled={pending}>
          {pending ? pendingLabel : submitLabel}
        </Button>
      </div>
    </form>
  )
}
