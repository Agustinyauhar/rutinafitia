import test from 'node:test'
import assert from 'node:assert/strict'

import { MUSCLES } from '../data/exercises.js'
import { WARMUP_BY_MUSCLE, warmupFor, warmupName } from './warmup.js'

const day = (...ids) => ({ exercises: ids.map((exerciseId) => ({ exerciseId })) })

test('el calentamiento siempre empieza con cardio suave', () => {
  assert.equal(warmupFor(day('sentadilla-barra'))[0].id, 'cardio-suave')
})

test('un día de piernas incluye sentadillas sin peso', () => {
  const ids = warmupFor(day('sentadilla-barra', 'prensa-piernas')).map((m) => m.id)
  assert.ok(ids.includes('sentadilla-aire'))
})

test('no repite movimientos ni pasa de 5 ítems', () => {
  const items = warmupFor(
    day(
      'press-banca-barra',
      'remo-barra',
      'press-militar-barra',
      'curl-barra',
      'press-frances',
      'plancha',
      'sentadilla-barra',
    ),
  )
  const ids = items.map((m) => m.id)
  assert.equal(new Set(ids).size, ids.length)
  assert.ok(items.length <= 5)
})

test('bíceps y tríceps comparten el mismo movimiento', () => {
  const items = warmupFor(day('curl-barra', 'press-frances'))
  assert.equal(items.filter((m) => m.id === 'movilidad-codos').length, 1)
})

test('cada grupo muscular tiene su movimiento, con nombre en tres idiomas', () => {
  for (const muscle of MUSCLES) {
    const item = WARMUP_BY_MUSCLE[muscle.value]
    assert.ok(item, `falta calentamiento para ${muscle.value}`)
    for (const lang of ['es', 'en', 'it']) {
      assert.ok(warmupName(item, lang).length > 0)
    }
    assert.ok(item.reps.length > 0)
  }
})