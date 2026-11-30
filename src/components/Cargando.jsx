export default function Cargando({ mensaje = 'Cargando...' }) {
  return (
    <div className="vacio" role="status">
      <p className="icono" aria-hidden="true">⏳</p>
      <p>{mensaje}</p>
    </div>
  )
}