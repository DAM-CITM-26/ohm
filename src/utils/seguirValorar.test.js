import { describe, expect, test } from 'vitest'
import { alternarId, resenasCon, valorarRestaurante } from './restaurantes.js'

describe('alternarId (Arnau)', () => {
  test('sigue a un Foodie que no seguía', () => {
    expect(alternarId([1, 3], 5)).toEqual([1, 3, 5])
  })

  test('deja de seguir a un Foodie que ya seguía, sin repetir', () => {
    expect(alternarId([1, 3], 3)).toEqual([1])
  })

  test('con la lista vacía, empieza a seguir', () => {
    expect(alternarId([], 2)).toEqual([2])
  })
})

describe('valorarRestaurante (Arnau)', () => {
  test('añade mi nota a un restaurante sin valorar', () => {
    expect(valorarRestaurante([], 7, 4)).toEqual([{ restauranteId: 7, nota: 4 }])
  })

  test('si ya lo había valorado, cambia la nota y no la repite', () => {
    const antes = [{ restauranteId: 7, nota: 4 }]
    expect(valorarRestaurante(antes, 7, 2)).toEqual([{ restauranteId: 7, nota: 2 }])
  })
})

describe('resenasCon (Arnau)', () => {
  const restaurante = { id: 7, resenas: [{ foodieId: 1, nota: 5 }] }

  test('añade mi valoración a las reseñas', () => {
    const resultado = resenasCon(restaurante, [{ restauranteId: 7, nota: 3 }])
    expect(resultado).toHaveLength(2)
    expect(resultado[1].nota).toBe(3)
  })

  test('si no lo he valorado, deja las reseñas igual', () => {
    expect(resenasCon(restaurante, [{ restauranteId: 9, nota: 3 }])).toEqual(restaurante.resenas)
  })
})