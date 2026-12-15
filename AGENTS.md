# AGENTS.md — Instrucciones del proyecto OhM

Este archivo define el contexto, las convenciones y las restricciones técnicas de **OhM**, una aplicación web progresiva (PWA) desarrollada en React + Vite para descubrir y valorar restaurantes recomendados por Foodies.

## 1. Stack y arquitectura
- **Framework:** React 18 + Vite (`base: './'` para despliegue en GitHub Pages).
- **Enrutado:** `react-router-dom` usando **`HashRouter`** (obligatorio para evitar errores 404 al recargar rutas en GitHub Pages).
- **Rutas disponibles:**
  - `/` (`Inicio`): listado de restaurantes, buscador por nombre/barrio, filtro por tipo de cocina y vista «Siguiendo».
  - `/foodies` (`Foodies`): directorio de perfiles Foodie.
  - `/guardados` (`Guardados`): restaurantes guardados por el usuario con contador.
  - `/restaurante/:id` (`Restaurante`): ficha detallada, botón de guardar, estrellas pulsables para valorar y reseñas.
  - `/foodie/:id` (`Foodie`): perfil del Foodie, botón de seguir y lista de restaurantes reseñados.
  - `*` (`NoEncontrado`): pantalla de error 404 con enlace para volver al inicio.
- **Estado global y persistencia (`src/context/`):**
  - `GuardadosContext.jsx`: gestiona la lista de restaurantes guardados en `localStorage` bajo la clave `ohm-guardados`.
  - `UsuarioContext.jsx`: gestiona los Foodies seguidos (`ohm-siguiendo`) y las valoraciones propias (`ohm-valoraciones`) en `localStorage`.
- **Datos y hooks (`src/services/` y `src/hooks/`):**
  - Consumo de la API pública DummyJSON adaptada en `src/services/api.js`.
  - Todos los hooks de datos reutilizan el hook base `useDatos` para gestionar `datos`, `cargando`, `error` y `reintentar`.
- **PWA y modo sin conexión (`public/`):**
  - `manifest.webmanifest` con iconos propios y `sw.js` (service worker) que cachea los archivos estáticos para abrir la app instalada sin conexión (mostrando `ErrorCarga` si fallan las peticiones de red).

## 2. Estilos y accesibilidad
- **CSS Modules:** cada componente propio (`atomos/`, `moleculas/`, `organismos/`, `Layout`, `Cargando`, `ErrorCarga`) tiene su archivo `.module.css` encapsulado.
- **Tokens globales (`src/index.css`):** paleta basada en el prototipo de Figma (`--color-primario` naranja y `--color-primario-contraste` oscuro para garantizar ratios de contraste WCAG AA/AAA en Lighthouse).
- **Accesibilidad:** uso obligatorio de etiquetas semánticas, gestión de foco (`:focus-visible` y foco inicial en `Foodie`), `aria-pressed` en botones de estado (Guardar/Seguir), `aria-label` descriptivos y `aria-hidden="true"` en iconos decorativos.

## 3. Convenciones de código y Git
- **Idioma:** todo el código (componentes, funciones, variables, comentarios y commits) debe estar en **español**.
- **Nomenclatura:**
  - Componentes y archivos JSX/CSS Modules en `PascalCase` (`TarjetaRestaurante.jsx`, `TarjetaRestaurante.module.css`).
  - Funciones, variables y hooks en `camelCase` (`useDatos`, `notaMedia`, `filtrarRestaurantes`).
  - En métodos `.map()`, usar nombres descriptivos (`(restaurante) => ...`, `(foodie) => ...`), nunca letras sueltas.
- **Flujo de trabajo:** una rama por tarea (`s3-...`), commits pequeños y descriptivos, y Pull Request revisada e integrada por otra persona del equipo antes de entrar en `main`.

## 4. Comandos útiles
- `npm run dev` — servidor local de desarrollo.
- `npm test` — ejecuta las 14 pruebas unitarias con **Vitest** sobre las funciones puras de `src/utils/`.
- `npm run build` — genera la versión de producción en `dist/` (debe terminar sin errores ni warnings).

## 5. Reglas para asistentes de IA
- **No cambiar `HashRouter` por `BrowserRouter`:** rompería la navegación en GitHub Pages.
- **No añadir librerías externas** no vistas en clase sin consultar antes al equipo.
- **Mantener la lógica pura en `src/utils/`:** cualquier cálculo o filtrado nuevo debe ir acompañado de su prueba unitaria en Vitest.
- **Respetar los tokens de contraste** al modificar estilos para no degradar la puntuación de Lighthouse (100 en accesibilidad).