import test from 'node:test'
import assert from 'node:assert/strict'

import { EXERCISES, LEVEL_RANK } from '../data/exercises.js'
import { exerciseById, generateRoutine, prescribe } from './routine.js'
import { alternativeFor, swapExercise } from './swap.js'

const profile = {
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

test('cambia el ejercicio por otro del mismo músculo y deja el resto igual', () => {
  const routine = generateRoutine(profile)
  const before = JSON.stringify(routine)
  const next = swapExercise(routine, profile, 0, 2)

  const oldItem = routine.days[0].exercises[1]
  const newItem = next.days[0].exercises[1]

  assert.notEqual(newItem.exerciseId, oldItem.exerciseId)
  assert.equal(newItem.position, oldItem.position)
  assert.equal(
    exerciseById(newItem.exerciseId).muscle,
    exerciseById(oldItem.exerciseId).muscle,
  )
  assert.deepEqual(next.days[0].exercises[0], routine.days[0].exercises[0])
  assert.deepEqual(next.days[1], routine.days[1])
  assert.equal(JSON.stringify(routine), before, 'no modifica la rutina original')
})

test('la prescripción del nuevo ejercicio sale de las reglas del perfil', () => {
  const next = swapExercise(generateRoutine(profile), profile, 0, 1)
  const item = next.days[0].exercises[0]
  const { sets, reps, rir, restSeconds } = prescribe(
    exerciseById(item.exerciseId),
    profile,
  )
  assert.deepEqual(
    { sets: item.sets, reps: item.reps, rir: item.rir, restSeconds: item.restSeconds },
    { sets, reps, rir, restSeconds },
  )
})

test('cambiar muchas veces no repite ejercicios en el mismo día', () => {
  let routine = generateRoutine(profile)
  const muscle = exerciseById(routine.days[0].exercises[0].exerciseId).muscle

  for (let i = 0; i < 12; i += 1) {
    routine = swapExercise(routine, profile, 0, 1)
    const ids = routine.days[0].exercises.map((item) => item.exerciseId)
    assert.equal(new Set(ids).size, ids.length)
    assert.equal(exerciseById(ids[0]).muscle, muscle)
  }
})

test('respeta el lugar de entrenamiento y el nivel de la persona', () => {
  const home = { ...profile, nivel: 'principiante', lugar: 'casa-sin-equipo' }
  let routine = generateRoutine(home)

  for (let i = 0; i < 6; i += 1) {
    routine = swapExercise(routine, home, 0, 1 + (i % 3))
  }

  for (const item of routine.days[0].exercises) {
    const exercise = exerciseById(item.exerciseId)
    assert.equal(exercise.equipment, 'peso-corporal')
    assert.ok(LEVEL_RANK[exercise.level] <= LEVEL_RANK.principiante)
  }
})

test('si no hay otra opción o la posición no existe, devuelve la misma rutina', () => {
  const routine = generateRoutine(profile)
  assert.equal(swapExercise(routine, profile, 0, 99), routine)
  assert.equal(swapExercise(routine, profile, 9, 1), routine)

  const plank = exerciseById('plancha')
  const allCore = new Set(
    EXERCISES.filter((e) => e.muscle === 'core').map((e) => e.id),
  )
  assert.equal(alternativeFor(plank, { profile, usedIds: allCore }), null)
})