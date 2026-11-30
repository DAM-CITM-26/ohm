import { Link } from 'react-router-dom'
import { Nota } from '../atomos/Nota.jsx'
import { Portada } from '../atomos/Portada.jsx'
import { notaMedia, resenadoPorSeguidos } from '../../utils/restaurantes.js'

export function TarjetaRestaurante({ restaurante, siguiendo }) {
  return (
    <Link to={`/restaurante/${restaurante.id}`} className="card">
      <Portada cocina={restaurante.cocina} />
      <div className="card-cuerpo">
        <h3>{restaurante.nombre}</h3>
        <p className="card-meta">
          {restaurante.cocina} · {restaurante.barrio} · {restaurante.precio}
        </p>
        <div className="row">
          <Nota valor={notaMedia(restaurante.resenas)} />
          {resenadoPorSeguidos(restaurante, siguiendo) && (
            <span className="tag tag-media">Lo recomienda alguien que sigues</span>
          )}
        </div>
      </div>
    </Link>
  )
}
