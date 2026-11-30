import { useNavigate, useParams } from 'react-router-dom'
import { Nota } from '../components/atomos/Nota.jsx'
import { Portada } from '../components/atomos/Portada.jsx'
import { FilaResena } from '../components/moleculas/FilaResena.jsx'
import { Vacio } from '../components/moleculas/Vacio.jsx'
import Cargando from '../components/Cargando.jsx'
import ErrorCarga from '../components/Error.jsx'
import { useRestaurante } from '../hooks/useRestaurante.js'
import { notaMedia } from '../utils/restaurantes.js'

// La ficha de un restaurante (/restaurante/3). Guardar y valorar llegan en el Sprint 3.
export default function Restaurante() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { datos: restaurante, cargando, error, reintentar } = useRestaurante(id)

  if (cargando) return <Cargando mensaje="Cargando restaurante…" />

  if (error === 'Ese restaurante no existe') {
    return (
      <section className="stack">
        <Vacio icono="🧭" texto="Este restaurante no existe." />
        <button type="button" className="btn" onClick={() => navigate('/')}>
          Volver al inicio
        </button>
      </section>
    )
  }
  if (error) return <ErrorCarga mensaje={error} onReintentar={reintentar} />

  return (
    <article className="stack">
      <button type="button" className="btn btn-secundario" onClick={() => navigate(-1)}>
        ← Volver
      </button>
      <h2>{restaurante.nombre}</h2>
      <div className="card">
        <Portada cocina={restaurante.cocina} />
      </div>
      <div className="row">
        <Nota valor={notaMedia(restaurante.resenas)} />
        <span className="tag">{restaurante.cocina}</span>
        <span className="tag">{restaurante.precio}</span>
      </div>
      <p>
        📍 {restaurante.direccion} · {restaurante.barrio}
      </p>
      <h2>Reseñas</h2>
      {restaurante.resenas.length === 0 ? (
        <Vacio icono="✍️" texto="Todavía no hay reseñas." />
      ) : (
        <ul className="list">
          {restaurante.resenas.map((resena) => (
            <FilaResena key={resena.id} resena={resena} />
          ))}
        </ul>
      )}
    </article>
  )
}