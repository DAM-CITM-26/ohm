import { ListaRestaurantes } from '../components/organismos/ListaRestaurantes.jsx'
import Cargando from '../components/Cargando.jsx'
import ErrorCarga from '../components/Error.jsx'
import { useGuardados } from '../context/GuardadosContext.jsx'
import { SIGUIENDO } from '../data/restaurantes.js'
import { useRestaurantes } from '../hooks/useRestaurantes.js'

export default function Guardados() {
  const { datos, cargando, error, reintentar } = useRestaurantes()
  const { guardados } = useGuardados()

  if (cargando) return <Cargando mensaje="Cargando guardados…" />
  if (error) return <ErrorCarga mensaje={error} onReintentar={reintentar} />

  const restaurantesGuardados = datos.filter((restaurante) =>
    guardados.includes(restaurante.id)
  )

  return (
    <section className="stack">
      <h2>Guardados</h2>
      <p className="card-meta">
        {restaurantesGuardados.length}{' '}
        {restaurantesGuardados.length === 1 ? 'restaurante guardado' : 'restaurantes guardados'}
      </p>
      <ListaRestaurantes
        restaurantes={restaurantesGuardados}
        siguiendo={SIGUIENDO}
        textoVacio="Todavía no has guardado ningún restaurante."
      />
    </section>
  )
}