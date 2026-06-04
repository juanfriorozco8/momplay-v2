# MomPlay — Prototipo v2

**Universidad del Valle de Guatemala — Facultad de Ingenieria**
**Interaccion Humano-Computador — Proyecto 2 — Steam for Moms**

Integrantes: Antony Saz (24710), Arturo Lima (24683), Saul Castillo (24915), Juan Francisco Orozco (24647)

---

Prototipo interactivo de alta fidelidad de MomPlay, una version de Steam para mamas que trabajan desde casa. Implementa todas las mejoras de usabilidad de la evaluacion con usuarios.

## Como ver

Abre `index.html` en cualquier navegador, o publicalo en GitHub Pages.

## Estructura

```
momplay-v2/
  index.html
  css/
    base.css
    components.css
  js/
    data.js       (18 juegos)
    covers.js      (portadas SVG generadas)
    app.js         (navegacion e interacciones)
  README.md
```

## Publicar en GitHub Pages

1. Crear repositorio y subir toda la carpeta (manteniendo las subcarpetas css/ y js/)
2. Settings > Pages > Source: rama main, carpeta /root
3. El link estara listo en 1-2 minutos

## Cambios v1 a v2

- H6: etiquetas de texto en todos los iconos de navegacion y menu
- H2: subtitulos descriptivos en filtros de genero
- H7: filtro por duracion de sesion
- H1: boton "Guardar" con confirmacion visual (toast)
- H9: mensajes de error descriptivos en login
- H2: barra de progreso con etiqueta y tooltip
- H8: mayor contraste en botones secundarios
