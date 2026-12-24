import { createElement } from 'react'
import type { Topic } from '@/features/topics'
import type { DataViewColumn } from '@/shared/data-view'
import { TruncatedText } from '@/shared/truncated-text'

/**
 * Columns for the shared topics admin table under one topic group.
 * @returns Name, description, level, isPdp, and needs-update columns.
 */
export function topicsColumns(): DataViewColumn<Topic>[] {
  return [
    {
      id: 'name',
      header: 'Name',
      sortable: true,
      sortValue: (row) => row.name,
      cell: (row) => row.name,
    },
    {
      id: 'slug',
      header: 'Slug',
      sortable: true,
      sortValue: (row) => row.slug,
      cell: (row) => row.slug,
    },
    {
      id: 'description',
      header: 'Description',
      cell: (row) =>
        createElement(TruncatedText, { text: row.description ?? '' }),
    },
    {
      id: 'level',
      header: 'Level',
      sortable: true,
      sortValue: (row) => row.level,
      cell: (row) => String(row.level),
    },
    {
      id: 'isPdp',
      header: 'PDP',
      sortable: true,
      sortValue: (row) => (row.isPdp ? 1 : 0),
      cell: (row) => (row.isPdp ? 'Yes' : 'No'),
    },
    {
      id: 'needsContentUpdate',
      header: 'Needs update',
      sortable: true,
      sortValue: (row) => (row.needsContentUpdate ? 1 : 0),
      cell: (row) => (row.needsContentUpdate ? 'Yes' : 'No'),
    },
  ]
}
