import { describe, expect, it } from 'vitest'
import {
  actionOverlayRowSizes,
  chunkActionsForOverlay,
} from '@/shared/data-view/action-overlay-rows'

describe('actionOverlayRowSizes', () => {
  it('keeps five or fewer actions on one row', () => {
    expect(actionOverlayRowSizes(0)).toEqual([])
    expect(actionOverlayRowSizes(1)).toEqual([1])
    expect(actionOverlayRowSizes(5)).toEqual([5])
  })

  it('balances two rows for six through ten actions', () => {
    expect(actionOverlayRowSizes(6)).toEqual([3, 3])
    expect(actionOverlayRowSizes(7)).toEqual([4, 3])
    expect(actionOverlayRowSizes(8)).toEqual([4, 4])
    expect(actionOverlayRowSizes(9)).toEqual([5, 4])
    expect(actionOverlayRowSizes(10)).toEqual([5, 5])
  })

  it('caps later rows at five when more than ten actions', () => {
    expect(actionOverlayRowSizes(11)).toEqual([5, 5, 1])
    expect(actionOverlayRowSizes(12)).toEqual([5, 5, 2])
  })
})

describe('chunkActionsForOverlay', () => {
  it('chunks items using the same row sizes', () => {
    const items = [1, 2, 3, 4, 5, 6, 7]
    expect(chunkActionsForOverlay(items)).toEqual([
      [1, 2, 3, 4],
      [5, 6, 7],
    ])
  })
})
