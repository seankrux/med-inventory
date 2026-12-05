import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import { Receipt, type ReceiptData } from './Receipt'

const receipt: ReceiptData = {
  id: 42,
  medicine: 'Fixture item',
  quantityDispensed: 1,
  patientRef: 'Fixture reference',
  remainingInventory: 10,
  date: new Date('2026-02-03T04:05:00.000Z'),
}

it('identifies the receipt when its stored date is unavailable', () => {
  const html = renderToStaticMarkup(<Receipt data={{ ...receipt, date: 'unavailable' }} onClose={() => {}} />)
  expect(html).toContain('Receipt #42 · Date unavailable')
  expect(html).toContain('Fixture item')
})

it('preserves the existing locale display for a valid date', () => {
  const date = new Date('2026-02-03T04:05:00.000Z')
  const html = renderToStaticMarkup(<Receipt data={{ ...receipt, date }} onClose={() => {}} />)
  expect(html).toContain(date.toLocaleString())
})
