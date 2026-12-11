import { pedirFoodie } from '../data/api.js'
import { useDatos } from './useDatos.js'

// UN Foodie por su id, para su perfil
export function useFoodie(id) {
  return useDatos(pedirFoodie, id, null)
}