# AGENTS.md — Reglas del proyecto "Casino clicker"

## Contexto
- Juego clicker/incremental de casino en pixel art. El diseño completo está en docs/GDD.md: es la fuente de verdad.
- Los nombres, gags y titulares aprobados están en docs/CONTENIDO.md.
- El dueño del proyecto no programa. Decide lo creativo y prueba jugando. Toda la programación la haces tú.
- Trabajamos por tareas numeradas. Cada tarea es un PR pequeño.

## Tecnología (no cambiar sin pedido explícito)
- TypeScript en modo estricto, Vite, PixiJS para el casino y la tragamonedas, HTML/CSS para los paneles.
- Vitest para pruebas unitarias, Playwright para capturas y pruebas de humo, ESLint y Prettier.
- Node LTS. Sin dependencias nuevas salvo que la tarea lo pida.
- Sin archivos de arte ni de audio externos: los sprites y el sonido se generan con código.

## Estructura
- src/core/: lógica pura (estado, economía, clientes, tragamonedas, guardado). Sin PixiJS ni DOM. Nunca uses Math.random ni Date.now directo: usa el RNG con semilla y el reloj inyectados.
- src/data/: todos los números de balance, símbolos, mejoras, consumibles, clases y máquinas. Ningún número de balance fuera de aquí.
- src/render/: escenas PixiJS. Leen el estado y la cola de eventos; nunca cambian la economía.
- src/ui/: paneles HTML/CSS (pestañas, botones, opciones).
- src/art/: sprites como código (paleta + filas de caracteres) y el generador de texturas.
- src/audio/: sintetizador Web Audio (música, ambiente, efectos).
- src/i18n/: es.json (principal, español rioplatense) y en.json. Ningún texto visible escrito directo en el código.
- La simulación corre a paso fijo de 10 ticks por segundo, separada del dibujo (60 fps).
- core avisa a render con una cola de eventos con nombre (por ejemplo bigWin, machineHit, clientFainted).

## Reglas de trabajo
1. Haz solo lo que pide la tarea. No adelantes tareas futuras ni reorganices código que no se pidió.
2. No modifiques docs/GDD.md ni docs/CONTENIDO.md salvo que la tarea lo pida. Si algo es ambiguo, elige la opción más simple, anótala en "Dudas" del PR y sigue.
3. No cambies valores de balance salvo que la tarea lo pida.
4. Toda lógica nueva en src/core lleva pruebas. Todo texto nuevo va en es.json y en.json (en inglés puede ser provisorio, con el prefijo TODO-EN:).
5. El guardado tiene número de versión. Si cambia la forma del estado, sube la versión y agrega una migración con su prueba. Nunca rompas partidas existentes.
6. Antes de entregar: npm run check (tipos, lint, pruebas y build) debe pasar, y npm run shots debe generar capturas en artifacts/screenshots/. Mira esas capturas y corrige lo que se vea mal.
7. Rendimiento: con 200 clientes en pantalla el juego debe seguir fluido. No crees objetos en cada cuadro sin necesidad.
8. Actualiza docs/PROGRESS.md: tarea hecha, archivos principales y pendientes conocidos.
9. Escribe la descripción del PR en español con cuatro secciones: "Qué cambió", "Cómo probarlo" (pasos para alguien que no programa, usando ?debug=1), "Dudas" y "Riesgos".

## Modo debug
Con ?debug=1 en la URL aparece un panel para sumar dinero, cambiar la velocidad (x1, x10, x100), forzar eventos y borrar la partida. Sin ese parámetro nunca se ve. Cada tarea que agregue algo para probar suma su botón aquí.

## Review guidelines
- Trata como P1: lógica de economía dentro de src/render o src/ui; números de balance fuera de src/data; textos visibles sin i18n; cambios en el estado guardado sin migración; Math.random o Date.now en src/core; cambios fuera del alcance de la tarea.
