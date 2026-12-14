import { EMOJI_COCINA } from '../../data/restaurantes.js'
import estilos from './Portada.module.css'

export function Portada({ cocina }) {
  return (
    <div className={estilos.portada} style={{ background: 'var(--color-primario)' }} aria-hidden="true">
      {EMOJI_COCINA[cocina] ?? '🍽️'}
    </div>
  )
}