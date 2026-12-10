// Descarga las imágenes de los ejercicios desde free-exercise-db
// (https://github.com/yuhonas/free-exercise-db, licencia Unlicense / dominio público)
// y las guarda en public/exercises con el id de nuestro catálogo.
//
// Uso (desde la carpeta client):  node scripts/descargar-imagenes.mjs

import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

const BASE = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main'
const OUT_DIR = process.argv[2] ?? 'public/exercises'

// id de RutinaFit -> id del ejercicio en free-exercise-db
const MAPPING = {
  'press-banca-barra': 'Barbell_Bench_Press_-_Medium_Grip',
  'press-plano-mancuernas': 'Dumbbell_Bench_Press',
  'press-inclinado-mancuernas': 'Incline_Dumbbell_Press',
  'press-pecho-maquina': 'Machine_Bench_Press',
  flexiones: 'Pushups',
  'aperturas-mancuernas': 'Dumbbell_Flyes',
  'cruces-polea': 'Cable_Crossover',
  dominadas: 'Pullups',
  'jalon-pecho': 'Wide-Grip_Lat_Pulldown',
  'remo-barra': 'Bent_Over_Barbell_Row',
  'remo-mancuerna': 'One-Arm_Dumbbell_Row',
  'remo-polea-baja': 'Seated_Cable_Rows',
  'remo-maquina': 'Leverage_Iso_Row',
  'remo-invertido': 'Inverted_Row',
  superman: 'Superman',
  'peso-muerto': 'Barbell_Deadlift',
  'press-militar-barra': 'Standing_Military_Press',
  'press-hombros-mancuernas': 'Dumbbell_Shoulder_Press',
  'press-hombros-maquina': 'Machine_Shoulder_Military_Press',
  'elevaciones-laterales': 'Side_Lateral_Raise',
  pajaros: 'Seated_Bent-Over_Rear_Delt_Raise',
  'face-pull': 'Face_Pull',
  'curl-mancuernas': 'Dumbbell_Bicep_Curl',
  'curl-barra': 'Barbell_Curl',
  'curl-martillo': 'Hammer_Curls',
  'curl-polea': 'Standing_Biceps_Cable_Curl',
  'fondos-banco': 'Bench_Dips',
  'extension-polea': 'Triceps_Pushdown',
  'press-frances': 'EZ-Bar_Skullcrusher',
  'extension-sobre-cabeza': 'Standing_Dumbbell_Triceps_Extension',
  'flexiones-diamante': 'Push-Ups_-_Close_Triceps_Position',
  'fondos-paralelas': 'Parallel_Bar_Dip',
  'sentadilla-barra': 'Barbell_Squat',
  'sentadilla-goblet': 'Goblet_Squat',
  'prensa-piernas': 'Leg_Press',
  'sentadilla-libre': 'Bodyweight_Squat',
  'zancadas-mancuernas': 'Dumbbell_Lunges',
  'zancadas-libres': 'Bodyweight_Walking_Lunge',
  'extension-cuadriceps': 'Leg_Extensions',
  'peso-muerto-rumano': 'Romanian_Deadlift',
  'peso-muerto-rumano-mancuernas': 'Stiff-Legged_Dumbbell_Deadlift',
  'curl-femoral': 'Lying_Leg_Curls',
  'hip-thrust-barra': 'Barbell_Hip_Thrust',
  'puente-gluteos': 'Butt_Lift_Bridge',
  'patada-gluteo-polea': 'One-Legged_Cable_Kickback',
  'gemelos-de-pie': 'Standing_Calf_Raises',
  'gemelos-maquina': 'Seated_Calf_Raise',
  'gemelos-mancuernas': 'Standing_Dumbbell_Calf_Raise',
  plancha: 'Plank',
  crunch: 'Crunches',
  'bicho-muerto': 'Dead_Bug',
  'elevacion-piernas': 'Flat_Bench_Lying_Leg_Raise',
  'plancha-lateral': 'Side_Bridge',
  'press-pallof': 'Pallof_Press',
}

async function download(url, file) {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`${response.status} ${url}`)
  await writeFile(file, Buffer.from(await response.arrayBuffer()))
}

await mkdir(OUT_DIR, { recursive: true })

let ok = 0
const failed = []

for (const [id, sourceId] of Object.entries(MAPPING)) {
  try {
    for (const frame of [0, 1]) {
      await download(
        `${BASE}/exercises/${sourceId}/${frame}.jpg`,
        path.join(OUT_DIR, `${id}-${frame}.jpg`),
      )
    }
    ok += 1
  } catch (error) {
    failed.push(`${id}: ${error.message}`)
  }
}

console.log(`Listo: ${ok} de ${Object.keys(MAPPING).length} ejercicios con imagen.`)
if (failed.length > 0) {
  console.log('No se pudieron bajar:')
  for (const line of failed) console.log(`  - ${line}`)
}