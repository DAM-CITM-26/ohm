import { Outlet, NavLink } from 'react-router-dom'
import { Cabecera } from './organismos/Cabecera.jsx'
import estilos from './Layout.module.css'

export default function Layout() {
  return (
    <>
      <Cabecera titulo="OhM" />

      <nav className={estilos.pestanas} aria-label="Secciones">
        <NavLink to="/" end className={({ isActive }) => (isActive ? estilos.activa : '')}>
          <span aria-hidden="true">🍽️</span>Inicio
        </NavLink>
        <NavLink to="/foodies" className={({ isActive }) => (isActive ? estilos.activa : '')}>
          <span aria-hidden="true">👥</span>Foodies
        </NavLink>
        <NavLink to="/guardados" className={({ isActive }) => (isActive ? estilos.activa : '')}>
          <span aria-hidden="true">🔖</span>Guardados
        </NavLink>
      </nav>

      <main>
        <Outlet />
      </main>
    </>
  )
}