import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { Photo } from '../../types'
import { Gallery } from './Gallery'

const photos: Photo[] = [
  { id: '1', src: '/one.svg', caption: 'Chipa napping', cat: 'Chipa' },
  { id: '2', src: '/two.svg', caption: 'Cannoli in a box', cat: 'Cannoli' },
  { id: '3', src: '/three.svg', caption: 'Chipa at breakfast', cat: 'Chipa' },
]

describe('Gallery', () => {
  it('shows every photo by default', () => {
    render(<Gallery photos={photos} catNames={['Chipa', 'Cannoli']} />)

    expect(screen.getAllByRole('figure')).toHaveLength(3)
  })

  it('shows only the photos of the cat that was selected', () => {
    render(<Gallery photos={photos} catNames={['Chipa', 'Cannoli']} />)

    fireEvent.click(screen.getByRole('button', { name: 'Cannoli' }))

    expect(screen.getAllByRole('figure')).toHaveLength(1)
    expect(screen.getByText('Cannoli in a box')).toBeInTheDocument()
  })
})
