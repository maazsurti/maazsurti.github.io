import { describe, it, expect } from 'vitest'
import { mountHtml, currentYear } from '../src/dom'

describe('mountHtml', () => {
  it('replaces the target contents', () => {
    mountHtml('#root', '<section id="hero">hi</section>')

    expect(document.querySelector('#hero')?.textContent).toBe('hi')
  })
})

describe('currentYear', () => {
  it('returns the current calendar year', () => {
    expect(currentYear()).toBe(new Date().getFullYear())
  })
})
