import { useNavigate, useParams } from 'react-router-dom'
import { EstrellasPulsables } from '../components/atomos/EstrellasPulsables.jsx'
import { Nota } from '../components/atomos/Nota.jsx'
import { Portada } from '../components/atomos/Portada.jsx'
import { FilaResena } from '../components/moleculas/FilaResena.jsx'
import { Vacio } from '../components/moleculas/Vacio.jsx'
import Cargando from '../components/Cargando.jsx'
import ErrorCarga from '../components/ErrorCarga.jsx'
import { useGuardados } from '../context/GuardadosContext.jsx'
import { useUsuario } from '../context/UsuarioContext.jsx'
import { useRestaurante } from '../hooks/useRestaurante.js'
import { notaMedia, resenasCon } from '../utils/restaurantes.js'


// La ficha de un restaurante (/restaurante/3).
export default function Restaurante() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { datos: restaurante, cargando, error, reintentar } = useRestaurante(id)
  const { estaGuardado, alternarGuardado } = useGuardados()
  // Mi valoración, desde el Context
  const { misValoraciones, miNota, valorar } = useUsuario()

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

  const guardado = estaGuardado(restaurante.id)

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
        <Nota valor={notaMedia(resenasCon(restaurante, misValoraciones))} />
        <span className="tag">{restaurante.cocina}</span>
        <span className="tag">{restaurante.precio}</span>
      </div>
      <p>
        📍 {restaurante.direccion} · {restaurante.barrio}
      </p>
      <button
        type="button"
        className={guardado ? 'btn btn-secundario' : 'btn'}
        aria-pressed={guardado}
        onClick={() => alternarGuardado(restaurante.id)}
      >
        {guardado ? '★ Guardado' : '☆ Guardar restaurante'}
      </button>
      <h2>Tu valoración</h2>
      <EstrellasPulsables
        valor={miNota(restaurante.id)}
        onCambio={(nota) => valorar(restaurante.id, nota)}
      />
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