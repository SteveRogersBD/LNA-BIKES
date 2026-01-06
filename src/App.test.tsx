import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('renders without crashing', () => {
    render(<App />)
    // Check for navigation which is part of PageLayout
    expect(screen.getAllByText(/LNA BIKE/i).length).toBeGreaterThan(0)
    // Check that the home page hero is rendered (text is split across elements)
    expect(screen.getByText(/YOUR NEXT MISSION:/i)).toBeInTheDocument()
    expect(screen.getByText(/RIDE IMPOSSIBLE/i)).toBeInTheDocument()
  })
})
