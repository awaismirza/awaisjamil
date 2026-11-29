import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import test from 'node:test'

const source = readFileSync('public/wordscut/activate/return.js', 'utf8')
for (const [environment, mode] of [['production', 'live'], ['sandbox', 'test']]) {
  test(`WordsCut ${environment} return page removes the query and displays only its own code`, () => {
    for (const kind of ['test', 'live']) {
      const session = `cs_${kind}_${'a'.repeat(32)}`
      const elements = { code: {}, missing: {}, details: { hidden: true }, copy: { addEventListener() {} } }
      const path = environment === 'sandbox' ? '/wordscut/sandbox/activate/' : '/wordscut/activate/'
      let replaced
      runInNewContext(source, {
        URLSearchParams,
        document: { body: { dataset: { environment } }, getElementById: id => elements[id] },
        window: { location: { search: '?session_id=' + session, pathname: path },
          history: { replaceState: (_state, _title, url) => { replaced = url } } },
      })
      assert.equal(replaced, path)
      assert.equal(elements.details.hidden, kind !== mode)
      assert.equal(elements.code.value, kind === mode ? session : undefined)
    }
  })
}
