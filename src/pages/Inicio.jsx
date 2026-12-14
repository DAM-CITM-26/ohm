
import { useState } from 'react'
import { Buscador } from '../components/moleculas/Buscador.jsx'
import { Chips } from '../components/moleculas/Chips.jsx'
import { ListaRestaurantes } from '../components/organismos/ListaRestaurantes.jsx'
import Cargando from '../components/Cargando.jsx'
import ErrorCarga from '../components/ErrorCarga.jsx'
import { useUsuario } from '../context/UsuarioContext.jsx'
import { useRestaurantes } from '../hooks/useRestaurantes.js'
import { cocinasDe, filtrarRestaurantes } from '../utils/restaurantes.js'

export default function Inicio() {
  // Los restaurantes llegan de la API a través del hook
  const { datos, cargando, error, reintentar } = useRestaurantes()
  // Los Foodies que sigo, desde el Context (para el chip «Siguiendo»)
  const { siguiendo } = useUsuario()

  // Lo que cambia mientras se usa la pantalla
  const [texto, setTexto] = useState('')
  const [vista, setVista] = useState('Todos')
  const [cocina, setCocina] = useState('Todas')

  if (cargando) return <Cargando mensaje="Cargando restaurantes…" />
  if (error) return <ErrorCarga mensaje={error} onReintentar={reintentar} />

  // Valor calculado: no es estado, se recalcula en cada render
  const restaurantes = filtrarRestaurantes(datos, { texto, cocina, vista }, siguiendo)

  return (
    <section className="stack inicio">
      <Buscador valor={texto} onCambio={setTexto} />
      <Chips opciones={['Todos', 'Siguiendo']} valor={vista} onCambio={setVista} />
      <Chips opciones={['Todas', ...cocinasDe(datos)]} valor={cocina} onCambio={setCocina} />
      <h2>Restaurantes</h2>
      <p className="card-meta">
        {restaurantes.length} {restaurantes.length === 1 ? 'restaurante' : 'restaurantes'}
      </p>
      <ListaRestaurantes
        restaurantes={restaurantes}
        siguiendo={siguiendo}
        textoVacio="No hay restaurantes con estos filtros."
      />
    </section>
  )
}
