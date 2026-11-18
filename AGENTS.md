# Prerender y galería de Google Drive

El commit `8d1d0cc` incorpora todo el prerender: script, dependencias, señal de la galería y reglas de rutas. Con Node.js 24, `npm ci && npm run build` genera `dist/index.html` y `dist/gerar.html` con contenido legible sin JavaScript. El navegador sigue consultando Drive mediante TanStack Query; si Drive no responde, la galería dispone de seis fotos locales.

## Revertir el prerender

Desde una copia limpia y actualizada de `main`, ejecuta:

```sh
git switch main && git pull --ff-only origin main
git revert --no-edit 8d1d0cc
```

Esto crea un commit que restaura el build y las rutas de la SPA anterior sin reescribir el historial ni borrar esta guía. Si hay conflictos y no quieres continuar, usa `git revert --abort`.

Antes de publicar la reversión, comprueba que Vite genera el HTML inicial sin prerender:

```sh
npm ci && npm run build &&
  grep -Fq '<div id="root"></div>' dist/index.html &&
  test ! -e dist/gerar.html
```

Si el comando termina con éxito, ejecuta `git push origin main`. Tras el despliegue, comprueba con JavaScript activo que `/` carga la galería y que `/gerar` muestra el formulario al abrirlo directamente. Sin JavaScript, el cuerpo vacío vuelve a ser el comportamiento esperado.

Para reactivar el prerender, aplica `git revert --no-edit <SHA_DEL_COMMIT_DE_REVERSION>` (el commit creado por `git revert`, **no** `8d1d0cc`), ejecuta `npm ci && npm run build` y comprueba que ambos HTML vuelven a contener las secciones de obras y el formulario, respectivamente. Publica con un push normal.
