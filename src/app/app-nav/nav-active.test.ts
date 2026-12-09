import { describe, expect, it } from 'vitest'
import { isNavItemActive } from '@/app/app-nav/nav-active'

describe('isNavItemActive', () => {
  it('matches the list path exactly', () => {
    expect(isNavItemActive('/users', '/users')).toBe(true)
    expect(isNavItemActive('/disciplines', '/users')).toBe(false)
  })

  it('matches nested paths under the destination', () => {
    expect(isNavItemActive('/disciplines/abc/topic-groups', '/disciplines')).toBe(
      true,
    )
    expect(isNavItemActive('/users-extra', '/users')).toBe(false)
  })
})
