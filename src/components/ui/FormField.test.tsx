import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { FieldShell, SelectInput, TextArea, TextInput } from './FormField'

describe('FieldShell descriptions', () => {
  it('associates a visible hint with the input', () => {
    const markup = renderToStaticMarkup(
      <FieldShell id="account-name" label="Account name" hint="Use your display name.">
        <TextInput id="account-name" />
      </FieldShell>,
    )
    const id = markup.match(/<input[^>]+aria-describedby="([^"]+)"/)?.[1]

    expect(id).toBeDefined()
    expect(markup).toContain(`<p id="${id}"`)
    expect(markup).toContain('Use your display name.')
  })

  it('associates an error and preserves the select’s other description', () => {
    const markup = renderToStaticMarkup(
      <FieldShell id="role" label="Role" hint="Choose a role." error="Choose a valid role.">
        <SelectInput id="role" aria-describedby="role-policy">
          <option value="">Select a role</option>
        </SelectInput>
      </FieldShell>,
    )
    const id = markup.match(/<select[^>]+aria-describedby="role-policy ([^"]+)"/)?.[1]

    expect(id).toBeDefined()
    expect(markup).toMatch(/<select[^>]+aria-invalid="true"/)
    expect(markup).toContain(`<p id="${id}" role="alert"`)
    expect(markup).toContain('Choose a valid role.')
    expect(markup).not.toContain('Choose a role.')
  })

  it('leaves an existing textarea description alone when the shell has no message', () => {
    const markup = renderToStaticMarkup(
      <FieldShell id="notes" label="Notes">
        <TextArea id="notes" aria-describedby="notes-policy" />
      </FieldShell>,
    )

    expect(markup).toMatch(/<textarea[^>]+aria-describedby="notes-policy"/)
    expect(markup).not.toContain('aria-invalid')
  })
})
