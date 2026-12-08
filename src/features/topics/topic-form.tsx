import { zodResolver } from '@hookform/resolvers/zod'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import {
  topicSchema,
  type TopicFormValues,
} from '@/features/topics/topic-schema'
import { ApiError } from '@/shared/api/errors'

/** Selectable topic difficulty levels accepted by the API. */
const TOPIC_LEVELS = [1, 2, 3, 4, 5, 6, 7] as const

type TopicFormProps = {
  /** Starting field values. */
  defaultValues: TopicFormValues
  /** Closes the host dialog without saving. */
  onClose: () => void
  /**
   * Saves the form. Rejects with an error the form can show.
   * @param values - Name, description, level, and isPdp from the fields.
   */
  onSubmit: (values: TopicFormValues) => Promise<void>
  /** Idle label on the primary button. */
  submitLabel: string
  /** Pending label on the primary button. */
  pendingLabel: string
}

/**
 * Shared name, description, level, and isPdp fields for create and edit topics.
 * Content JSON is out of scope for this form.
 * @param props - Defaults, close handler, and submit callback.
 * @returns The form controls.
 */
export function TopicForm({
  defaultValues,
  onClose,
  onSubmit,
  submitLabel,
  pendingLabel,
}: TopicFormProps) {
  // API or unexpected error shown above the fields.
  const [formError, setFormError] = useState<string | null>(null)
  // True while the parent mutation is running.
  const [pending, setPending] = useState(false)
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TopicFormValues>({
    resolver: zodResolver(topicSchema),
    defaultValues,
  })

  /**
   * Validates, then runs the parent save and maps failures into the alert.
   * @param values - Values that passed the schema.
   */
  async function onValid(values: TopicFormValues) {
    setFormError(null)
    setPending(true)
    try {
      await onSubmit(values)
    } catch (error) {
      setFormError(
        error instanceof ApiError
          ? error.message
          : 'Unable to save the topic',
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
      <Controller
        name="level"
        control={control}
        render={({ field }) => (
          <TextField
            select
            label="Level"
            error={Boolean(errors.level)}
            helperText={errors.level?.message ?? 'Required, 1–7'}
            value={field.value === undefined ? '' : field.value}
            onChange={(event) => field.onChange(Number(event.target.value))}
            onBlur={field.onBlur}
            inputRef={field.ref}
          >
            {TOPIC_LEVELS.map((level) => (
              <MenuItem key={level} value={level}>
                {level}
              </MenuItem>
            ))}
          </TextField>
        )}
      />
      <Controller
        name="isPdp"
        control={control}
        render={({ field }) => (
          <FormControlLabel
            control={
              <Checkbox
                checked={field.value}
                onChange={(event) => field.onChange(event.target.checked)}
              />
            }
            label="PDP topic"
          />
        )}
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
