import { createContext, useContext, useState, useEffect } from 'react'

const CLAVE_STORAGE = 'ohm-guardados'

const GuardadosContext = createContext(null)

export function GuardadosProvider({ children }) {
  const [guardados, setGuardados] = useState(() => {
    try {
      const guardado = localStorage.getItem(CLAVE_STORAGE)
      return guardado ? JSON.parse(guardado) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(CLAVE_STORAGE, JSON.stringify(guardados))
    } catch {
      // Si el navegador bloquea el almacenamiento, seguimos en memoria
    }
  }, [guardados])

  const estaGuardado = (id) => guardados.includes(Number(id))

  const alternarGuardado = (id) => {
    const idNum = Number(id)
    setGuardados((prev) =>
      prev.includes(idNum)
        ? prev.filter((item) => item !== idNum)
        : [...prev, idNum]
    )
  }

  return (
    <GuardadosContext.Provider value={{ guardados, estaGuardado, alternarGuardado }}>
      {children}
    </GuardadosContext.Provider>
  )
}

export function useGuardados() {
  const contexto = useContext(GuardadosContext)
  if (!contexto) {
    throw new Error('useGuardados debe usarse dentro de GuardadosProvider')
  }
  return contexto
}