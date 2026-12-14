import estilos from './Vacio.module.css'

export function Vacio({ icono, texto }) {
  return (
    <div className={estilos.vacio}>
      <p className={estilos.icono} aria-hidden="true">
        {icono}
      </p>
      <p>{texto}</p>
    </div>
  )
}