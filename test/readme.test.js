import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { SERVICES } from '../src/services.js'

const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8')

test('README lists every server URL', () => {
  for (const s of SERVICES) assert.ok(readme.includes(s.url), s.url)
})
