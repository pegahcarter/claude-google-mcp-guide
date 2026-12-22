import assert from 'node:assert/strict'
import { test } from 'node:test'
import { pagesUrl } from '../src/pages-url.js'

test('project and user sites get their Pages address', () => {
  assert.equal(pagesUrl('Octo/guide'), 'https://octo.github.io/guide/')
  assert.equal(pagesUrl('Octo/octo.github.io'), 'https://octo.github.io/')
  assert.equal(pagesUrl(undefined), undefined)
})
