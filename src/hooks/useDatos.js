import { useEffect, useState } from 'react'

// Hook común: pide datos a la API con sus tres estados (cargando, error y datos).
// Lo usan los cuatro hooks de la app; cada uno le pasa su función de api.js.
export function useDatos(pedir, id, inicial) {
  const [datos, setDatos] = useState(inicial)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  // Cada «Reintentar» suma uno y el efecto vuelve a pedir los datos
  const [intento, setIntento] = useState(0)

  useEffect(() => {
    let cancelado = false
    async function cargar() {
      setCargando(true)
      setError(null)
      try {
        const resultado = await pedir(id)
        if (!cancelado) setDatos(resultado)
      } catch (e) {
        if (!cancelado) setError(e.message)
      } finally {
        if (!cancelado) setCargando(false)
      }
    }
    cargar()
    // Limpieza: si la pantalla se cierra antes de la respuesta, se ignora
    return () => {
      cancelado = true
    }
  }, [pedir, id, intento])

  function reintentar() {
    setIntento((prev) => prev + 1)
  }

  return { datos, cargando, error, reintentar }
}