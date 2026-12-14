import estilos from './Chip.module.css'

export function Chip({ texto, activo, onClick }) {
  return (
    <button
      type="button"
      className={activo ? `${estilos.chip} ${estilos.activo}` : estilos.chip}
      aria-pressed={activo}
      onClick={onClick}
    >
      {texto}
    </button>
  )
}