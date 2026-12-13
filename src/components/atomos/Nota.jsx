import estilos from './Nota.module.css'

export function Nota({ valor }) {
  return (
    <span className={estilos.estrellas} aria-label={`Nota media ${valor} de 5`}>
      ★ {valor}
    </span>
  )
}