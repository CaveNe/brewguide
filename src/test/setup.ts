import { expect, afterEach, beforeAll, afterAll } from 'vitest'
import { cleanup } from '@testing-library/react'
import * as matchers from '@testing-library/jest-dom/matchers'

expect.extend(matchers as any)

// Mock IntersectionObserver for Framer Motion
beforeAll(() => {
  global.IntersectionObserver = class IntersectionObserver {
    constructor() {}
    observe() { return null }
    unobserve() { return null }
    disconnect() { return null }
  }
})

afterEach(() => {
  cleanup()
})
