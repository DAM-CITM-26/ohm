import { describe, expect, test } from 'vitest'
import { filtrarRestaurantes, notaMedia } from './restaurantes.js'

describe('notaMedia (Ainhoa)', () => {
  test('devuelve 0 si el restaurante no tiene reseñas', () => {
    expect(notaMedia([])).toBe(0)
  })

  test('calcula la media redondeada a un decimal', () => {
    const resenas = [
      { id: 1, foodieId: 1, nota: 5 },
      { id: 2, foodieId: 2, nota: 4 },
      { id: 3, foodieId: 3, nota: 4 },
    ]
    expect(notaMedia(resenas)).toBe(4.3)
  })
})

describe('filtrarRestaurantes (Ainhoa)', () => {
  const listaPrueba = [
    {
      id: 1,
      nombre: 'La Taberna del Puerto',
      cocina: 'Mediterránea',
      barrio: 'Barceloneta',
      resenas: [{ foodieId: 1, nota: 5 }],
    },
    {
      id: 2,
      nombre: 'Sakura Ramen',
      cocina: 'Japonesa',
      barrio: 'Eixample',
      resenas: [{ foodieId: 2, nota: 4 }],
    },
  ]

  test('filtra por texto en nombre o barrio sin importar mayúsculas y por cocina', () => {
    const resultado = filtrarRestaurantes(
      listaPrueba,
      { texto: '  eixample ', cocina: 'Japonesa', vista: 'Todos' },
      [1]
    )
    expect(resultado).toHaveLength(1)
    expect(resultado[0].nombre).toBe('Sakura Ramen')
  })

  test('en la vista Siguiendo devuelve solo restaurantes reseñados por foodies seguidos', () => {
    const resultado = filtrarRestaurantes(
      listaPrueba,
      { texto: '', cocina: 'Todas', vista: 'Siguiendo' },
      [1]
    )
    expect(resultado).toHaveLength(1)
    expect(resultado[0].id).toBe(1)
  })
})