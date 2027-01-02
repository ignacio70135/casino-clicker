# Progreso

## Tarea 01 — Esqueleto del proyecto

- `index.html`, `src/main.ts`, `src/ui/` y `src/render/scenes.ts` muestran las cinco zonas a escala uniforme. Las dos primeras pestañas cambian la selección. Barra sigue bloqueada. El panel vacío se habilita con `?debug=1`.
- `src/i18n/` contiene los textos en español e inglés. Las carpetas de lógica, datos, arte y audio quedan reservadas para las tareas siguientes.
- `package.json` y `scripts/shots.mjs` definen la verificación y las capturas. `.github/workflows/ci.yml` verifica cada PR y publica desde `main` en la ruta `/casino-clicker/` configurada en `vite.config.ts`.

### Cómo probarlo

1. Con Node 24 LTS, ejecutar `npm ci` y `npm run dev`. Abrir la dirección que muestra Vite.
2. Cambiar el tamaño de la ventana. Debe verse toda la pantalla, centrada y sin deformación. Agregar `?debug=1` al final de la dirección para ver el panel.
3. Ejecutar `npm run check` y `npm run shots`. Playwright usa su Chromium o el de Debian. Si no está instalado, ejecutar `npx playwright install chromium`. Revisar las capturas en `artifacts/screenshots/`.

### Pendientes

Para el primer despliegue, seleccionar **GitHub Actions** en **Settings → Pages → Source**. Si ya se integró el PR, ejecutar manualmente **Verificación y publicación** en `main`. La pantalla todavía no tiene mecánicas, arte ni sonido.
