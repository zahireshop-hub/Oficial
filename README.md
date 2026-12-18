# ZahireShop

Sitio estático para publicar con GitHub Pages. La página lee el catálogo desde
`productos.json` y permite consultar cada producto por WhatsApp.

## Publicar con GitHub Pages

En el repositorio, abre **Settings → Pages** y configura **Deploy from a branch**,
seleccionando `main` y la carpeta `/(root)`. Cuando termine la publicación, GitHub
mostrará la dirección del sitio en esa misma sección.

## Añadir productos

Edita `productos.json` como una lista de productos. `nombre` es obligatorio;
`precio`, `imagen` y `categoria` son opcionales.

```json
[
  {
    "nombre": "Nombre del producto",
    "precio": "$ 25",
    "imagen": "https://ejemplo.com/imagen.jpg",
    "categoria": "Accesorios"
  }
]
```

El catálogo actual está vacío porque aún no se han proporcionado productos.
El workflow programado también necesita `scraper.py`, que todavía no existe en
el repositorio; por eso la actualización automática de productos aún no puede
ejecutarse.
