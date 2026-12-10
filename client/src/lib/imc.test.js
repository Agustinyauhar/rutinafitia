import test from 'node:test'
import assert from 'node:assert/strict'

import { calcularIMC } from './imc.js'

test('calcula el IMC y lo redondea a un decimal', () => {
  const result = calcularIMC({ peso: 70, altura: 175, edad: 25 })
  assert.equal(result.valor, 22.9)
  assert.equal(result.categoria, 'normal')
})

test('clasifica bajo peso, sobrepeso y obesidad', () => {
  assert.equal(calcularIMC({ peso: 50, altura: 180, edad: 30 }).categoria, 'bajo-peso')
  assert.equal(calcularIMC({ peso: 85, altura: 175, edad: 30 }).categoria, 'sobrepeso')
  assert.equal(calcularIMC({ peso: 95, altura: 170, edad: 30 }).categoria, 'obesidad')
})

test('respeta los límites exactos de cada categoría', () => {
  assert.equal(calcularIMC({ peso: 74, altura: 200, edad: 30 }).categoria, 'normal')
  assert.equal(calcularIMC({ peso: 100, altura: 200, edad: 30 }).categoria, 'sobrepeso')
  assert.equal(calcularIMC({ peso: 120, altura: 200, edad: 30 }).categoria, 'obesidad')
})

test('en menores de 18 años da el valor pero no lo clasifica', () => {
  const result = calcularIMC({ peso: 60, altura: 170, edad: 16 })
  assert.equal(result.valor, 20.8)
  assert.equal(result.clasificable, false)
  assert.equal(result.categoria, null)
  assert.ok(result.aviso.length > 0)
})

test('acepta números escritos como texto', () => {
  assert.equal(calcularIMC({ peso: '70', altura: '175', edad: '25' }).valor, 22.9)
})

test('rechaza peso o altura que no sean positivos', () => {
  assert.throws(() => calcularIMC({ peso: 0, altura: 175, edad: 25 }), RangeError)
  assert.throws(() => calcularIMC({ peso: 70, altura: -1, edad: 25 }), RangeError)
})