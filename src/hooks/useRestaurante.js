import { pedirRestaurante } from '../data/api.js'
import { useDatos } from './useDatos.js'

// UN restaurante por su id, para la ficha
export function useRestaurante(id) {
  return useDatos(pedirRestaurante, id, null)
}