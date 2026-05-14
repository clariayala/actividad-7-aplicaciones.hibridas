# Verona

Verona es una app de lectura sobre Shakespeare. La página principal muestra libros recomendados, una breve biografía, un timeline, consejos de lectura y palabras frecuentes.

## Idea del proyecto

La idea es crear una Home simple para una aplicación literaria. El contenido aparece como si más adelante viniera desde una API, pero por ahora se simula con arrays dentro del archivo `data.js`.

## Decisiones del wireframe

El diseño se basó en el boceto entregado: una pantalla tipo app móvil con header, secciones de contenido dinámico, botones de interacción y footer de navegación.

Para el estilo visual se usó la paleta:

- `#f8f8f3`
- `#a7b4c2`
- `#aeaca6`
- `#d4d3c6`
- `#595c64`
- `#68635d`
- `#42382e`

También se usaron las tipografías indicadas:

- `Cinzel Decorative` para el título Verona.
- `Cormorant Garamond` para los títulos.
- `Montserrat` para los textos.


## Organización de componentes

La aplicación no está armada completa dentro de `App.jsx`. Se separó en carpetas:

```txt
src/
  components/
    ActionButton.jsx
    Card.jsx
    Header.jsx
    SectionTitle.jsx
  pages/
    Home.jsx
  App.jsx
  data.js
  main.jsx
  styles.css
```

Componentes usados:

- `Header`: muestra el menú, nombre de la app y botón superior.
- `Card`: componente reutilizable para libros y palabras.
- `SectionTitle`: título de cada sección.
- `ActionButton`: botón reutilizable para acciones.
- `Home`: página principal que organiza todo el contenido.

## Props, map y children

Se usaron props para pasar datos a los componentes. Por ejemplo, `Card` recibe `titulo`, `descripcion`, `imagen` y `numero`.

También se usa `map()` para recorrer las listas de libros, consejos, palabras y timeline. Esto permite simular datos dinámicos sin conectar todavía con el backend.

El componente `Card` usa `children` para poder agregar contenido interno distinto según el caso. En los libros se usa para mostrar una descripción extra.

## Integración futura con backend

Más adelante, los arrays del archivo `data.js` podrían reemplazarse por datos obtenidos desde una API REST. Por ejemplo:

- `GET /libros` para traer los libros destacados.
- `GET /palabras` para traer palabras frecuentes.
- `GET /timeline` para traer eventos importantes.

De esta forma, el frontend mantendría los mismos componentes, pero recibiría la información desde el backend.

## Instalación y uso

```bash
npm install
npm run dev
```

Luego abrir la URL que indique Vite en la terminal.
