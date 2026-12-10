import { useMemo } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Pencil } from 'lucide-react'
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
  const routine = useMemo(
    () => (isValid ? generateRoutine(profile) : null),
    [isValid, profile],
  )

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

      <div className="mt-8 space-y-6">
        {routine.days.map((day) => (
          <article
            key={day.dia}
            className="rounded-card border border-border bg-surface p-5 md:p-6"
          >
            <h2 className="text-xl font-semibold">
              <span className="text-primary">{DAY_NAMES[day.dia]}</span> ·{' '}
              {day.title}
            </h2>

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
                    <p className="shrink-0 text-sm font-medium">
                      {item.sets} × {item.reps}
                    </p>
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