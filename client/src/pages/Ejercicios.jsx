import { useMemo, useState } from 'react'
import SelectField from '../components/SelectField'
import { EQUIPMENT, MUSCLES, exerciseName, getExercises } from '../data/exercises'
import { LEVELS, PLACES, labelOf } from '../lib/profile'

const ALL = { value: '', label: 'Todos' }

export default function Ejercicios() {
  const [muscle, setMuscle] = useState('')
  const [lugar, setLugar] = useState('')
  const [nivel, setNivel] = useState('')

  const list = useMemo(
    () => getExercises({ muscle, lugar, nivel }),
    [muscle, lugar, nivel],
  )

  return (
    <section className="py-8 md:py-12">
      <h1 className="text-3xl font-bold">Ejercicios</h1>
      <p className="mt-2 text-muted">
        Catálogo que usa RutinaFit para armar tu rutina. Filtralo por grupo
        muscular, lugar y nivel.
      </p>

      <div className="mt-6 grid gap-5 rounded-card border border-border bg-surface p-5 sm:grid-cols-3">
        <SelectField
          id="muscle"
          label="Grupo muscular"
          options={[ALL, ...MUSCLES]}
          value={muscle}
          onChange={setMuscle}
        />
        <SelectField
          id="lugar"
          label="Dónde entrenás"
          options={[ALL, ...PLACES]}
          value={lugar}
          onChange={setLugar}
        />
        <SelectField
          id="nivel"
          label="Nivel"
          options={[ALL, ...LEVELS]}
          hint="Muestra hasta ese nivel."
          value={nivel}
          onChange={setNivel}
        />
      </div>

      <p className="mt-6 text-sm text-muted" aria-live="polite">
        {list.length} {list.length === 1 ? 'ejercicio' : 'ejercicios'}
      </p>

      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {list.map((exercise) => (
          <li
            key={exercise.id}
            className="rounded-card border border-border bg-surface p-4"
          >
            <p className="font-medium">{exerciseName(exercise)}</p>
            <p className="mt-1 text-sm text-muted">
              {labelOf(MUSCLES, exercise.muscle)} ·{' '}
              {labelOf(EQUIPMENT, exercise.equipment)}
            </p>
            <p className="mt-2 text-xs text-muted">
              {labelOf(LEVELS, exercise.level)} ·{' '}
              {exercise.type === 'compuesto' ? 'Compuesto' : 'Aislamiento'}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}