import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { FullPageSpinner, Spinner } from './Feedback'

describe('loading status', () => {
  it('renders a supplied spinner label only once in the status', () => {
    const html = renderToStaticMarkup(<Spinner label="Loading items…" />)

    expect(html).toContain('role="status"')
    expect(html).toContain('class="text-sm text-ink-600">Loading items…</span>')
    expect(html.match(/Loading items…/g)).toHaveLength(1)
  })

  it.each([undefined, ''])('uses a hidden default when the spinner label is %s', (label) => {
    const html = renderToStaticMarkup(<Spinner label={label} />)

    expect(html).toContain('role="status"')
    expect(html).toContain('<span class="sr-only">Loading</span>')
  })

  it('renders the full-page fallback text once', () => {
    const html = renderToStaticMarkup(<FullPageSpinner />)

    expect(html.match(/Loading…/g)).toHaveLength(1)
  })
})
