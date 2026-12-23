import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'
import TextField from '@mui/material/TextField'
import { useState } from 'react'
import { TopicMarkdown } from '@/features/topics/topic-content/topic-markdown'

type TopicMarkdownEditorProps = {
  /** Current Markdown source. */
  value: string
  /** Validation message shown under the field. */
  error?: string
  /**
   * Called when the Markdown source changes.
   * @param value - Next Markdown text.
   */
  onChange: (value: string) => void
}

/**
 * Markdown field with an edit tab and a live preview tab.
 * @param props - Current source, error text, and change handler.
 * @returns The markdown editor.
 */
export function TopicMarkdownEditor({
  value,
  error,
  onChange,
}: TopicMarkdownEditorProps) {
  // Which tab is visible: source or preview.
  const [tab, setTab] = useState<'edit' | 'preview'>('edit')

  return (
    <div className="flex flex-col gap-2">
      <Tabs
        value={tab}
        onChange={(_event, next: 'edit' | 'preview') => setTab(next)}
      >
        <Tab value="edit" label="Edit markdown" />
        <Tab value="preview" label="Preview" />
      </Tabs>
      {tab === 'edit' ? (
        <TextField
          label="Markdown"
          multiline
          minRows={12}
          value={value}
          error={Boolean(error)}
          helperText={error ?? 'GitHub-flavored Markdown lesson body'}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <TopicMarkdown markdown={value} />
      )}
    </div>
  )
}
