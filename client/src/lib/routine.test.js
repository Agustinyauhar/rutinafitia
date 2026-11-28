import test from 'node:test'
import assert from 'node:assert/strict'
import { LEVEL_RANK } from '../data/exercises.js'
import { EXERCISES_PER_SESSION, exerciseById, generateRoutine } from './routine.js'

const WEEK = ['lun', 'mar', 'mie', 'jue', 'vie', 'sab', 'dom']

const base = {
  peso: 75,
  altura: 178,
  edad: 24,
  nivel: 'intermedio',
  objetivos: ['musculo'],
  deporte: 'ninguno',
  dias: ['lun', 'mie', 'vie'],
  duracion: 60,
  lugar: 'gimnasio',
}

const allItems = (routine) => routine.days.flatMap((day) => day.exercises)

test('genera un día de entrenamiento por cada día elegido (de 2 a 6)', () => {
  for (let n = 2; n <= 6; n += 1) {
    const dias = WEEK.slice(0, n)
    const routine = generateRoutine({ ...base, dias })
    assert.equal(routine.days.length, n)
    assert.deepEqual(
      routine.days.map((day) => day.dia),
      dias,
    )
  }
})

test('en el gimnasio completa la cantidad de ejercicios según la duración', () => {
  for (const [duracion, expected] of Object.entries(EXERCISES_PER_SESSION)) {
    const routine = generateRoutine({ ...base, duracion: Number(duracion) })
    for (const day of routine.days) {
      assert.equal(day.exercises.length, expected, `${day.title}, ${duracion} min`)
    }
  }
})

test('completa la sesión con cualquier división de 2 a 6 días', () => {
  for (let n = 2; n <= 6; n += 1) {
    const routine = generateRoutine({ ...base, dias: WEEK.slice(0, n) })
    for (const day of routine.days) {
      assert.equal(day.exercises.length, EXERCISES_PER_SESSION[60], `${n} días, ${day.title}`)
    }
  }
})

test('no repite ejercicios dentro de un mismo día', () => {
  for (const lugar of ['gimnasio', 'casa-equipo', 'casa-sin-equipo']) {
    for (let n = 2; n <= 6; n += 1) {
      const routine = generateRoutine({
        ...base,
        lugar,
        dias: WEEK.slice(0, n),
        duracion: 90,
      })
      for (const day of routine.days) {
        const ids = day.exercises.map((item) => item.exerciseId)
        assert.equal(new Set(ids).size, ids.length, `${lugar}, ${n} días, ${day.title}`)
      }
    }
  }
})

test('respeta el lugar de entrenamiento', () => {
  const allowedByPlace = {
    'casa-equipo': ['peso-corporal', 'mancuernas', 'banda', 'barra-fija'],
    'casa-sin-equipo': ['peso-corporal'],
  }
  for (const [lugar, allowed] of Object.entries(allowedByPlace)) {
    const routine = generateRoutine({ ...base, lugar })
    for (const item of allItems(routine)) {
      const { equipment } = exerciseById(item.exerciseId)
      assert.ok(allowed.includes(equipment), `${lugar}: ${item.exerciseId} usa ${equipment}`)
    }
  }
})

test('respeta el nivel: no da ejercicios más difíciles que el nivel elegido', () => {
  for (const nivel of ['principiante', 'intermedio']) {
    for (const lugar of ['gimnasio', 'casa-equipo', 'casa-sin-equipo']) {
      const routine = generateRoutine({ ...base, nivel, lugar })
      for (const item of allItems(routine)) {
        const { level } = exerciseById(item.exerciseId)
        assert.ok(
          LEVEL_RANK[level] <= LEVEL_RANK[nivel],
          `${nivel}, ${lugar}: ${item.exerciseId} es ${level}`,
        )
      }
    }
  }
})

test('es determinista: el mismo perfil da la misma rutina', () => {
  assert.deepEqual(generateRoutine(base), generateRoutine(base))
})

test('rechaza menos de 2 o más de 6 días', () => {
  assert.throws(() => generateRoutine({ ...base, dias: ['lun'] }), RangeError)
  assert.throws(() => generateRoutine({ ...base, dias: WEEK }), RangeError)
})