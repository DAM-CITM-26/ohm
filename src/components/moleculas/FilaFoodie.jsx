// src/components/moleculas/FilaFoodie.jsx
import { Link } from 'react-router-dom'
import { Avatar } from '../atomos/Avatar.jsx'
import estilos from './FilaFoodie.module.css'

// Un Foodie de la lista: avatar, nombre y bio (enlace a su perfil) y si lo sigo
export function FilaFoodie({ foodie, loSigo }) {
  return (
    <li>
      <Avatar nombre={foodie.nombre} />
      <Link className={estilos.enlace} to={`/foodie/${foodie.id}`}>
        <h3>{foodie.nombre}</h3>
        <p className={estilos.meta}>{foodie.bio}</p>
      </Link>
      {loSigo && <span className={`${estilos.tag} ${estilos.tagRapida}`}>Siguiendo</span>}
    </li>
  )
}