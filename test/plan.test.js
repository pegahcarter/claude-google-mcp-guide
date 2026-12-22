import assert from 'node:assert/strict'
import { test } from 'node:test'
import { plan } from '../src/plan.js'
import { SERVICES } from '../src/services.js'

const pick = (...ids) => SERVICES.filter((s) => ids.includes(s.id))

test('tasks needs only its MCP service', () => {
  assert.deepEqual(plan(pick('tasks')).apis, ['tasksmcp.googleapis.com'])
})

test('calendar uses the calendar-json API name', () => {
  assert.deepEqual(plan(pick('calendar')).apis, ['calendar-json.googleapis.com', 'calendarmcp.googleapis.com'])
})

test('shared scopes appear once', () => {
  const { scopes } = plan(pick('docs', 'sheets'))
  assert.equal(scopes.length, new Set(scopes).size)
})
