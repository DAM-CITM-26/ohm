# Rutas de OhM

OhM usa React Router. `BrowserRouter` envuelve la app en `src/main.jsx` y las rutas están en `src/App.jsx`.

## Árbol de rutas

```
BrowserRouter                      (src/main.jsx)
└── App · <Routes>                 (src/App.jsx)
    └── "/"  →  Layout             (Cabecera + pestañas NavLink + <Outlet />)
        ├── index               →  Inicio
        ├── "foodies"           →  Foodies
        ├── "guardados"         →  Guardados
        ├── "restaurante/:id"   →  Restaurante
        ├── "foodie/:id"        →  Foodie
        └── "*"                 →  NoEncontrado (404)
```

Todas cuelgan de `Layout`: la cabecera y las pestañas se ven siempre y solo cambia lo que pinta `<Outlet />`.

## Tabla de rutas

| URL | Pantalla | Qué muestra | Datos |
|---|---|---|---|
| `/` | Inicio | Buscador, chips, contador y lista | `useRestaurantes()` |
| `/foodies` | Foodies | Lista de Foodies | `useFoodies()` |
| `/guardados` | Guardados | Contador y lista de los restaurantes guardados | `useRestaurantes()` + `useGuardados()` |
| `/restaurante/:id` | Restaurante | Ficha con dirección y reseñas | `useRestaurante(id)` |
| `/foodie/:id` | Foodie | Perfil y sus restaurantes | `useFoodie(id)` + `useRestaurantes()` |
| otra | NoEncontrado | «Página no encontrada» | — |

## Cómo se navega

| Desde | Elemento | Va a |
|---|---|---|
| Pestañas (Layout) | `NavLink` (clase `activa`; Inicio lleva `end`) | `/`, `/foodies`, `/guardados` |
| TarjetaRestaurante | `Link` | `/restaurante/:id` |
| FilaFoodie | `Link` | `/foodie/:id` |
| FilaResena | `Link` con el nombre | `/foodie/:id` |
| Ficha y perfil | «← Volver» con `useNavigate()` | `navigate(-1)` |
| Ficha/perfil con id inexistente | botón | `/` o `/foodies` |

## Parámetros
`/restaurante/:id` y `/foodie/:id` leen `id` con `useParams()` y se lo pasan al hook.

## Errores
- Ruta inexistente (`/hola`): `path="*"` muestra NoEncontrado dentro del layout.
- Id inexistente (`/restaurante/9999`): la API da 404, api.js lanza «Ese restaurante no existe» y se ve el estado vacío con «Volver».
- Fallo de red: componente ErrorCarga con «Reintentar».

## Datos compartidos entre pantallas

`GuardadosContext` y `UsuarioContext` (en `src/context/`) envuelven la app y guardan en `localStorage` los restaurantes guardados, los Foodies seguidos y las valoraciones. Las pantallas los leen con `useGuardados()` y `useUsuario()`.

## Accesibilidad
En `/foodie/:id`, `useRef` lleva el foco al nombre (sin `querySelector`).