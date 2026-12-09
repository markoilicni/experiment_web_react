import { describe, expect, it } from 'vitest'
import {
  DEFAULT_ACTION_LAYOUT,
  reservesActionsColumn,
  resolveActionLayout,
} from '@/shared/data-view/action-layout'

describe('resolveActionLayout', () => {
  it('defaults to overlay when actions omit actionLayout', () => {
    expect(resolveActionLayout({})).toBe('overlay')
    expect(DEFAULT_ACTION_LAYOUT).toBe('overlay')
  })

  it('defaults to overlay when actions are undefined', () => {
    expect(resolveActionLayout(undefined)).toBe('overlay')
  })

  it('returns the configured layout', () => {
    expect(resolveActionLayout({ actionLayout: 'overlay' })).toBe('overlay')
    expect(resolveActionLayout({ actionLayout: 'inline' })).toBe('inline')
  })
})

describe('reservesActionsColumn', () => {
  it('reserves only for inline when actions are shown', () => {
    expect(reservesActionsColumn(true, 'inline')).toBe(true)
    expect(reservesActionsColumn(true, 'overlay')).toBe(false)
    expect(reservesActionsColumn(false, 'inline')).toBe(false)
    expect(reservesActionsColumn(false, 'overlay')).toBe(false)
  })
})
