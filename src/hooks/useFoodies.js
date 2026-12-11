import { pedirFoodies } from '../data/api.js'
import { useDatos } from './useDatos.js'

// La lista de Foodies (empieza vacía)
export function useFoodies() {
  return useDatos(pedirFoodies, null, [])
}