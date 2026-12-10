import test from 'node:test'
import assert from 'node:assert/strict'

import { EXERCISES } from '../data/exercises.js'
import { MEDIA_IDS, mediaFor } from '../data/media.js'

test('un ejercicio con imagen apunta a dos fotos en public/exercises', () => {
  assert.deepEqual(mediaFor('plancha'), [
    '/exercises/plancha-0.jpg',
    '/exercises/plancha-1.jpg',
  ])
})

test('un ejercicio sin imagen tiene media null', () => {
  assert.equal(mediaFor('remo-banda'), null)
})

test('todos los ids con imagen existen en el catálogo', () => {
  const ids = new Set(EXERCISES.map((exercise) => exercise.id))
  for (const id of MEDIA_IDS) {
    assert.ok(ids.has(id), `${id} no está en el catálogo`)
  }
})

test('cada ejercicio del catálogo trae el media que le corresponde', () => {
  for (const exercise of EXERCISES) {
    assert.deepEqual(exercise.media, mediaFor(exercise.id))
  }
})