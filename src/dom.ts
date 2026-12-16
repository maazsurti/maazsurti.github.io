import $ from 'jquery'

/** Replaces a target's contents with an HTML string. */
export function mountHtml(target: string | Element, html: string): void {
  const $target = typeof target === 'string' ? $(target) : $(target)
  $target.html(html)
}

export function currentYear(): number {
  return new Date().getFullYear()
}
