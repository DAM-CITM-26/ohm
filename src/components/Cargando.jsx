import estilos from './Cargando.module.css'

export default function Cargando({ mensaje = 'Cargando...' }) {
  return (
    <div className={estilos.vacio} role="status">
      <p className={estilos.icono} aria-hidden="true">⏳</p>
      <p>{mensaje}</p>
    </div>
  )
}