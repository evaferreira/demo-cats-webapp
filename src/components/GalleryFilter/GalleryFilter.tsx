import styles from './GalleryFilter.module.css'

interface GalleryFilterProps {
  options: string[]
  selected: string
  onSelect: (option: string) => void
}

export function GalleryFilter({ options, selected, onSelect }: GalleryFilterProps) {
  return (
    <div className={styles.filter}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          className={option === selected ? styles.selected : styles.option}
          aria-pressed={option === selected}
          onClick={() => onSelect(option)}
        >
          {option}
        </button>
      ))}
    </div>
  )
}
