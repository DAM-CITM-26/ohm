import { pedirRestaurantes } from '../data/api.js'
import { useDatos } from './useDatos.js'

// La lista de restaurantes (empieza vacía)
export function useRestaurantes() {
  return useDatos(pedirRestaurantes, null, [])
}