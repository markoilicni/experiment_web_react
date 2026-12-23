import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import type { TopicResource } from '@/features/topics/topic-content/topic-content-types'
import { TopicResourceFields } from '@/features/topics/topic-content/topic-resource-fields'

type TopicResourcesEditorProps = {
  /** Resource rows currently in the editor. */
  resources: TopicResource[]
  /** Per-row validation messages, aligned by index. */
  errors?: Array<{ title?: string; url?: string } | undefined>
  /**
   * Replaces the full resource list.
   * @param resources - Next resource rows.
   */
  onChange: (resources: TopicResource[]) => void
}

/**
 * Add, edit, and remove curated resources on the content editor.
 * @param props - Current rows, errors, and list change handler.
 * @returns The resources editor.
 */
export function TopicResourcesEditor({
  resources,
  errors,
  onChange,
}: TopicResourcesEditorProps) {
  /**
   * Appends a blank resource row.
   */
  function addResource() {
    onChange([...resources, { title: '', url: '', why: '' }])
  }

  /**
   * Replaces one row in the list.
   * @param index - Row to update.
   * @param resource - Next values for that row.
   */
  function updateResource(index: number, resource: TopicResource) {
    onChange(resources.map((row, rowIndex) => (rowIndex === index ? resource : row)))
  }

  /**
   * Drops one row from the list.
   * @param index - Row to remove.
   */
  function removeResource(index: number) {
    onChange(resources.filter((_row, rowIndex) => rowIndex !== index))
  }

  return (
    <section className="flex flex-col gap-3">
      <Typography variant="h6" component="h2">
        Resources
      </Typography>
      {resources.map((resource, index) => (
        <TopicResourceFields
          key={index}
          index={index}
          resource={resource}
          errors={errors?.[index]}
          onChange={(next) => updateResource(index, next)}
          onRemove={() => removeResource(index)}
        />
      ))}
      <div>
        <Button variant="outlined" onClick={addResource}>
          Add resource
        </Button>
      </div>
    </section>
  )
}
