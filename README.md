# RutinaFit

Generador de rutinas de gimnasio con IA, personalizadas según peso, altura, objetivo, deporte y días disponibles.

Proyecto Final - Tecnicatura en Programación.

## Objetivo
Permitir que cualquier persona obtenga una rutina de entrenamiento adaptada a sus necesidades, de forma gratuita.

## Requisitos

### Requisitos funcionales
- **RF1:** el usuario completa un formulario con peso, altura, edad, objetivo, deporte, nivel y días disponibles.
- **RF2:** el sistema valida los datos ingresados (rangos, campos obligatorios).
- **RF3:** el sistema genera una rutina semanal según el perfil (ejercicios, series, repeticiones y descanso).
- **RF4:** la rutina muestra cada ejercicio con su imagen o gif.
- **RF5:** el usuario puede regenerar un ejercicio individual.
- **RF6:** el sistema incluye calentamiento según el día de entrenamiento.
- **RF7:** el usuario puede registrar su progreso (pesos y repeticiones).
- **RF8:** el usuario puede ver el historial de rutinas generadas.
- **RF9:** el usuario puede compartir su rutina mediante un enlace.
- **RF10:** la aplicación está disponible en español, inglés e italiano.
- **RF11:** el usuario puede instalar la app (PWA) y recibir recordatorios de entrenamiento.
- **RF12:** el sistema calcula y muestra el IMC del usuario, con una aclaración sobre sus límites (no se clasifica en menores de 18 años).

### Requisitos no funcionales
- **RNF1 Usabilidad:** interfaz clara, que se entienda sin instrucciones.
- **RNF2 Responsive:** funciona bien en celular, tablet y escritorio.
- **RNF3 Rendimiento:** la rutina se genera en menos de 3 segundos.
- **RNF4 Accesibilidad:** contraste adecuado, etiquetas en formularios y navegación con teclado.
- **RNF5 Compatibilidad:** funciona en las versiones actuales de Chrome, Firefox, Edge y Safari.
- **RNF6 Mantenibilidad:** código organizado, comentado y versionado en GitHub.
- **RNF7 Privacidad:** no se piden datos sensibles innecesarios y se avisa cómo se usan los datos.

## Tecnologías
- Front: React, Vite, Tailwind CSS, React Router, react-i18next
- Back: Node.js + Express
- Base de datos: SQLite
- Extras: PWA, Chart.js, Netlify y Render para el deploy

## Funcionalidades actuales
- Layout responsive (barra lateral en escritorio, barra inferior en celular) con tema oscuro y claro.
- Formulario de perfil en 3 pasos (datos, objetivo y disponibilidad) con barra de progreso.
- Validaciones con mensajes de error claros y accesibles (teclado y lectores de pantalla).
- Guardado local del perfil y de un borrador, para no perder los datos al recargar.
- Pantalla "Tu rutina" con la rutina semanal generada: cada ejercicio muestra su imagen, series, repeticiones, descanso y RIR. También incluye el perfil guardado.
- Catálogo de 61 ejercicios en español, inglés e italiano, con filtros por grupo muscular, lugar de entrenamiento y nivel.
- Generador de rutinas v2: reparte los días elegidos en una división de entrenamiento (cuerpo completo, empuje/tirón/piernas, tren superior/inferior) y elige ejercicios según lugar, nivel y objetivo.
- Prescripción por reglas: series, repeticiones, RIR y descanso según el objetivo principal y el nivel, con ejercicios por tiempo medidos en segundos.
- El deporte que practica la persona adelanta los músculos que más usa dentro de cada sesión.
- Cálculo del IMC con categorías de la OMS para adultos y aviso de límites (en menores de 18 años no se clasifica).
- Imágenes de los ejercicios (54 de 61) que se alternan entre el inicio y el final del movimiento.
- Cambiar un ejercicio por otro del mismo músculo, lugar y nivel, sin repetir los del día, con botón para volver a la rutina original (RF5).
- Calentamiento por día de entrenamiento según los músculos trabajados (RF6).
- Pruebas automáticas (37): `node --test "src/lib/*.test.js"` (desde `client`).

## Documentación
El diseño (paleta, wireframes, arquitectura, endpoints y modelo de datos) está en [`docs/diseno.md`](docs/diseno.md).

## Cómo correrlo en local
1. Clonar el repositorio
2. `cd client`
3. `npm install`
4. `npm run dev` y abrir http://localhost:5173

Las imágenes de los ejercicios ya vienen en el repositorio. Para volver a bajarlas: `node scripts/descargar-imagenes.mjs` (desde `client`).

## Estado del proyecto
- [x] Sem 1: setup, repositorio y requisitos
- [x] Sem 2: diseño, arquitectura y modelo de datos
- [x] Sem 3: maquetado base (layout responsive, navegación, tema oscuro/claro)
- [x] Sem 4: formulario de usuario con validaciones
- [x] Sem 5: base de ejercicios
- [x] Sem 6: algoritmo de rutinas v1
- [x] Sem 7: algoritmo v2 (series, repeticiones, RIR y nivel)
- [x] Sem 8: IMC e imágenes de ejercicios
- [x] Sem 9: regenerar ejercicio y calentamiento

## Seguimiento
El avance semanal se registra en Trello: https://trello.com/b/HhoyGoAQ/proyecto-final

## Créditos
Las imágenes de los ejercicios provienen de [free-exercise-db](https://github.com/yuhonas/free-exercise-db), un proyecto de dominio público (licencia Unlicense).

## Autor
Agustin