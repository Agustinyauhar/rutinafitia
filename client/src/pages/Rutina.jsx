import { useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Pencil, RefreshCw } from 'lucide-react'
import ExerciseImage from '../components/ExerciseImage'
import { EQUIPMENT, MUSCLES, exerciseName } from '../data/exercises'
import { calcularIMC } from '../lib/imc'
import {
  DAYS,
  GOALS,
  LEVELS,
  PLACES,
  SPORTS,
  labelOf,
  loadProfile,
  validateAll,
} from '../lib/profile'
import { exerciseById, generateRoutine } from '../lib/routine'
import { swapExercise } from '../lib/swap'
import { warmupFor, warmupName } from '../lib/warmup'

const DAY_NAMES = {
  lun: 'Lunes',
  mar: 'Martes',
  mie: 'Miércoles',
  jue: 'Jueves',
  vie: 'Viernes',
  sab: 'Sábado',
  dom: 'Domingo',
}

// 45 -> "45 s", 120 -> "2 min", 75 -> "1 min 15 s"
function formatRest(seconds) {
  if (seconds < 60) return `${seconds} s`
  const minutes = Math.floor(seconds / 60)
  const rest = seconds % 60
  return rest === 0 ? `${minutes} min` : `${minutes} min ${rest} s`
}

function Message({ text, action }) {
  return (
    <section className="py-8">
      <h1 className="text-3xl font-bold">Tu rutina</h1>
      <p className="mt-2 text-muted">{text}</p>
      <Link
        to="/crear"
        className="mt-6 inline-flex items-center rounded-btn bg-primary px-6 py-3 font-semibold text-on-primary transition hover:brightness-110"
      >
        {action}
      </Link>
    </section>
  )
}

export default function Rutina() {
  const { state } = useLocation()
  const profile = useMemo(() => state?.profile ?? loadProfile(), [state])
  const isValid =
    profile !== null && Object.keys(validateAll(profile)).length === 0
  const generated = useMemo(
    () => (isValid ? generateRoutine(profile) : null),
    [isValid, profile],
  )

  // Rutina con cambios hechos por la persona. Si se vuelve a generar la rutina
  // (otro perfil), los cambios viejos dejan de valer.
  const [edited, setEdited] = useState({ source: null, routine: null })
  const [notice, setNotice] = useState('')
  const hasChanges = generated !== null && edited.source === generated
  const routine = hasChanges ? edited.routine : generated

  if (!profile) {
    return <Message text="Todavía no creaste tu rutina." action="Crear mi rutina" />
  }

  if (!routine) {
    return (
      <Message
        text="Tu perfil está incompleto. Completalo para generar la rutina."
        action="Completar mis datos"
      />
    )
  }

  const findItem = (rt, dayIndex, position) =>
    rt.days[dayIndex].exercises.find((item) => item.position === position)

  function handleSwap(dayIndex, position) {
    const before = exerciseById(findItem(routine, dayIndex, position).exerciseId)
    const next = swapExercise(routine, profile, dayIndex, position)

    if (next === routine) {
      setNotice(
        `No hay otro ejercicio disponible para reemplazar ${exerciseName(before)} con tu nivel y lugar de entrenamiento.`,
      )
      return
    }

    const after = exerciseById(findItem(next, dayIndex, position).exerciseId)
    setEdited({ source: generated, routine: next })
    setNotice(`Cambiaste ${exerciseName(before)} por ${exerciseName(after)}.`)
  }

  function handleRestore() {
    setEdited({ source: null, routine: null })
    setNotice('Volviste a la rutina original.')
  }

  const imc = calcularIMC(profile)

  const rows = [
    ['Peso', `${profile.peso} kg`],
    ['Altura', `${profile.altura} cm`],
    ['Edad', `${profile.edad} años`],
    ['Nivel', labelOf(LEVELS, profile.nivel)],
    ['Objetivo', profile.objetivos.map((o) => labelOf(GOALS, o)).join(', ')],
    ['Deporte', labelOf(SPORTS, profile.deporte)],
    ['Días', profile.dias.map((d) => labelOf(DAYS, d)).join(', ')],
    ['Duración por sesión', `${profile.duracion} min`],
    ['Lugar', labelOf(PLACES, profile.lugar)],
  ]

  return (
    <section className="py-8">
      <h1 className="text-3xl font-bold">Tu rutina</h1>
      <p className="mt-2 text-muted">
        {routine.days.length} días por semana · {profile.duracion} min por
        sesión · {labelOf(PLACES, profile.lugar)}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-4">
        <p role="status" className="text-sm text-primary">
          {notice}
        </p>
        {hasChanges && (
          <button
            type="button"
            onClick={handleRestore}
            className="rounded-btn border border-border px-3 py-1.5 text-sm font-medium text-muted transition-colors hover:text-fg"
          >
            Volver a la rutina original
          </button>
        )}
      </div>

      <div className="mt-6 space-y-6">
        {routine.days.map((day, dayIndex) => (
          <article
            key={day.dia}
            className="rounded-card border border-border bg-surface p-5 md:p-6"
          >
            <h2 className="text-xl font-semibold">
              <span className="text-primary">{DAY_NAMES[day.dia]}</span> ·{' '}
              {day.title}
            </h2>

            <details className="mt-4 rounded-btn border border-border px-4 py-3">
              <summary className="cursor-pointer text-sm font-semibold">
                Calentamiento · unos 10 minutos
              </summary>
              <ul className="mt-3 space-y-1.5 text-sm">
                {warmupFor(day).map((item) => (
                  <li key={item.id} className="flex justify-between gap-4">
                    <span>{warmupName(item)}</span>
                    <span className="shrink-0 text-muted">{item.reps}</span>
                  </li>
                ))}
              </ul>
            </details>

            <ol className="mt-4 divide-y divide-border">
              {day.exercises.map((item) => {
                const exercise = exerciseById(item.exerciseId)
                const name = exerciseName(exercise)
                return (
                  <li
                    key={item.exerciseId}
                    className="flex items-start gap-4 py-3"
                  >
                    <ExerciseImage
                      media={exercise.media}
                      alt={`Demostración: ${name}`}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-medium">{name}</p>
                      <p className="mt-0.5 text-sm text-muted">
                        {labelOf(MUSCLES, exercise.muscle)} ·{' '}
                        {labelOf(EQUIPMENT, exercise.equipment)}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        Descanso {formatRest(item.restSeconds)}
                        {item.rir != null ? ` · RIR ${item.rir}` : ''}
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-2">
                      <p className="text-sm font-medium">
                        {item.sets} × {item.reps}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleSwap(dayIndex, item.position)}
                        aria-label={`Cambiar ${name} por otro ejercicio`}
                        className="inline-flex items-center gap-1.5 rounded-btn border border-border px-2.5 py-1.5 text-xs font-medium text-muted transition-colors hover:text-fg"
                      >
                        <RefreshCw size={14} aria-hidden="true" />
                        Cambiar
                      </button>
                    </div>
                  </li>
                )
              })}
            </ol>
          </article>
        ))}
      </div>

      <section
        aria-labelledby="imc-title"
        className="mt-8 rounded-card border border-border bg-surface p-5"
      >
        <h2 id="imc-title" className="font-semibold">
          Tu IMC
        </h2>
        <p className="mt-2 flex items-baseline gap-3">
          <span className="text-3xl font-bold text-primary">
            {imc.valor.toFixed(1)}
          </span>
          {imc.etiqueta && <span className="font-medium">{imc.etiqueta}</span>}
        </p>
        <p className="mt-2 text-sm text-muted">{imc.aviso}</p>
      </section>

      <details className="mt-8 rounded-card border border-border bg-surface p-5">
        <summary className="cursor-pointer font-semibold">Ver mi perfil</summary>
        <dl className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {rows.map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>

        <Link
          to="/crear"
          className="mt-6 inline-flex items-center gap-2 rounded-btn border border-border px-4 py-2.5 font-medium text-muted transition-colors hover:text-fg"
        >
          <Pencil size={16} />
          Editar mis datos
        </Link>
      </details>
    </section>
  )
}