// Ejercicios que tienen imágenes en public/exercises.
// Se bajan con: node scripts/descargar-imagenes.mjs
// Fuente: free-exercise-db (Unlicense), https://github.com/yuhonas/free-exercise-db

export const MEDIA_IDS = new Set([
  'press-banca-barra',
  'press-plano-mancuernas',
  'press-inclinado-mancuernas',
  'press-pecho-maquina',
  'flexiones',
  'aperturas-mancuernas',
  'cruces-polea',
  'dominadas',
  'jalon-pecho',
  'remo-barra',
  'remo-mancuerna',
  'remo-polea-baja',
  'remo-maquina',
  'remo-invertido',
  'superman',
  'peso-muerto',
  'press-militar-barra',
  'press-hombros-mancuernas',
  'press-hombros-maquina',
  'elevaciones-laterales',
  'pajaros',
  'face-pull',
  'curl-mancuernas',
  'curl-barra',
  'curl-martillo',
  'curl-polea',
  'fondos-banco',
  'extension-polea',
  'press-frances',
  'extension-sobre-cabeza',
  'flexiones-diamante',
  'fondos-paralelas',
  'sentadilla-barra',
  'sentadilla-goblet',
  'prensa-piernas',
  'sentadilla-libre',
  'zancadas-mancuernas',
  'zancadas-libres',
  'extension-cuadriceps',
  'peso-muerto-rumano',
  'peso-muerto-rumano-mancuernas',
  'curl-femoral',
  'hip-thrust-barra',
  'puente-gluteos',
  'patada-gluteo-polea',
  'gemelos-de-pie',
  'gemelos-maquina',
  'gemelos-mancuernas',
  'plancha',
  'crunch',
  'bicho-muerto',
  'elevacion-piernas',
  'plancha-lateral',
  'press-pallof',
])

// Dos fotos (inicio y final del movimiento) o null si no hay imagen
export function mediaFor(id) {
  return MEDIA_IDS.has(id)
    ? [`/exercises/${id}-0.jpg`, `/exercises/${id}-1.jpg`]
    : null
}