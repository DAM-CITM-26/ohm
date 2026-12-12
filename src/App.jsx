import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Inicio from './pages/Inicio.jsx'
import Restaurante from './pages/Restaurante.jsx'
import Foodies from './pages/Foodies.jsx'
import Foodie from './pages/Foodie.jsx'
import Guardados from './pages/Guardados.jsx'
import NoEncontrado from './pages/NoEncontrado.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path="foodies" element={<Foodies />} />
        <Route path="guardados" element={<Guardados />} />
        <Route path="restaurante/:id" element={<Restaurante />} />
        <Route path="foodie/:id" element={<Foodie />} />
        <Route path="*" element={<NoEncontrado />} />
      </Route>
    </Routes>
  )
}