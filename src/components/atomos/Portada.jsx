import { EMOJI_COCINA } from '../../data/restaurantes.js'

export function Portada({ cocina }) {
  return (
    <div className="portada" style={{ background: 'var(--color-primario)' }} aria-hidden="true">
      {EMOJI_COCINA[cocina] ?? '🍽️'}
    </div>
  )
}
