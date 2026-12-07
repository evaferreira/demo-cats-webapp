import styles from './App.module.css'
import { CatCard } from './components/CatCard/CatCard'
import { Footer } from './components/Footer/Footer'
import { Gallery } from './components/Gallery/Gallery'
import { Header } from './components/Header/Header'
import { cats } from './data/cats'
import { photos } from './data/photos'

export function App() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <section>
          <h2 className={styles.heading}>Meet the cats</h2>
          <div className={styles.cats}>
            {cats.map((cat) => (
              <CatCard key={cat.name} cat={cat} />
            ))}
          </div>
        </section>
        <Gallery photos={photos} catNames={cats.map((cat) => cat.name)} />
      </main>
      <Footer />
    </>
  )
}
