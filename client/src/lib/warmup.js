// Calentamiento según los músculos que se trabajan en el día (RF6).
// Siempre empieza con cardio suave y suma hasta 4 movimientos de movilidad o
// activación, uno por zona, en el orden en que aparecen los ejercicios del día.

import { exerciseById } from './routine.js'

const GENERAL = {
  id: 'cardio-suave',
  name: {
    es: 'Cardio suave (caminata rápida o bici)',
    en: 'Light cardio (brisk walk or bike)',
    it: 'Cardio leggero (camminata veloce o bici)',
  },
  reps: '5 min',
}

const move = (id, es, en, it, reps) => ({ id, name: { es, en, it }, reps })

const ELBOWS = move(
  'movilidad-codos',
  'Movilidad de codos y muñecas',
  'Elbow and wrist mobility',
  'Mobilità di gomiti e polsi',
  '10 por lado',
)

// Un movimiento por grupo muscular. Bíceps y tríceps comparten el mismo.
export const WARMUP_BY_MUSCLE = {
  pecho: move('aperturas-dinamicas', 'Aperturas de brazos dinámicas', 'Dynamic arm openings', 'Aperture dinamiche delle braccia', '12 repeticiones'),
  espalda: move('gato-camello', 'Gato-camello', 'Cat-cow', 'Gatto-mucca', '10 repeticiones'),
  hombros: move('circulos-hombros', 'Círculos de hombros', 'Shoulder circles', 'Cerchi con le spalle', '10 por lado'),
  biceps: ELBOWS,
  triceps: ELBOWS,
  cuadriceps: move('sentadilla-aire', 'Sentadillas sin peso', 'Bodyweight squats', 'Squat a corpo libero', '12 repeticiones'),
  isquios: move('buenos-dias-aire', 'Inclinación de cadera sin peso (buenos días)', 'Bodyweight good mornings', 'Good morning a corpo libero', '10 repeticiones'),
  gluteos: move('puente-lento', 'Puente de glúteos lento', 'Slow glute bridge', 'Ponte glutei lento', '12 repeticiones'),
  gemelos: move('talones-aire', 'Elevaciones de talones', 'Heel raises', 'Sollevamenti sui talloni', '15 repeticiones'),
  core: move('core-suave', 'Activación del core (bicho muerto lento)', 'Core activation (slow dead bug)', 'Attivazione del core (dead bug lento)', '8 por lado'),
}

const MAX_SPECIFIC = 4

export function warmupFor(day) {
  const items = [GENERAL]
  const seen = new Set([GENERAL.id])

  for (const entry of day.exercises) {
    if (items.length === MAX_SPECIFIC + 1) break
    const item = WARMUP_BY_MUSCLE[exerciseById(entry.exerciseId).muscle]
    if (!item || seen.has(item.id)) continue
    seen.add(item.id)
    items.push(item)
  }

  return items
}

export const warmupName = (item, lang = 'es') => item.name[lang] ?? item.name.es