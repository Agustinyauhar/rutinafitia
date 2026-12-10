// Base de ejercicios de RutinaFit (Sem 5).
// Mismo esquema que la tabla `exercises` de docs/diseno.md, para poder pasarla
// a SQLite más adelante. `media` trae las dos fotos del ejercicio (ver media.js)
// o null si todavía no tiene imagen.

import { mediaFor } from "./media.js";

export const MUSCLES = [
  { value: "pecho", label: "Pecho" },
  { value: "espalda", label: "Espalda" },
  { value: "hombros", label: "Hombros" },
  { value: "biceps", label: "Bíceps" },
  { value: "triceps", label: "Tríceps" },
  { value: "cuadriceps", label: "Cuádriceps" },
  { value: "isquios", label: "Isquiotibiales" },
  { value: "gluteos", label: "Glúteos" },
  { value: "gemelos", label: "Gemelos" },
  { value: "core", label: "Abdomen y core" },
];

export const EQUIPMENT = [
  { value: "peso-corporal", label: "Peso corporal" },
  { value: "mancuernas", label: "Mancuernas" },
  { value: "barra", label: "Barra" },
  { value: "maquina", label: "Máquina" },
  { value: "polea", label: "Polea" },
  { value: "banda", label: "Banda elástica" },
  { value: "barra-fija", label: "Barra fija" },
  { value: "paralelas", label: "Paralelas" },
];

export const LEVEL_RANK = { principiante: 0, intermedio: 1, avanzado: 2 };

// Equipamiento disponible según dónde entrena la persona (null = todo)
const EQUIPMENT_BY_PLACE = {
  gimnasio: null,
  "casa-equipo": ["peso-corporal", "mancuernas", "banda", "barra-fija"],
  "casa-sin-equipo": ["peso-corporal"],
};

const ex = (id, muscle, equipment, level, type, es, en, it) => ({
  id,
  muscle,
  equipment,
  level,
  type,
  name: { es, en, it },
  media: mediaFor(id),
});

export const EXERCISES = [
  // Pecho
  ex("press-banca-barra", "pecho", "barra", "intermedio", "compuesto", "Press de banca con barra", "Barbell bench press", "Panca piana con bilanciere"),
  ex("press-plano-mancuernas", "pecho", "mancuernas", "principiante", "compuesto", "Press plano con mancuernas", "Dumbbell bench press", "Panca piana con manubri"),
  ex("press-inclinado-mancuernas", "pecho", "mancuernas", "intermedio", "compuesto", "Press inclinado con mancuernas", "Incline dumbbell press", "Panca inclinata con manubri"),
  ex("press-pecho-maquina", "pecho", "maquina", "principiante", "compuesto", "Press de pecho en máquina", "Machine chest press", "Chest press alla macchina"),
  ex("flexiones", "pecho", "peso-corporal", "principiante", "compuesto", "Flexiones de brazos", "Push-ups", "Flessioni"),
  ex("aperturas-mancuernas", "pecho", "mancuernas", "intermedio", "aislamiento", "Aperturas con mancuernas", "Dumbbell flyes", "Croci con manubri"),
  ex("cruces-polea", "pecho", "polea", "intermedio", "aislamiento", "Cruces en polea", "Cable crossover", "Croci ai cavi"),

  // Espalda
  ex("dominadas", "espalda", "barra-fija", "avanzado", "compuesto", "Dominadas", "Pull-ups", "Trazioni alla sbarra"),
  ex("jalon-pecho", "espalda", "polea", "principiante", "compuesto", "Jalón al pecho", "Lat pulldown", "Lat machine"),
  ex("remo-barra", "espalda", "barra", "intermedio", "compuesto", "Remo con barra", "Barbell row", "Rematore con bilanciere"),
  ex("remo-mancuerna", "espalda", "mancuernas", "principiante", "compuesto", "Remo con mancuerna a una mano", "One-arm dumbbell row", "Rematore con manubrio"),
  ex("remo-polea-baja", "espalda", "polea", "principiante", "compuesto", "Remo en polea baja", "Seated cable row", "Rematore al cavo basso"),
  ex("remo-maquina", "espalda", "maquina", "principiante", "compuesto", "Remo en máquina", "Machine row", "Rematore alla macchina"),
  ex("remo-banda", "espalda", "banda", "principiante", "compuesto", "Remo con banda elástica", "Resistance band row", "Rematore con elastico"),
  ex("remo-invertido", "espalda", "peso-corporal", "intermedio", "compuesto", "Remo invertido bajo una mesa", "Inverted row", "Rematore inverso"),
  ex("superman", "espalda", "peso-corporal", "principiante", "aislamiento", "Superman (extensión lumbar)", "Superman hold", "Superman"),
  ex("peso-muerto", "espalda", "barra", "avanzado", "compuesto", "Peso muerto convencional", "Conventional deadlift", "Stacco da terra"),

  // Hombros
  ex("press-militar-barra", "hombros", "barra", "intermedio", "compuesto", "Press militar con barra", "Barbell overhead press", "Lento avanti con bilanciere"),
  ex("press-hombros-mancuernas", "hombros", "mancuernas", "principiante", "compuesto", "Press de hombros con mancuernas", "Dumbbell shoulder press", "Lento avanti con manubri"),
  ex("press-hombros-maquina", "hombros", "maquina", "principiante", "compuesto", "Press de hombros en máquina", "Machine shoulder press", "Shoulder press alla macchina"),
  ex("elevaciones-laterales", "hombros", "mancuernas", "principiante", "aislamiento", "Elevaciones laterales", "Lateral raises", "Alzate laterali"),
  ex("pajaros", "hombros", "mancuernas", "intermedio", "aislamiento", "Pájaros (deltoide posterior)", "Rear delt fly", "Alzate posteriori con manubri"),
  ex("flexiones-pike", "hombros", "peso-corporal", "intermedio", "compuesto", "Flexiones pike", "Pike push-ups", "Flessioni pike"),
  ex("face-pull", "hombros", "polea", "intermedio", "aislamiento", "Face pull", "Face pull", "Face pull"),

  // Bíceps
  ex("curl-mancuernas", "biceps", "mancuernas", "principiante", "aislamiento", "Curl de bíceps con mancuernas", "Dumbbell biceps curl", "Curl con manubri"),
  ex("curl-barra", "biceps", "barra", "principiante", "aislamiento", "Curl con barra", "Barbell curl", "Curl con bilanciere"),
  ex("curl-martillo", "biceps", "mancuernas", "principiante", "aislamiento", "Curl martillo", "Hammer curl", "Curl a martello"),
  ex("curl-polea", "biceps", "polea", "intermedio", "aislamiento", "Curl en polea", "Cable curl", "Curl ai cavi"),
  ex("curl-banda", "biceps", "banda", "principiante", "aislamiento", "Curl con banda elástica", "Resistance band curl", "Curl con elastico"),

  // Tríceps
  ex("fondos-banco", "triceps", "peso-corporal", "principiante", "compuesto", "Fondos en banco", "Bench dips", "Dip su panca"),
  ex("extension-polea", "triceps", "polea", "principiante", "aislamiento", "Extensión de tríceps en polea", "Cable triceps pushdown", "Pushdown ai cavi"),
  ex("press-frances", "triceps", "barra", "intermedio", "aislamiento", "Press francés", "Skull crushers", "French press"),
  ex("extension-sobre-cabeza", "triceps", "mancuernas", "principiante", "aislamiento", "Extensión de tríceps sobre la cabeza", "Overhead triceps extension", "Estensione tricipiti sopra la testa"),
  ex("flexiones-diamante", "triceps", "peso-corporal", "intermedio", "compuesto", "Flexiones diamante", "Diamond push-ups", "Flessioni a diamante"),
  ex("fondos-paralelas", "triceps", "paralelas", "avanzado", "compuesto", "Fondos en paralelas", "Parallel bar dips", "Dip alle parallele"),

  // Cuádriceps
  ex("sentadilla-barra", "cuadriceps", "barra", "intermedio", "compuesto", "Sentadilla con barra", "Barbell back squat", "Squat con bilanciere"),
  ex("sentadilla-goblet", "cuadriceps", "mancuernas", "principiante", "compuesto", "Sentadilla goblet", "Goblet squat", "Goblet squat"),
  ex("prensa-piernas", "cuadriceps", "maquina", "principiante", "compuesto", "Prensa de piernas", "Leg press", "Leg press"),
  ex("sentadilla-libre", "cuadriceps", "peso-corporal", "principiante", "compuesto", "Sentadilla con peso corporal", "Bodyweight squat", "Squat a corpo libero"),
  ex("zancadas-mancuernas", "cuadriceps", "mancuernas", "intermedio", "compuesto", "Zancadas con mancuernas", "Dumbbell lunges", "Affondi con manubri"),
  ex("zancadas-libres", "cuadriceps", "peso-corporal", "principiante", "compuesto", "Zancadas sin peso", "Bodyweight lunges", "Affondi a corpo libero"),
  ex("extension-cuadriceps", "cuadriceps", "maquina", "principiante", "aislamiento", "Extensión de cuádriceps", "Leg extension", "Leg extension"),
  ex("sentadilla-bulgara", "cuadriceps", "mancuernas", "avanzado", "compuesto", "Sentadilla búlgara", "Bulgarian split squat", "Squat bulgaro"),

  // Isquiotibiales
  ex("peso-muerto-rumano", "isquios", "barra", "intermedio", "compuesto", "Peso muerto rumano", "Romanian deadlift", "Stacco rumeno"),
  ex("peso-muerto-rumano-mancuernas", "isquios", "mancuernas", "principiante", "compuesto", "Peso muerto rumano con mancuernas", "Dumbbell Romanian deadlift", "Stacco rumeno con manubri"),
  ex("curl-femoral", "isquios", "maquina", "principiante", "aislamiento", "Curl femoral acostado", "Lying leg curl", "Leg curl da sdraiati"),
  ex("peso-muerto-una-pierna", "isquios", "peso-corporal", "intermedio", "compuesto", "Peso muerto a una pierna", "Single-leg Romanian deadlift", "Stacco rumeno a una gamba"),

  // Glúteos
  ex("hip-thrust-barra", "gluteos", "barra", "intermedio", "compuesto", "Hip thrust con barra", "Barbell hip thrust", "Hip thrust con bilanciere"),
  ex("hip-thrust-mancuerna", "gluteos", "mancuernas", "principiante", "compuesto", "Hip thrust con mancuerna", "Dumbbell hip thrust", "Hip thrust con manubrio"),
  ex("puente-gluteos", "gluteos", "peso-corporal", "principiante", "compuesto", "Puente de glúteos", "Glute bridge", "Ponte glutei"),
  ex("patada-gluteo-polea", "gluteos", "polea", "intermedio", "aislamiento", "Patada de glúteo en polea", "Cable glute kickback", "Kickback ai cavi"),
  ex("abduccion-banda", "gluteos", "banda", "principiante", "aislamiento", "Abducción de cadera con banda", "Banded hip abduction", "Abduzione dell'anca con elastico"),

  // Gemelos
  ex("gemelos-de-pie", "gemelos", "peso-corporal", "principiante", "aislamiento", "Elevación de talones de pie", "Standing calf raise", "Calf raise in piedi"),
  ex("gemelos-maquina", "gemelos", "maquina", "principiante", "aislamiento", "Elevación de gemelos en máquina", "Machine calf raise", "Calf raise alla macchina"),
  ex("gemelos-mancuernas", "gemelos", "mancuernas", "principiante", "aislamiento", "Elevación de talones con mancuernas", "Dumbbell calf raise", "Calf raise con manubri"),

  // Core
  ex("plancha", "core", "peso-corporal", "principiante", "aislamiento", "Plancha", "Plank", "Plank"),
  ex("crunch", "core", "peso-corporal", "principiante", "aislamiento", "Abdominales crunch", "Crunch", "Crunch addominali"),
  ex("bicho-muerto", "core", "peso-corporal", "principiante", "aislamiento", "Bicho muerto", "Dead bug", "Dead bug"),
  ex("elevacion-piernas", "core", "peso-corporal", "intermedio", "aislamiento", "Elevación de piernas acostado", "Lying leg raise", "Sollevamento gambe da sdraiati"),
  ex("plancha-lateral", "core", "peso-corporal", "intermedio", "aislamiento", "Plancha lateral", "Side plank", "Plank laterale"),
  ex("press-pallof", "core", "polea", "intermedio", "aislamiento", "Press Pallof", "Pallof press", "Pallof press"),
];

// Ejercicios disponibles según lugar, nivel (hasta ese nivel) y grupo muscular
export function getExercises({ lugar = "", nivel = "", muscle = "" } = {}) {
  const allowedEquipment = lugar ? EQUIPMENT_BY_PLACE[lugar] ?? null : null;
  const maxRank = nivel ? LEVEL_RANK[nivel] ?? 2 : 2;

  return EXERCISES.filter(
    (exercise) =>
      (!muscle || exercise.muscle === muscle) &&
      (!allowedEquipment || allowedEquipment.includes(exercise.equipment)) &&
      LEVEL_RANK[exercise.level] <= maxRank,
  );
}

export function exerciseName(exercise, lang = "es") {
  return exercise.name[lang] ?? exercise.name.es;
}