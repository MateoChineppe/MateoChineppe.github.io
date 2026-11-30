# Mi Portfolio

Portfolio personal de programación y diseño, hecho con HTML, CSS y JavaScript (sin frameworks).

## Archivos

- `index.html`: el contenido (textos, proyectos, enlaces)
- `styles.css`: el diseño (colores, tipografía, tamaños)
- `script.js`: el menú del celular, los filtros de proyectos y las animaciones
- `img/`: aquí van tus imágenes

## Cómo editarlo

1. **Nombre y textos**: busca "Tu Nombre" en `index.html` y reemplázalo.
2. **Proyectos**: en `index.html`, copia un bloque `<article class="card">` y cambia el título, la descripción, las etiquetas y los enlaces.
   - `data-category="camisetas"` o `"web"` define en qué filtro aparece. Para una categoría nueva (por ejemplo logos), agrega también su botón en `<div class="filters">`.
   - Para usar una imagen tuya, guárdala en `img/` y reemplaza `<div class="card-thumb ...">...</div>` por:
     `<img src="img/mi-proyecto.jpg" alt="Descripción del proyecto">`
3. **Contacto**: cambia `tucorreo@ejemplo.com` y los enlaces de redes sociales.
4. **Colores**: cambia `--accent` y `--accent-2` al principio de `styles.css`.

Para verlo, abre `index.html` con doble clic.

## Publicarlo gratis en GitHub Pages

1. Crea una cuenta en https://github.com
2. Instala Git y GitHub CLI:
   ```
   winget install --id Git.Git -e
   winget install --id GitHub.cli -e
   ```
3. Inicia sesión: `gh auth login`
4. Desde esta carpeta:
   ```
   git init
   git add .
   git commit -m "Primer portfolio"
   gh repo create TUUSUARIO.github.io --public --source=. --push
   ```
5. En GitHub: **Settings → Pages → Branch: main → Save**.
   En uno o dos minutos queda en línea en `https://TUUSUARIO.github.io`.

Para actualizarlo después:
```
git add .
git commit -m "Nuevo proyecto"
git push
```
