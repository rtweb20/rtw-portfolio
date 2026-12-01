# Portafolio RTW

Sitio portafolio en React + Vite. Las vistas son Inicio (`/`), Proyectos (`/proyectos`), Servicios (`/servicios`) y Contacto (`/contacto`).

## Desarrollo

```sh
npm install
npm run dev
```

Para generar los archivos estáticos que publica el hosting:

```sh
npm run build
```

## Agregar un proyecto

Editá `src/data/projects.js` y copiá un objeto dentro del arreglo `projects`. Completá `id`, `titulo`, `categoria`, `rubro`, `descripcion`, `imagen`, `url` y `destacado`. Guardá la captura del sitio en `public/assets/projects/` y colocá esa ruta en `imagen`. Las opciones del filtro se generan desde las categorías presentes en el arreglo.

## Configurar contacto

Editá `src/data/contact.js` cuando RTW tenga los perfiles definitivos. WhatsApp lleva el número internacional sin `+`, espacios ni guiones; Instagram recibe el nombre de usuario sin `@`. El formulario se activa al definir un correo.
