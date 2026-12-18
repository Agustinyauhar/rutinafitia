    // Regenerar un ejercicio individual (RF5).
// Reemplaza un ejercicio por otro del mismo músculo, del mismo lugar y nivel que
// la persona, sin repetir ninguno de los que ya están ese día.

import { EXERCISES, getExercises } from '../data/exercises.js'
import { exerciseById, prescribe } from './routine.js'

// Busca el siguiente ejercicio del catálogo para el mismo músculo.
// Prefiere el mismo tipo (compuesto o aislamiento) y recorre el catálogo en
// orden, así que al apretar varias veces se van mostrando todas las opciones.
export function alternativeFor(exercise, { profile, usedIds }) {
  const sameMuscle = getExercises({
    lugar: profile.lugar,
    nivel: profile.nivel,
    muscle: exercise.muscle,
  }).filter(
    (candidate) => candidate.id !== exercise.id && !usedIds.has(candidate.id),
  )
  if (sameMuscle.length === 0) return null

  const sameType = sameMuscle.filter(
    (candidate) => candidate.type === exercise.type,
  )
  const pool = sameType.length > 0 ? sameType : sameMuscle

  const current = EXERCISES.indexOf(exercise)
  return pool.find((candidate) => EXERCISES.indexOf(candidate) > current) ?? pool[0]
}

// Devuelve una rutina nueva con el ejercicio cambiado. No modifica la original.
// Si no hay otra opción (o la posición no existe), devuelve la misma rutina.
export function swapExercise(routine, profile, dayIndex, position) {
  const day = routine.days[dayIndex]
  const item = day?.exercises.find((entry) => entry.position === position)
  if (!item) return routine

  const current = exerciseById(item.exerciseId)
  const usedIds = new Set(day.exercises.map((entry) => entry.exerciseId))
  const next = alternativeFor(current, { profile, usedIds })
  if (!next) return routine

  const exercises = day.exercises.map((entry) =>
    entry === item
      ? { exerciseId: next.id, position: item.position, ...prescribe(next, profile) }
      : entry,
  )

  return {
    ...routine,
    days: routine.days.map((entry, index) =>
      index === dayIndex ? { ...entry, exercises } : entry,
    ),
  }
}