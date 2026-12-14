# Rutas de OhM

OhM usa React Router. `HashRouter` envuelve la app en `src/main.jsx` y las rutas están en `src/App.jsx`.

## Árbol de rutas

```
HashRouter                     (src/main.jsx)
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

- **Ruta inexistente** (`/hola`): la ruta `path="*"` muestra el componente `NoEncontrado` dentro del layout, con el mensaje «Página no encontrada».
- **Id de restaurante inexistente** (`/restaurante/9999`): la API devuelve un error 404 y `api.js` lanza el mensaje «Ese restaurante no existe». La pantalla muestra un estado vacío y un botón para volver al inicio.
- **Fallo de carga o de red**: se muestra el componente `ErrorCarga`, que permite volver a intentar la petición.
## Datos compartidos entre pantallas

`GuardadosContext` y `UsuarioContext`, ubicados en `src/context/`, gestionan el estado compartido de la aplicación.

- `GuardadosContext` gestiona los restaurantes guardados y los persiste en `localStorage` mediante la clave `ohm-guardados`.
- `UsuarioContext` gestiona los Foodies seguidos y las valoraciones del usuario. Los almacena en `localStorage` mediante las claves `ohm-siguiendo` y `ohm-valoraciones`.

Las pantallas acceden a estos datos y funcionalidades mediante los hooks `useGuardados()` y `useUsuario()`.

## Accesibilidad

En la pantalla de perfil de Foodie (`/foodie/:id`), se gestiona el foco mediante `useRef` y `useEffect` para situarlo en el nombre del perfil al cargarlo. El título utiliza `tabIndex={-1}` para poder recibir el foco programáticamente, sin recurrir a `querySelector`.

