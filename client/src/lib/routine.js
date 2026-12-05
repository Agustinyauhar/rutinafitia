// Generador de rutinas v2 (Sem 7).
// Reparte los días elegidos en una división de entrenamiento y elige ejercicios
// de la base según lugar, nivel y objetivo. La prescripción (series, repeticiones,
// RIR y descanso) sale de reglas según el objetivo principal y el nivel, y el
// deporte que practica la persona adelanta los músculos que más le sirven.

import { EXERCISES, LEVEL_RANK, getExercises } from '../data/exercises.js'
import { DAYS } from './profile.js'

// Cantidad de ejercicios por sesión según la duración (en minutos)
export const EXERCISES_PER_SESSION = { 30: 4, 45: 5, 60: 6, 90: 8 }

const DAY_ORDER = DAYS.map((day) => day.value)

// Objetivos que priorizan ejercicios compuestos
const COMPOUND_GOALS = new Set(['fuerza', 'grasa', 'resistencia'])

// Objetivos que favorecen rutinas de cuerpo completo cuando se entrena 3 días
const FULL_BODY_GOALS = new Set(['grasa', 'resistencia', 'salud'])

// Si no hay ejercicios para un músculo (por ejemplo, bíceps sin equipo),
// se prueba con uno cercano
const FALLBACK = {
  biceps: ['espalda'],
  triceps: ['pecho'],
  hombros: ['pecho'],
  isquios: ['gluteos'],
  gluteos: ['isquios'],
  gemelos: ['cuadriceps'],
}

// Ejercicios que se miden en segundos y no en repeticiones
const TIMED = new Set(['plancha', 'plancha-lateral', 'superman'])

// Músculos que más trabajan en cada deporte: se adelantan en la sesión
const SPORT_FOCUS = {
  futbol: new Set(['cuadriceps', 'isquios', 'gemelos']),
  running: new Set(['gemelos', 'gluteos', 'isquios', 'core']),
  ciclismo: new Set(['cuadriceps', 'gluteos', 'core']),
  natacion: new Set(['espalda', 'hombros', 'core']),
  tenis: new Set(['hombros', 'core', 'espalda']),
  basquet: new Set(['cuadriceps', 'gemelos', 'hombros']),
}

// Prescripción base por objetivo principal.
// comp = ejercicio compuesto, iso = aislamiento.
// RIR = repeticiones que quedan "en reserva" al terminar la serie.
const RULES = {
  fuerza: {
    comp: { sets: 4, reps: '4-6', rir: 2, restSeconds: 180 },
    iso: { sets: 3, reps: '8-10', rir: 2, restSeconds: 90 },
  },
  musculo: {
    comp: { sets: 4, reps: '8-10', rir: 2, restSeconds: 120 },
    iso: { sets: 3, reps: '10-15', rir: 1, restSeconds: 75 },
  },
  grasa: {
    comp: { sets: 3, reps: '10-12', rir: 2, restSeconds: 75 },
    iso: { sets: 3, reps: '12-15', rir: 2, restSeconds: 45 },
  },
  resistencia: {
    comp: { sets: 3, reps: '15-20', rir: 3, restSeconds: 45 },
    iso: { sets: 3, reps: '15-20', rir: 3, restSeconds: 30 },
  },
  salud: {
    comp: { sets: 3, reps: '8-12', rir: 3, restSeconds: 75 },
    iso: { sets: 2, reps: '10-12', rir: 3, restSeconds: 60 },
  },
}

// Segundos de los ejercicios por tiempo según el nivel
const TIMED_SECONDS = { principiante: 20, intermedio: 30, avanzado: 45 }

// Cada día es una lista de "huecos" [músculo, tipo] en orden de prioridad.
// Tipo: 'compuesto', 'aislamiento' o 'any' (lo define el objetivo).
// Si la sesión es corta, se usan los primeros huecos.
const TEMPLATES = {
  fullA: {
    title: 'Cuerpo completo A',
    slots: [
      ['cuadriceps', 'compuesto'],
      ['pecho', 'compuesto'],
      ['espalda', 'compuesto'],
      ['hombros', 'any'],
      ['isquios', 'any'],
      ['core', 'any'],
      ['biceps', 'aislamiento'],
      ['triceps', 'aislamiento'],
    ],
  },
  fullB: {
    title: 'Cuerpo completo B',
    slots: [
      ['isquios', 'compuesto'],
      ['espalda', 'compuesto'],
      ['pecho', 'compuesto'],
      ['gluteos', 'any'],
      ['hombros', 'aislamiento'],
      ['core', 'any'],
      ['triceps', 'aislamiento'],
      ['biceps', 'aislamiento'],
    ],
  },
  fullC: {
    title: 'Cuerpo completo C',
    slots: [
      ['cuadriceps', 'compuesto'],
      ['espalda', 'compuesto'],
      ['hombros', 'compuesto'],
      ['pecho', 'any'],
      ['gluteos', 'any'],
      ['core', 'any'],
      ['gemelos', 'any'],
      ['biceps', 'aislamiento'],
    ],
  },
  push: {
    title: 'Empuje: pecho, hombros y tríceps',
    slots: [
      ['pecho', 'compuesto'],
      ['hombros', 'compuesto'],
      ['pecho', 'any'],
      ['triceps', 'any'],
      ['hombros', 'aislamiento'],
      ['triceps', 'aislamiento'],
      ['core', 'any'],
      ['pecho', 'aislamiento'],
    ],
  },
  pull: {
    title: 'Tirón: espalda y bíceps',
    slots: [
      ['espalda', 'compuesto'],
      ['espalda', 'compuesto'],
      ['espalda', 'any'],
      ['biceps', 'any'],
      ['hombros', 'aislamiento'],
      ['biceps', 'aislamiento'],
      ['core', 'any'],
      ['espalda', 'aislamiento'],
    ],
  },
  legs: {
    title: 'Piernas y glúteos',
    slots: [
      ['cuadriceps', 'compuesto'],
      ['isquios', 'compuesto'],
      ['cuadriceps', 'any'],
      ['gluteos', 'any'],
      ['isquios', 'aislamiento'],
      ['gemelos', 'any'],
      ['core', 'any'],
      ['gluteos', 'compuesto'],
    ],
  },
  upperA: {
    title: 'Tren superior A',
    slots: [
      ['pecho', 'compuesto'],
      ['espalda', 'compuesto'],
      ['hombros', 'compuesto'],
      ['espalda', 'any'],
      ['biceps', 'any'],
      ['triceps', 'any'],
      ['pecho', 'any'],
      ['hombros', 'aislamiento'],
    ],
  },
  upperB: {
    title: 'Tren superior B',
    slots: [
      ['espalda', 'compuesto'],
      ['pecho', 'compuesto'],
      ['hombros', 'any'],
      ['pecho', 'any'],
      ['triceps', 'any'],
      ['biceps', 'any'],
      ['espalda', 'any'],
      ['hombros', 'aislamiento'],
    ],
  },
  lowerA: {
    title: 'Tren inferior A',
    slots: [
      ['cuadriceps', 'compuesto'],
      ['isquios', 'compuesto'],
      ['gluteos', 'any'],
      ['cuadriceps', 'any'],
      ['gemelos', 'any'],
      ['core', 'any'],
      ['isquios', 'aislamiento'],
      ['gluteos', 'compuesto'],
    ],
  },
  lowerB: {
    title: 'Tren inferior B',
    slots: [
      ['isquios', 'compuesto'],
      ['cuadriceps', 'compuesto'],
      ['gluteos', 'compuesto'],
      ['isquios', 'any'],
      ['core', 'any'],
      ['gemelos', 'any'],
      ['cuadriceps', 'aislamiento'],
      ['gluteos', 'any'],
    ],
  },
}

// Elige la división según la cantidad de días, el nivel y el objetivo
function chooseSplit({ dias, nivel, objetivos }) {
  const fullBodyAtThree =
    nivel === 'principiante' ||
    objetivos.some((goal) => FULL_BODY_GOALS.has(goal))

  switch (dias.length) {
    case 2:
      return ['fullA', 'fullB']
    case 3:
      return fullBodyAtThree
        ? ['fullA', 'fullB', 'fullC']
        : ['push', 'pull', 'legs']
    case 4:
      return ['upperA', 'lowerA', 'upperB', 'lowerB']
    case 5:
      return ['push', 'pull', 'legs', 'upperA', 'lowerA']
    case 6:
      return ['push', 'pull', 'legs', 'push', 'pull', 'legs']
    default:
      throw new RangeError('La cantidad de días tiene que estar entre 2 y 6.')
  }
}

// El deporte adelanta los huecos de los músculos que más usa.
// El primer hueco (el ejercicio principal del día) no se mueve y el orden
// entre huecos del mismo tipo se mantiene.
export function prioritizeSlots(slots, deporte) {
  const focus = SPORT_FOCUS[deporte]
  if (!focus) return slots

  const [first, ...rest] = slots
  const hits = rest.filter(([muscle]) => focus.has(muscle))
  const others = rest.filter(([muscle]) => !focus.has(muscle))
  return [first, ...hits, ...others]
}

// Busca el mejor ejercicio para un hueco: el menos usado en la semana,
// del nivel más alto permitido y, a igualdad, el primero de la base
function pickExercise([muscle, kind], { profile, wantsCompound, usage, usedToday }) {
  const wantedType = kind === 'any' ? (wantsCompound ? 'compuesto' : null) : kind

  for (const target of [muscle, ...(FALLBACK[muscle] ?? [])]) {
    let pool = getExercises({
      lugar: profile.lugar,
      nivel: profile.nivel,
      muscle: target,
    }).filter((exercise) => !usedToday.has(exercise.id))

    if (wantedType) {
      const typed = pool.filter((exercise) => exercise.type === wantedType)
      if (typed.length > 0) pool = typed
    }

    if (pool.length === 0) continue

    pool.sort(
      (a, b) =>
        (usage.get(a.id) ?? 0) - (usage.get(b.id) ?? 0) ||
        LEVEL_RANK[b.level] - LEVEL_RANK[a.level] ||
        EXERCISES.indexOf(a) - EXERCISES.indexOf(b),
    )
    return pool[0]
  }

  return null
}

// v2: prescripción por reglas. Usa el primer objetivo elegido como principal.
// - Principiante: una serie menos (mínimo 2) y un RIR más (más margen).
// - Avanzado: una serie más en compuestos (máximo 5) y un RIR menos.
export function prescribe(exercise, profile) {
  const level = profile.nivel
  const goal = profile.objetivos?.[0]
  const rules = RULES[goal] ?? RULES.salud

  if (TIMED.has(exercise.id)) {
    return {
      sets: level === 'principiante' ? 2 : 3,
      reps: `${TIMED_SECONDS[level] ?? 30} s`,
      rir: null,
      restSeconds: goal === 'resistencia' ? 30 : 45,
    }
  }

  const isCompound = exercise.type === 'compuesto'
  let { sets, reps, rir, restSeconds } = isCompound ? rules.comp : rules.iso

  if (level === 'principiante') {
    sets = Math.max(2, sets - 1)
    rir = Math.min(4, rir + 1)
  } else if (level === 'avanzado') {
    if (isCompound) sets = Math.min(5, sets + 1)
    rir = Math.max(0, rir - 1)
  }

  return { sets, reps, rir, restSeconds }
}

export const exerciseById = (id) =>
  EXERCISES.find((exercise) => exercise.id === id)

// Devuelve { days: [{ dia, title, exercises: [...] }] }.
// Mismo perfil, misma rutina (no hay azar en esta versión).
export function generateRoutine(profile) {
  const dias = [...new Set(profile.dias)].sort(
    (a, b) => DAY_ORDER.indexOf(a) - DAY_ORDER.indexOf(b),
  )
  const split = chooseSplit({ ...profile, dias })
  const perSession = EXERCISES_PER_SESSION[Number(profile.duracion)] ?? 6
  const wantsCompound = profile.objetivos.some((goal) =>
    COMPOUND_GOALS.has(goal),
  )
  const usage = new Map()

  const days = split.map((templateKey, index) => {
    const template = TEMPLATES[templateKey]
    const slots = prioritizeSlots(template.slots, profile.deporte)
    const usedToday = new Set()
    const exercises = []

    for (const slot of slots) {
      if (exercises.length === perSession) break

      const exercise = pickExercise(slot, {
        profile,
        wantsCompound,
        usage,
        usedToday,
      })
      if (!exercise) continue

      usedToday.add(exercise.id)
      usage.set(exercise.id, (usage.get(exercise.id) ?? 0) + 1)
      exercises.push({
        exerciseId: exercise.id,
        position: exercises.length + 1,
        ...prescribe(exercise, profile),
      })
    }

    return { dia: dias[index], title: template.title, exercises }
  })

  return { days }
}