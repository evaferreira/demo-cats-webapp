import type { Photo } from '../../types'
import styles from './PhotoTile.module.css'

interface PhotoTileProps {
  photo: Photo
}

export function PhotoTile({ photo }: PhotoTileProps) {
  return (
    <figure className={styles.tile}>
      <img className={styles.image} src={photo.src} alt="" />
      <figcaption className={styles.caption}>{photo.caption}</figcaption>
    </figure>
  )
}
