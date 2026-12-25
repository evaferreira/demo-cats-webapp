import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { Cat } from '../../types'
import { CatCard } from './CatCard'

const cat: Cat = {
  name: 'Chipa',
  breed: 'Domestic shorthair',
  description: 'Follows the sun around the house.',
  favouriteToy: 'A crinkly paper ball',
  portrait: '/photos/chipa-portrait.svg',
}

describe('CatCard', () => {
  it('shows the name, breed, description and favourite toy of the cat', () => {
    render(<CatCard cat={cat} />)

    expect(screen.getByRole('heading', { name: 'Chipa' })).toBeInTheDocument()
    expect(screen.getByText('Domestic shorthair')).toBeInTheDocument()
    expect(screen.getByText('Follows the sun around the house.')).toBeInTheDocument()
    expect(screen.getByText('Favourite toy:')).toBeInTheDocument()
    expect(screen.getByText('A crinkly paper ball')).toBeInTheDocument()
  })

  it('describes the portrait for screen readers', () => {
    render(<CatCard cat={cat} />)

    expect(screen.getByAltText('Portrait of Chipa')).toBeInTheDocument()
  })
})
