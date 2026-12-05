import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it, vi } from 'vitest'
import { DashboardShell } from './DashboardShell'

vi.mock('next/navigation', () => ({
  usePathname: () => '/dashboard',
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
}))

vi.mock('@/lib/useProfile', () => ({
  useProfile: () => ({ profile: null, isAdmin: false, loading: true }),
}))

vi.mock('@/lib/supabase/client', () => ({
  createClient: () => ({}),
}))

it('links the initially collapsed mobile trigger to the dashboard sidebar', () => {
  const html = renderToStaticMarkup(createElement(DashboardShell, { children: 'Inventory' }))
  const opener = html.match(/<button\b[^>]*aria-label="Open navigation"[^>]*>/)?.[0]
  expect(opener).toContain('aria-expanded="false"')
  expect(opener).toContain('aria-controls="dashboard-navigation"')
  expect(html).toMatch(/<aside\b[^>]*id="dashboard-navigation"/)
})
