import { Link } from 'react-router-dom'

// Una reseña: quién la escribe (enlace a su perfil), sus estrellas y el texto
export function FilaResena({ resena }) {
  return (
    <li>
      <div className="crece">
        <p>
          <Link to={`/foodie/${resena.foodieId}`}>{resena.nombreFoodie}</Link> ·{' '}
          <span className="estrellas">{'★'.repeat(resena.nota)}</span>
        </p>
        <p className="card-meta">{resena.texto}</p>
      </div>
    </li>
  )
}