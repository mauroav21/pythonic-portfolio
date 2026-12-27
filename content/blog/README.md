# Blog

Cada artículo es un archivo `.md` en esta carpeta (el nombre del archivo es la URL: `mi-post.md` → `/blog/mi-post`).
Este README se ignora. Formato:

```md
---
title: Título del artículo
date: 2026-10-29
description: "Resumen de una o dos líneas."
tags: [AWS, Serverless]
draft: false
---

Contenido en Markdown...
```

`draft: true` oculta el artículo del sitio.

## Portadas

Cada artículo recibe una portada automática (`/covers/<slug>.png`) con el color y el motivo de su
primera etiqueta (ver `lib/covers.ts`). Campos opcionales:

- `coverTitle`: texto corto para la portada.
- `cover`: ruta de una imagen propia de 1200×630 (por ejemplo `/images/covers/mi-post.jpg`).
