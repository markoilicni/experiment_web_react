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
  linkTopicGroupSchema,
  type LinkTopicGroupFormValues,
} from '@/features/disciplines/curriculum/link-topic-group-schema'
import type { TopicGroup } from '@/features/topic-groups'
import { ApiError } from '@/shared/api/errors'

type LinkTopicGroupFormProps = {
  /** Starting field values. */
  defaultValues: LinkTopicGroupFormValues
  /** Catalog groups the caller may pick. Empty when editing an existing link. */
  topicGroupOptions: readonly TopicGroup[]
  /** True when the topic group is fixed (edit link). */
  lockTopicGroup?: boolean
  /** Closes the host dialog without saving. */
  onClose: () => void
  /**
   * Saves the form. Rejects with an error the form can show.
   * @param values - Validated link fields.
   */
  onSubmit: (values: LinkTopicGroupFormValues) => Promise<void>
  /** Idle label on the primary button. */
  submitLabel: string
  /** Pending label on the primary button. */
  pendingLabel: string
}

/**
 * Form for linking a catalog group or editing maxLevel / isPdp.
 * @param props - Defaults, options, and submit callback.
 * @returns The form controls.
 */
export function LinkTopicGroupForm({
  defaultValues,
  topicGroupOptions,
  lockTopicGroup = false,
  onClose,
  onSubmit,
  submitLabel,
  pendingLabel,
}: LinkTopicGroupFormProps) {
  // API or unexpected error shown above the fields.
  const [formError, setFormError] = useState<string | null>(null)
  // True while the parent mutation is running.
  const [pending, setPending] = useState(false)
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LinkTopicGroupFormValues>({
    resolver: zodResolver(linkTopicGroupSchema),
    defaultValues,
  })

  /**
   * Validates, then runs the parent save and maps failures into the alert.
   * @param values - Values that passed the schema.
   */
  async function onValid(values: LinkTopicGroupFormValues) {
    setFormError(null)
    setPending(true)
    try {
      await onSubmit(values)
    } catch (error) {
      setFormError(
        error instanceof ApiError
          ? error.message
          : 'Unable to save the curriculum link',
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
      {lockTopicGroup ? (
        <TextField
          label="Topic group"
          value={
            topicGroupOptions.find(
              (group) => group.id === defaultValues.topicGroupId,
            )?.name ?? defaultValues.topicGroupId
          }
          slotProps={{ input: { readOnly: true } }}
        />
      ) : (
        <Controller
          name="topicGroupId"
          control={control}
          render={({ field }) => (
            <TextField
              select
              label="Topic group"
              error={Boolean(errors.topicGroupId)}
              helperText={errors.topicGroupId?.message}
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              inputRef={field.ref}
            >
              {topicGroupOptions.map((group) => (
                <MenuItem key={group.id} value={group.id}>
                  {group.name}
                </MenuItem>
              ))}
            </TextField>
          )}
        />
      )}
      <TextField
        label="Max level"
        placeholder="All levels"
        error={Boolean(errors.maxLevel)}
        helperText={errors.maxLevel?.message ?? 'Blank includes every level'}
        slotProps={{ htmlInput: register('maxLevel') }}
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
            label="PDP link"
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
