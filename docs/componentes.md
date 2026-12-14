# Mapa de componentes

## Organización general

OhM está desarrollada con React y utiliza una arquitectura basada en componentes reutilizables.

Los componentes se organizan en tres niveles siguiendo el patrón de diseño Atomic Design:

- **Átomos:** elementos básicos de la interfaz.
- **Moléculas:** componentes formados por varios átomos.
- **Organismos:** componentes que agrupan moléculas y otros elementos para formar partes completas de la interfaz.

Las pantallas se encuentran en `src/pages/` y utilizan estos componentes para construir la aplicación.

## Estructura de componentes

### Átomos

Se encuentran en `src/components/atomos/`.

| Componente | Función |
|---|---|
| `Avatar.jsx` | Muestra un círculo con la primera letra del nombre de un Foodie. |
| `Chip.jsx` | Representa un botón pequeño utilizado para seleccionar filtros. |
| `Nota.jsx` | Muestra la valoración media de un restaurante mediante estrellas. |
| `Portada.jsx` | Muestra una representación visual de la cocina de un restaurante mediante un emoji. |
| `EstrellasPulsables.jsx` | Permite al usuario seleccionar una valoración mediante estrellas interactivas. |

### Moléculas

Se encuentran en `src/components/moleculas/`.

| Componente | Función |
|---|---|
| `Buscador.jsx` | Permite introducir texto para buscar restaurantes por nombre o barrio. |
| `Chips.jsx` | Agrupa botones para seleccionar filtros. |
| `FilaFoodie.jsx` | Muestra un Foodie con su avatar, nombre, biografía y si se encuentra entre los usuarios seguidos. Enlaza con su perfil. |
| `FilaResena.jsx` | Muestra una reseña con el nombre del Foodie, su valoración y el texto. |
| `TarjetaRestaurante.jsx` | Muestra la información resumida de un restaurante, su cocina, ubicación, precio y valoración. |
| `Vacio.jsx` | Muestra un mensaje cuando no hay resultados o contenido disponible. |

### Organismos

Se encuentran en `src/components/organismos/`.

| Componente | Función |
|---|---|
| `Cabecera.jsx` | Representa la cabecera de la aplicación con el nombre OhM. |
| `ListaRestaurantes.jsx` | Muestra una lista de tarjetas de restaurantes o un mensaje cuando no hay resultados. |

### Componentes auxiliares

Se encuentran directamente en `src/components/`.

| Componente | Función |
|---|---|
| `Cargando.jsx` | Muestra un mensaje mientras se están obteniendo los datos. |
| `ErrorCarga.jsx` | Muestra los errores de carga y permite volver a intentar la petición. |
| `Layout.jsx` | Estructura común de todas las pantallas: la cabecera, la barra de pestañas y el `<Outlet />`. |

## Pantallas

Las pantallas se encuentran en `src/pages/`.

| Archivo | Función |
|---|---|
| `Inicio.jsx` | Pantalla principal con buscador, filtros y listado de restaurantes. |
| `Restaurante.jsx` | Muestra la ficha individual de un restaurante, su información y sus reseñas. |
| `Foodies.jsx` | Muestra el listado de Foodies obtenidos desde la API. |
| `Foodie.jsx` | Muestra el perfil de un Foodie y los restaurantes que ha reseñado. |
| `Guardados.jsx` | Muestra los restaurantes guardados por el usuario. |
| `NoEncontrado.jsx` | Muestra un mensaje cuando se accede a una ruta inexistente.

## Estado y comunicación entre componentes

La aplicación combina el estado local de React con Context API para gestionar la información compartida entre pantallas.

### Estado local

El estado de cada pantalla se gestiona mediante hooks de React, principalmente `useState`.

En `Inicio` se mantienen tres estados:

| Estado | Función |
|---|---|
| `texto` | Guarda el texto introducido en el buscador. |
| `vista` | Controla el filtro Todos / Siguiendo. |
| `cocina` | Controla el filtro por tipo de cocina. |

Los estados se pasan a los componentes mediante props. Los componentes hijos comunican los cambios al componente padre mediante funciones como `onCambio`.

### Estado compartido

Para compartir información entre diferentes pantallas se utilizan dos contextos ubicados en `src/context/`:

| Contexto | Función |
|---|---|
| `GuardadosContext` | Gestiona los restaurantes guardados y los almacena en `localStorage` mediante la clave `ohm-guardados`. |
| `UsuarioContext` | Gestiona los Foodies seguidos y las valoraciones del usuario, almacenándolos en `localStorage` mediante las claves `ohm-siguiendo` y `ohm-valoraciones`. |

Las pantallas acceden a estos datos y funcionalidades mediante los hooks `useGuardados()` y `useUsuario()`.

Ambos contextos envuelven el componente `App` desde `src/main.jsx`, por lo que la información está disponible en las diferentes pantallas.

### Comunicación y accesibilidad

En otras pantallas también se utilizan estados de carga y error mediante hooks personalizados.

En `Foodie.jsx` se utiliza `useRef` para situar el foco en el nombre del perfil al abrir la pantalla, mejorando la accesibilidad.

## Carga de datos

La aplicación utiliza hooks personalizados para separar la obtención de datos de la interfaz.

| Hook | Función |
|---|---|
| `useRestaurantes()` | Obtiene el listado de restaurantes. |
| `useRestaurante(id)` | Obtiene la información de un restaurante según su identificador. |
| `useFoodies()` | Obtiene el listado de Foodies. |
| `useFoodie(id)` | Obtiene el perfil de un Foodie según su identificador. |

Estos hooks utilizan las funciones de `src/data/api.js` para realizar las peticiones a DummyJSON.

Gestionan tres estados principales:

- `cargando`: indica que los datos se están obteniendo.
- `error`: almacena un posible error.
- `datos`: contiene la información recibida.

También incluyen una función `reintentar` que permite repetir la petición cuando se produce un error.

Las pantallas utilizan los componentes `Cargando` y `ErrorCarga` para mostrar los estados correspondientes.

## Lógica y utilidades

El archivo `src/utils/restaurantes.js` contiene funciones independientes de la interfaz.

| Función | Responsabilidad |
|---|---|
| `notaMedia()` | Calcula la nota media de las reseñas. |
| `resenadoPorSeguidos()` | Comprueba si un restaurante tiene reseñas de usuarios seguidos. |
| `filtrarRestaurantes()` | Aplica los filtros de búsqueda, cocina y seguimiento. |
| `cocinasDe()` | Obtiene las cocinas disponibles sin repetirlas. |
| `restaurantesDeFoodie()` | Obtiene los restaurantes que ha reseñado un Foodie concreto. |

Esta separación permite reutilizar la lógica y mantener los componentes más sencillos.

## Flujo de funcionamiento

### Pantalla de inicio

1. `Inicio` llama al hook `useRestaurantes()`.
2. El hook solicita los datos mediante `api.js`.
3. La API devuelve los restaurantes adaptados al modelo de OhM.
4. `Inicio` recibe los datos y gestiona los filtros.
5. `Buscador` y `Chips` permiten modificar los filtros.
6. `filtrarRestaurantes()` calcula los resultados.
7. `ListaRestaurantes` muestra las tarjetas correspondientes.
8. `TarjetaRestaurante` utiliza `Nota` y `Portada` para mostrar la información.

### Pantalla de Foodies

1. `Foodies` llama al hook `useFoodies()`.
2. El hook obtiene los usuarios desde DummyJSON.
3. Los datos se muestran mediante `FilaFoodie`.
4. Cada fila permite acceder al perfil del Foodie correspondiente.

### Perfil de un Foodie

1. `Foodie` obtiene el identificador de la URL mediante `useParams()`.
2. Utiliza `useFoodie(id)` para cargar el perfil.
3. Utiliza `useRestaurantes()` para obtener los restaurantes.
4. `restaurantesDeFoodie()` filtra los restaurantes reseñados por ese usuario.
5. `ListaRestaurantes` muestra los resultados.

### Ficha de un restaurante

1. `Restaurante` obtiene el identificador de la URL mediante `useParams()`.
2. Utiliza `useRestaurante(id)` para obtener los datos.
3. Muestra la información del restaurante y su valoración.
4. `FilaResena` muestra las reseñas recibidas y permite acceder al perfil de quien las ha escrito.

## Arquitectura del proyecto

La separación de responsabilidades permite mantener el código organizado:

- `components/`: elementos visuales reutilizables.
- `pages/`: pantallas de la aplicación.
- `hooks/`: lógica reutilizable para gestionar datos y estados.
- `data/`: acceso a la API y datos locales.
- `utils/`: funciones auxiliares independientes de la interfaz.

## Estilos

Cada componente lleva sus estilos en un CSS Module (`Componente.module.css`), en la misma carpeta que el componente. En `src/index.css` solo quedan las variables, el reset y las utilidades que comparten las pantallas (`.stack`, `.row`, `.list`, `.card`, `.card-meta`, `.tag` y `.btn`).

Esta organización facilita el mantenimiento, la reutilización de componentes y la ampliación de funcionalidades en futuros sprints.
