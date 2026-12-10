// Cálculo del índice de masa corporal (RF12).
// Es una referencia general: no distingue masa muscular de grasa y no sirve
// para diagnosticar. En menores de 18 años se muestra el valor, pero no se clasifica.

export const IMC_CATEGORIES = {
  'bajo-peso': 'Bajo peso',
  normal: 'Peso normal',
  sobrepeso: 'Sobrepeso',
  obesidad: 'Obesidad',
}

// Categorías de la OMS para adultos
function categoryOf(value) {
  if (value < 18.5) return 'bajo-peso'
  if (value < 25) return 'normal'
  if (value < 30) return 'sobrepeso'
  return 'obesidad'
}

// peso en kg, altura en cm. Devuelve:
// { valor, categoria, etiqueta, clasificable, aviso }
export function calcularIMC({ peso, altura, edad }) {
  const kg = Number(peso)
  const cm = Number(altura)

  if (!(kg > 0) || !(cm > 0)) {
    throw new RangeError('El peso y la altura tienen que ser mayores que cero.')
  }

  const raw = kg / (cm / 100) ** 2
  const valor = Math.round(raw * 10) / 10
  const clasificable = Number(edad) >= 18

  if (!clasificable) {
    return {
      valor,
      categoria: null,
      etiqueta: null,
      clasificable,
      aviso:
        'En menores de 18 años el IMC se interpreta con tablas por edad y sexo, así que no lo clasificamos acá.',
    }
  }

  const categoria = categoryOf(raw)
  return {
    valor,
    categoria,
    etiqueta: IMC_CATEGORIES[categoria],
    clasificable,
    aviso:
      'El IMC es sólo una referencia: no distingue músculo de grasa y no reemplaza la consulta con un profesional de la salud.',
  }
}