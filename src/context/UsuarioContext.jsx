import { createContext, useContext, useEffect, useState } from 'react'
import { alternarId, valorarRestaurante } from '../utils/restaurantes.js'

// Lo guardado en el móvil, o una lista vacía la primera vez
function cargar(clave) {
  try {
    const guardado = localStorage.getItem(clave)
    return guardado ? JSON.parse(guardado) : []
  } catch {
    return []
  }
}

const UsuarioContext = createContext(null)

// Los Foodies que sigo y mis valoraciones, para toda la app
export function UsuarioProvider({ children }) {
  const [siguiendo, setSiguiendo] = useState(() => cargar('ohm-siguiendo'))
  const [misValoraciones, setMisValoraciones] = useState(() => cargar('ohm-valoraciones'))

  // Cada vez que cambian, se guardan en el móvil
  useEffect(() => {
    localStorage.setItem('ohm-siguiendo', JSON.stringify(siguiendo))
  }, [siguiendo])
  useEffect(() => {
    localStorage.setItem('ohm-valoraciones', JSON.stringify(misValoraciones))
  }, [misValoraciones])

  const loSigo = (id) => siguiendo.includes(Number(id))
  const alternarSeguir = (id) => setSiguiendo((prev) => alternarId(prev, Number(id)))
  const miNota = (restauranteId) =>
    misValoraciones.find((v) => v.restauranteId === Number(restauranteId))?.nota ?? 0
  const valorar = (restauranteId, nota) =>
    setMisValoraciones((prev) => valorarRestaurante(prev, Number(restauranteId), nota))

  return (
    <UsuarioContext.Provider
      value={{ siguiendo, misValoraciones, loSigo, alternarSeguir, miNota, valorar }}
    >
      {children}
    </UsuarioContext.Provider>
  )
}

export function useUsuario() {
  const contexto = useContext(UsuarioContext)
  if (!contexto) {
    throw new Error('useUsuario debe usarse dentro de UsuarioProvider')
  }
  return contexto
}