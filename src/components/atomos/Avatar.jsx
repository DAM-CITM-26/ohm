// src/components/atomos/Avatar.jsx
// Un círculo con la primera letra del nombre
import estilos from './Avatar.module.css'

export function Avatar({ nombre }) {
  return (
    <span className={estilos.avatar} aria-hidden="true">
      {nombre[0]}
    </span>
  )
}