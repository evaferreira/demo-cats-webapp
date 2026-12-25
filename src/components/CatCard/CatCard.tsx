import type { Cat } from '../../types'
import styles from './CatCard.module.css'

interface CatCardProps {
  cat: Cat
}

export function CatCard({ cat }: CatCardProps) {
  return (
    <article className={styles.card}>
      <img className={styles.portrait} src={cat.portrait} alt={`Portrait of ${cat.name}`} />
      <div className={styles.body}>
        <h3 className={styles.name}>{cat.name}</h3>
        <p className={styles.breed}>{cat.breed}</p>
        <p>{cat.description}</p>
        <p className={styles.favouriteToy}>
          <strong className={styles.favouriteToyLabel}>Favourite toy:</strong>{' '}
          <span>{cat.favouriteToy}</span>
        </p>
      </div>
    </article>
  )
}
