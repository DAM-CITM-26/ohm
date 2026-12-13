import { describe, expect, test } from 'vitest'
import { restaurantesDeFoodie } from './restaurantes.js'

describe('restaurantesDeFoodie (Lucia)', () => {
  const restaurantes = [
    { id: 1, nombre: 'A', resenas: [{ foodieId: 1, nota: 5 }, { foodieId: 2, nota: 4 }] },
    { id: 2, nombre: 'B', resenas: [{ foodieId: 2, nota: 3 }] },
    { id: 3, nombre: 'C', resenas: [] },
  ]

  test('devuelve los restaurantes que ha reseñado ese Foodie', () => {
    const resultado = restaurantesDeFoodie(restaurantes, 2)
    expect(resultado).toHaveLength(2)
    expect(resultado.map((restaurante) => restaurante.id)).toEqual([1, 2])
  })

  test('no incluye los restaurantes que ha reseñado otro Foodie', () => {
    const resultado = restaurantesDeFoodie(restaurantes, 1)
    expect(resultado).toHaveLength(1)
    expect(resultado[0].nombre).toBe('A')
  })

  test('devuelve una lista vacía si el Foodie no ha reseñado ninguno', () => {
    expect(restaurantesDeFoodie(restaurantes, 99)).toEqual([])
  })
})