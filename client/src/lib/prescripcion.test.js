import test from 'node:test'
import assert from 'node:assert/strict'

import { EXERCISES } from '../data/exercises.js'
import {
  exerciseById,
  generateRoutine,
  prescribe,
  prioritizeSlots,
} from './routine.js'

const baseProfile = {
  peso: 70,
  altura: 175,
  edad: 25,
  nivel: 'intermedio',
  objetivos: ['fuerza'],
  deporte: 'ninguno',
  dias: ['lun', 'mie', 'vie'],
  duracion: 60,
  lugar: 'gimnasio',
}

const GOALS = ['musculo', 'grasa', 'fuerza', 'resistencia', 'salud']
const LEVELS = ['principiante', 'intermedio', 'avanzado']

const compound = () => EXERCISES.find((e) => e.type === 'compuesto')
const isolation = () => EXERCISES.find((e) => e.type === 'aislamiento')

test('fuerza: un compuesto lleva 4 series de 4-6 repeticiones y descanso largo', () => {
  const result = prescribe(compound(), { ...baseProfile, objetivos: ['fuerza'] })
  assert.equal(result.sets, 4)
  assert.equal(result.reps, '4-6')
  assert.equal(result.restSeconds, 180)
})

test('músculo y fuerza prescriben distinto para el mismo ejercicio', () => {
  const strength = prescribe(compound(), { ...baseProfile, objetivos: ['fuerza'] })
  const muscle = prescribe(compound(), { ...baseProfile, objetivos: ['musculo'] })
  assert.notEqual(strength.reps, muscle.reps)
  assert.ok(strength.restSeconds > muscle.restSeconds)
})

test('el aislamiento descansa menos que el compuesto en el mismo objetivo', () => {
  const profile = { ...baseProfile, objetivos: ['musculo'] }
  assert.ok(
    prescribe(isolation(), profile).restSeconds <
      prescribe(compound(), profile).restSeconds,
  )
})

test('el principiante tiene menos series y más RIR que el avanzado', () => {
  const beginner = prescribe(compound(), { ...baseProfile, nivel: 'principiante' })
  const advanced = prescribe(compound(), { ...baseProfile, nivel: 'avanzado' })
  assert.ok(beginner.sets < advanced.sets)
  assert.ok(beginner.rir > advanced.rir)
})

test('los ejercicios por tiempo se miden en segundos y no tienen RIR', () => {
  const plank = EXERCISES.find((e) => e.id === 'plancha')
  const result = prescribe(plank, baseProfile)
  assert.match(result.reps, / s$/)
  assert.equal(result.rir, null)
})

test('toda combinación de objetivo, nivel y ejercicio da valores razonables', () => {
  for (const goal of GOALS) {
    for (const nivel of LEVELS) {
      for (const exercise of EXERCISES) {
        const r = prescribe(exercise, { ...baseProfile, nivel, objetivos: [goal] })
        assert.ok(r.sets >= 2 && r.sets <= 5, `${goal}/${nivel}/${exercise.id} series`)
        assert.ok(r.rir === null || (r.rir >= 0 && r.rir <= 4), `${exercise.id} RIR`)
        assert.ok(r.restSeconds >= 30, `${exercise.id} descanso`)
        assert.ok(typeof r.reps === 'string' && r.reps.length > 0, `${exercise.id} reps`)
      }
    }
  }
})

test('el deporte adelanta sus músculos y deja primero el ejercicio principal', () => {
  const slots = [
    ['pecho', 'compuesto'],
    ['espalda', 'compuesto'],
    ['gemelos', 'any'],
    ['hombros', 'any'],
  ]
  const result = prioritizeSlots(slots, 'futbol')
  assert.deepEqual(result[0], ['pecho', 'compuesto'])
  assert.deepEqual(result[1], ['gemelos', 'any'])
  assert.equal(prioritizeSlots(slots, 'ninguno'), slots)
})

test('con un deporte la rutina cambia y sigue siendo la misma cada vez', () => {
  const short = { ...baseProfile, duracion: 30, objetivos: ['musculo'] }
  const plain = generateRoutine({ ...short, deporte: 'ninguno' })
  const soccer = generateRoutine({ ...short, deporte: 'futbol' })

  assert.notDeepEqual(plain, soccer)
  assert.deepEqual(soccer, generateRoutine({ ...short, deporte: 'futbol' }))
})

test('cada ejercicio de la rutina trae una prescripción completa', () => {
  const { days } = generateRoutine(baseProfile)
  for (const day of days) {
    for (const item of day.exercises) {
      assert.ok(exerciseById(item.exerciseId))
      assert.ok(item.sets >= 2)
      assert.ok(item.reps)
      assert.ok(item.restSeconds >= 30)
    }
  }
})