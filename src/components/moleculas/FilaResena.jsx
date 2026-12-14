import { Link } from 'react-router-dom'
import estilos from './FilaResena.module.css'

// Una reseña: quién la escribe (enlace a su perfil), sus estrellas y el texto
export function FilaResena({ resena }) {
  return (
    <li>
      <div className={estilos.crece}>
        <p>
          <Link to={`/foodie/${resena.foodieId}`}>{resena.nombreFoodie}</Link> ·{' '}
          <span className={estilos.estrellas}>{'★'.repeat(resena.nota)}</span>
        </p>
        <p className={estilos.meta}>{resena.texto}</p>
      </div>
    </li>
  )
}