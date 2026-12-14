import estilos from './Cabecera.module.css'

export function Cabecera({ titulo }) {
  return (
    <header className={estilos.cabecera}>
      <h1>{titulo}</h1>
    </header>
  )
}