import { useState } from 'react'
import type { Photo } from '../../types'
import { ALL, filterPhotos } from '../../utils/filterPhotos'
import { GalleryFilter } from '../GalleryFilter/GalleryFilter'
import { PhotoTile } from '../PhotoTile/PhotoTile'
import styles from './Gallery.module.css'

interface GalleryProps {
  photos: Photo[]
  catNames: string[]
}

export function Gallery({ photos, catNames }: GalleryProps) {
  const [filter, setFilter] = useState(ALL)
  const visiblePhotos = filterPhotos(photos, filter)

  return (
    <section>
      <h2 className={styles.heading}>Photo gallery</h2>
      <GalleryFilter options={[ALL, ...catNames]} selected={filter} onSelect={setFilter} />
      <ul className={styles.grid}>
        {visiblePhotos.map((photo) => (
          <li key={photo.id}>
            <PhotoTile photo={photo} />
          </li>
        ))}
      </ul>
    </section>
  )
}
