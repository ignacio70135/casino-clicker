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

## Tarea 02 — Estado, tiempo, guardado, números e idiomas

- `src/core/` mantiene una partida serializable (versión 2, dinero, idioma, ticks y semilla). La simulación avanza cada 100 ms de tiempo simulado con reloj y generador inyectados, independientemente de PixiJS. La migración de ejemplo conserva el dinero de la versión 1.
- `src/ui/game.ts` conecta la barra superior, los controles de depuración y el guardado local. Guarda cada 30 segundos reales, al ocultar o salir de la página y al cambiar dinero o idioma. Una versión desconocida o dañada pausa el guardado hasta importar o reiniciar explícitamente.
- `src/i18n/` traduce en vivo y aplica los separadores del idioma. Los millones se truncan a dos decimales como máximo. La notación científica usa hasta tres cifras significativas.
- `scripts/shots.mjs` comprueba recarga, cambio de idioma, exportación, borrado, importación y rechazo de texto incompatible.

### Cómo probarlo

1. Abrir la página con `?debug=1`. Pulsar **+1.000** y recargar. El saldo debe seguir en **1.000**. Elegir **English** y verificar que cambia a **1,000**.
2. Seleccionar **Español**, probar **+1M** y **×10**. Elegir **x100** y pulsar **Exportar** dos veces con un segundo de diferencia. El campo `ticks` del texto debe aumentar alrededor de 1.000.
3. Copiar el texto exportado. Borrar la partida y confirmar. Pegar el texto, importar y confirmar para recuperar el saldo. La velocidad vuelve a x1 al cargar.
4. Quitar `?debug=1`. El saldo, los idiomas y las opciones de guardado siguen disponibles.

### Pendientes

El ingreso por segundo sigue en cero. La simulación todavía no genera dinero. Las partidas se guardan en el navegador actual y se trasladan mediante el texto exportado.
