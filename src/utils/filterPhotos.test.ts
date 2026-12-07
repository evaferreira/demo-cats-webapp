import { describe, expect, it } from 'vitest'
import type { Photo } from '../types'
import { ALL, filterPhotos } from './filterPhotos'

const photos: Photo[] = [
  { id: '1', src: '/one.svg', caption: 'One', cat: 'Chipa' },
  { id: '2', src: '/two.svg', caption: 'Two', cat: 'Cannoli' },
  { id: '3', src: '/three.svg', caption: 'Three', cat: 'chipa' },
]

describe('filterPhotos', () => {
  it('returns every photo when the filter is All', () => {
    expect(filterPhotos(photos, ALL)).toHaveLength(3)
  })

  it('returns only the photos of the selected cat', () => {
    const ids = filterPhotos(photos, 'Cannoli').map((photo) => photo.id)

    expect(ids).toEqual(['2'])
  })

  it('matches a cat however its tag is capitalised', () => {
    const ids = filterPhotos(photos, 'Chipa').map((photo) => photo.id)

    expect(ids).toEqual(['1', '3'])
  })
})
