
# OhM

OhM es una aplicación gastronómica para descubrir restaurantes, consultar las opiniones de Foodies verificados, guardar establecimientos y seguir a usuarios con gustos similares.

Proyecto de Desarrollo de Aplicaciones Móviles (DAM 2026-27, CITM). Desarrollado con React y Vite a partir de la referencia de clase.

## Equipo

| Persona | GitHub |
|---|---|
| Ainhoa Carayol | [@ainhoacf](https://github.com/ainhoacf) |
| Lucía Sangüesa | [@luciasamo](https://github.com/luciasamo) |
| Arnau Valls | [@arnauvg](https://github.com/arnauvg) |

## Cómo arrancar la app

Necesitas tener [Node.js](https://nodejs.org) instalado.

```bash
git clone https://github.com/DAM-CITM-26/ohm.git
cd ohm
npm install
npm run dev
```

Vite te mostrará en la terminal la dirección local (normalmente http://localhost:5173).

### Otros comandos

- `npm run dev`: inicia el servidor de desarrollo.
- `npm run build`: genera la versión de producción.
- `npm run preview`: sirve esa versión en local.
- `npm run lint`: revisa el código con Oxlint.
- `npm test`: ejecuta las pruebas unitarias con Vitest.

## Tecnologías

- React 19.3.1.
- Vite 8.3.6.
- React Router DOM 7.18.7.
- JavaScript (ES Modules).
- DummyJSON como API pública de datos.
- Oxlint para analizar el código.
- Context API y `localStorage` para gestionar datos persistentes.
- CSS Modules y CSS global.
- Vitest 5.1.2 para las pruebas unitarias.
- GitHub Pages para publicar la aplicación.

## Enlaces

- **Trello:** https://trello.com/b/2AWGRpmC/ohm
- **Referencia:** https://dam-citm-26.github.io/referencias/ohm/ (código en [github.com/DAM-CITM-26/referencias](https://github.com/DAM-CITM-26/referencias)).
- **API de datos:** [DummyJSON](https://dummyjson.com) (pública, sin clave).
- **App publicada:** https://dam-citm-26.github.io/ohm/

## Estructura del proyecto

| Carpeta | Para qué sirve |
|---|---|
| `src/components/atomos/` | Componentes básicos y reutilizables, como Chip, Nota y Portada. |
| `src/components/moleculas/` | Componentes formados por elementos más pequeños, como Buscador, Chips y TarjetaRestaurante. |
| `src/components/organismos/` | Componentes que agrupan varias piezas de interfaz, como Cabecera y ListaRestaurantes. |
| `src/pages/` | Pantallas de la aplicación, como Inicio y Restaurante. |
| `src/hooks/` | Hooks reutilizables para cargar datos y gestionar estados de carga, error y reintento. |
| `src/data/api.js` | Comunicación con DummyJSON y adaptación de sus respuestas al modelo de OhM. |
| `src/data/restaurantes.js` | Datos locales de restaurantes, usuarios seguidos y emojis de cocina. |
| `src/utils/` | Funciones auxiliares para calcular notas, filtrar restaurantes y obtener cocinas. |
| `docs/` | Documentación técnica: modelo de datos (`datos.md`), mapa de componentes (`componentes.md`) y rutas (`rutas.md`). |
| `public/` | Archivos estáticos de la aplicación. |
| `src/context/` | Contextos para gestionar el estado compartido de la aplicación, como guardados y usuario. |
| `src/index.css` | Estilos globales y variables de diseño de la aplicación. |

Además, `src/index.css` contiene los estilos de la aplicación, adaptados de la referencia de clase.

## Carpetas

- `src/components`: componentes reutilizables (átomos, moléculas y organismos), más `Layout`, `Cargando` y `ErrorCarga`.
- `src/pages`: una pantalla por fichero.
- `src/context`: Context de guardados y de usuario.
- `src/hooks`: custom hooks (estado, lógica y efectos).
- `src/data`: llamadas a la API (`api.js`).
- `src/utils`: funciones puras y sus pruebas.
- `public`: iconos y manifiesto de la app instalable.
- `docs`: modelo de datos, componentes y rutas.

## Datos y API

La aplicación utiliza DummyJSON para obtener información de restaurantes y usuarios. Los datos recibidos se adaptan al modelo propio de OhM mediante `src/data/api.js`.

Las recetas se presentan como restaurantes y se complementan con datos locales generados para campos que la API no proporciona, como el barrio, el precio y la dirección. También se obtienen comentarios para las reseñas de los restaurantes.

La aplicación combina estos datos externos con información y funcionalidades gestionadas localmente.

Para más información, consulta [docs/datos.md](docs/datos.md).

## Documentación

- [Modelo de datos](docs/datos.md).
- [Mapa de componentes](docs/componentes.md).
- [Árbol de rutas](docs/rutas.md).
