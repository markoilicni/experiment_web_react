import AddIcon from '@mui/icons-material/Add'
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined'
import { zodResolver } from '@hookform/resolvers/zod'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import IconButton from '@mui/material/IconButton'
import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import { Controller, useFieldArray, useForm } from 'react-hook-form'
import { TOPIC_LEVELS } from '@/features/topics/topic-levels'
import {
  topicBatchSchema,
  type TopicBatchFormValues,
  type TopicBatchRowValues,
} from '@/features/topics/topic-schema'
import { ApiError } from '@/shared/api/errors'

/** Empty row used when opening the batch form or adding another topic. */
const EMPTY_ROW: TopicBatchRowValues = {
  name: '',
  slug: '',
  description: '',
  level: 1,
  isPdp: false,
}

type BatchCreateTopicsFormProps = {
  /** Closes the host dialog without saving. */
  onClose: () => void
  /**
   * Saves every row. Rejects with an error the form can show.
   * @param values - Validated batch rows.
   */
  onSubmit: (values: TopicBatchFormValues) => Promise<void>
}

/**
 * Multi-row create form that posts through the topics batch endpoint.
 * @param props - Close handler and submit callback.
 * @returns The batch form controls.
 */
export function BatchCreateTopicsForm({
  onClose,
  onSubmit,
}: BatchCreateTopicsFormProps) {
  // API or unexpected error shown above the rows.
  const [formError, setFormError] = useState<string | null>(null)
  // True while the parent mutation is running.
  const [pending, setPending] = useState(false)
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TopicBatchFormValues>({
    resolver: zodResolver(topicBatchSchema),
    defaultValues: { rows: [{ ...EMPTY_ROW }] },
  })
  // Dynamic list of topic rows in the batch.
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'rows',
  })

  /**
   * Validates, then runs the parent save and maps failures into the alert.
   * @param values - Values that passed the schema.
   */
  async function onValid(values: TopicBatchFormValues) {
    setFormError(null)
    setPending(true)
    try {
      await onSubmit(values)
    } catch (error) {
      setFormError(
        error instanceof ApiError
          ? error.message
          : 'Unable to create the topics',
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
      {errors.rows?.root?.message || errors.rows?.message ? (
        <Alert severity="error">
          {errors.rows.root?.message ?? errors.rows.message}
        </Alert>
      ) : null}
      {fields.map((field, index) => (
        <div key={field.id} className="flex flex-col gap-3 border-t border-slate-200 pt-3 first:border-t-0 first:pt-0">
          <div className="flex items-center justify-between gap-2">
            <Typography variant="subtitle2">Topic {index + 1}</Typography>
            <IconButton
              aria-label={`Remove topic ${index + 1}`}
              size="small"
              disabled={fields.length === 1 || pending}
              onClick={() => remove(index)}
            >
              <DeleteOutlinedIcon fontSize="small" />
            </IconButton>
          </div>
          <TextField
            label="Name"
            error={Boolean(errors.rows?.[index]?.name)}
            helperText={errors.rows?.[index]?.name?.message}
            slotProps={{ htmlInput: register(`rows.${index}.name`) }}
          />
          <TextField
            label="Slug"
            error={Boolean(errors.rows?.[index]?.slug)}
            helperText={
              errors.rows?.[index]?.slug?.message ??
              'Optional; derived from name when blank'
            }
            slotProps={{ htmlInput: register(`rows.${index}.slug`) }}
          />
          <TextField
            label="Description"
            multiline
            minRows={2}
            error={Boolean(errors.rows?.[index]?.description)}
            helperText={
              errors.rows?.[index]?.description?.message ?? 'Optional'
            }
            slotProps={{ htmlInput: register(`rows.${index}.description`) }}
          />
          <Controller
            name={`rows.${index}.level`}
            control={control}
            render={({ field: levelField }) => (
              <TextField
                select
                label="Level"
                error={Boolean(errors.rows?.[index]?.level)}
                helperText={
                  errors.rows?.[index]?.level?.message ?? 'Required, 1–7'
                }
                value={
                  levelField.value === undefined ? '' : levelField.value
                }
                onChange={(event) =>
                  levelField.onChange(Number(event.target.value))
                }
                onBlur={levelField.onBlur}
                inputRef={levelField.ref}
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
            name={`rows.${index}.isPdp`}
            control={control}
            render={({ field: isPdpField }) => (
              <FormControlLabel
                control={
                  <Checkbox
                    checked={isPdpField.value}
                    onChange={(event) =>
                      isPdpField.onChange(event.target.checked)
                    }
                  />
                }
                label="PDP topic"
              />
            )}
          />
        </div>
      ))}
      <div className="flex flex-wrap justify-between gap-2">
        <Button
          type="button"
          startIcon={<AddIcon />}
          disabled={pending}
          onClick={() => append({ ...EMPTY_ROW })}
        >
          Add row
        </Button>
        <div className="flex gap-2">
          <Button type="button" onClick={onClose} disabled={pending}>
            Cancel
          </Button>
          <Button type="submit" variant="contained" disabled={pending}>
            {pending ? 'Creating…' : 'Create all'}
          </Button>
        </div>
      </div>
    </form>
  )
}
