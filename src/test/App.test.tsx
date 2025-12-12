import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from '../App'

describe('App', () => {
  it('renders the main app', () => {
    render(<App />)
    
    expect(screen.getByText(/Modern PWA Stack/i)).toBeTruthy()
    expect(screen.getByText(/Built for Performance/i)).toBeTruthy()
  })
  
  it('renders the PWA Stack title', () => {
    render(<App />)
    
    const title = screen.getByText('PWA Stack')
    expect(title).toBeTruthy()
  })
})
