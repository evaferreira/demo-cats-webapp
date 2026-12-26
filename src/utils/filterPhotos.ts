import type { Photo } from '../types'

export const ALL = 'All'

export function filterPhotos(photos: Photo[], filter: string): Photo[] {
  if (filter === ALL) {
    return photos
  }
  const target = filter.toLowerCase()
  return photos.filter((photo) => photo.cat.toLowerCase() === target)
}
