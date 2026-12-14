import { Link } from 'react-router-dom'
import { Nota } from '../atomos/Nota.jsx'
import { Portada } from '../atomos/Portada.jsx'
import { notaMedia, resenadoPorSeguidos } from '../../utils/restaurantes.js'
import estilos from './TarjetaRestaurante.module.css'

export function TarjetaRestaurante({ restaurante, siguiendo }) {
  return (
    <Link to={`/restaurante/${restaurante.id}`} className={estilos.card}>
      <Portada cocina={restaurante.cocina} />
      <div className={estilos.cuerpo}>
        <h3>{restaurante.nombre}</h3>
        <p className={estilos.meta}>
          {restaurante.cocina} · {restaurante.barrio} · {restaurante.precio}
        </p>
        <div className={estilos.fila}>
          <Nota valor={notaMedia(restaurante.resenas)} />
          {resenadoPorSeguidos(restaurante, siguiendo) && (
            <span className={`${estilos.tag} ${estilos.tagMedia}`}>Lo recomienda alguien que sigues</span>
          )}
        </div>
      </div>
    </Link>
  )
}