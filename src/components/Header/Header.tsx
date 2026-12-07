import styles from './Header.module.css'

export function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Chipa & Cannoli</h1>
      <p className={styles.tagline}>Two cats, one sofa, and a lot of naps.</p>
    </header>
  )
}
