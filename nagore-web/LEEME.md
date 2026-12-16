# Para Nagore: estructura de la web

Abre `index.html` con doble clic (no hace falta servidor).

```
index.html        Inicio            css/inicio.css
galeria.html      Galería           css/galeria.css   js/galeria.js
juegos.html       Patio de juegos   css/juegos.css    js/juegos/*.js
css/base.css      colores, paisaje, menú (común a todas)
js/comun.js       menú (PAGINAS), paisaje y ayudas comunes
js/datos/fotos.js     BASE DE DATOS DE FOTOS  <- aquí añades fotos
js/datos/enlaces.js   ENLACES externos y NOTICIAS
js/juegos/            jardin.js, memoria.js, noticias.js, enlaces.js
fotos/            las imágenes
```

- Foto nueva: guarda la imagen en `fotos/` y añade una línea en `js/datos/fotos.js`.
- Enlace nuevo: añade un bloque en `ENLACES` de `js/datos/enlaces.js`.
- Página nueva: crea su `.html` y `.css` (copiando `galeria.html`) y añádela a `PAGINAS` en `js/comun.js`.
- Colores: variables de `:root` en `css/base.css`.
