import assert from 'node:assert/strict'
import { test } from 'node:test'
import { pagesUrl, sitemap } from '../src/pages-url.js'

test('project and user sites get their Pages address', () => {
  assert.equal(pagesUrl('Octo/guide'), 'https://octo.github.io/guide/')
  assert.equal(pagesUrl('Octo/octo.github.io'), 'https://octo.github.io/')
  assert.equal(pagesUrl(undefined), undefined)
})

test('sitemap lists the home and privacy pages', () => {
  const xml = sitemap('https://octo.github.io/guide/')
  assert.deepEqual(
    [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]),
    ['https://octo.github.io/guide/', 'https://octo.github.io/guide/privacy.html'],
  )
})
