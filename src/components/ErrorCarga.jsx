export default function ErrorCarga({ mensaje = 'Ha ocurrido un error al cargar los datos.', onReintentar }) {
  return (
    <div className="vacio" role="alert">
      <p className="icono" aria-hidden="true">⚠️</p>
      <p style={{ color: 'var(--color-peligro)', fontWeight: 600 }}>{mensaje}</p>
      {onReintentar && (
        <button
          type="button"
          className="btn btn-secundario"
          onClick={onReintentar}
          style={{ marginTop: 'var(--espacio-3)' }}
        >
          Reintentar
        </button>
      )}
    </div>
  )
}