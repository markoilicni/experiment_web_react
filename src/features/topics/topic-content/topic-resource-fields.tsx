import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import type { TopicResource } from '@/features/topics/topic-content/topic-content-types'

type TopicResourceFieldsProps = {
  /** Zero-based index used in labels. */
  index: number
  /** Current resource values. */
  resource: TopicResource
  /** Field errors for this row, when validation failed. */
  errors?: { title?: string; url?: string }
  /**
   * Called when any field on this row changes.
   * @param resource - Next resource values.
   */
  onChange: (resource: TopicResource) => void
  /** Removes this row from the list. */
  onRemove: () => void
}

/**
 * Title, URL, and optional why fields for one content resource.
 * @param props - Row values, errors, and change/remove handlers.
 * @returns The resource field group.
 */
export function TopicResourceFields({
  index,
  resource,
  errors,
  onChange,
  onRemove,
}: TopicResourceFieldsProps) {
  return (
    <div className="flex flex-col gap-2 rounded border border-slate-200 p-3">
      <TextField
        label={`Resource ${index + 1} title`}
        value={resource.title}
        error={Boolean(errors?.title)}
        helperText={errors?.title}
        onChange={(event) =>
          onChange({ ...resource, title: event.target.value })
        }
      />
      <TextField
        label="URL"
        value={resource.url}
        error={Boolean(errors?.url)}
        helperText={errors?.url}
        onChange={(event) => onChange({ ...resource, url: event.target.value })}
      />
      <TextField
        label="Why"
        value={resource.why ?? ''}
        helperText="Optional"
        onChange={(event) => onChange({ ...resource, why: event.target.value })}
      />
      <div className="flex justify-end">
        <Button color="error" onClick={onRemove}>
          Remove resource
        </Button>
      </div>
    </div>
  )
}
