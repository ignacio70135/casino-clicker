# GDD — Casino clicker (nombre definitivo pendiente)

## 1. Visión
- Clicker/incremental en pixel art con temática de casino. Foco: progresión y humor.
- Meta: ganar todo el dinero posible hasta comprar todos los casinos del mundo.
- Humor de caricatura que escala de a poco hasta lo absurdo.
- Final: cinemática del sistema solar girando como una tragamonedas hasta que los planetas se alinean; lluvia de monedas y "¡GANASTE!" / "YOU WIN!". Después, créditos y modo infinito.
- Duración objetivo: 8 a 12 horas hasta el final.
- Sin compras dentro del juego. Si se publica: Steam a precio mínimo y quizás itch.io.

## 2. Pantalla (base 1920×1080, resolución configurable)
- Arriba: dinero, $/s y Fama.
- Izquierda: panel con pestañas "Mejoras", "Desbloqueos" y "Barra" (bloqueada hasta remodelar el casino con barra).
- Arriba a la derecha: el casino en vista cenital inclinada (3/4), pixel art de colores brillantes.
- Abajo a la derecha: la tragamonedas manual con palanca.
- Abajo de todo: barra de noticias con titulares.
- Los sprites se dibujan en una grilla chica y se escalan por un número entero para que el pixel art se vea nítido.

## 3. Tragamonedas manual
- Tirar de la palanca es gratis: es el "click" del juego. También con la barra espaciadora.
- Empieza con 3 carriles y 1 fila.
- Símbolos: J, Q, K (pagan poco); ficha, dado, jarra de cerveza, dentadura de jubilado y billetera vacía (pagan medio); $ (paga más).
- Comodín (wild), desbloqueable: reemplaza a cualquier símbolo salvo la ruleta y el trébol.
- Hay premio con 3 o más símbolos iguales seguidos desde el carril izquierdo en una línea. Más símbolos, más paga.
- Mejoras: carriles hasta 7; filas hasta 5 (grilla final de 7 columnas × 5 filas); líneas diagonales como mejora posterior; más velocidad; símbolos especiales con efectos (pago extra).
- Símbolo ruleta: con 3 aparece una ruleta a pantalla completa que gira sola. Con 4 o más, tiros extra (4 = 2 tiros, 5 = 3, y así).
- Premios de la ruleta: dinero, multiplicador temporal o consumible gratis. "Cliente gratis" solo aparece si se compró la mejora que lo habilita.
- Los pagos de la máquina manual crecen con el progreso para que nunca quede irrelevante.

## 4. Casino y clientes
- Clases de cliente, de menor a mayor: callejero, pobre, jubilado, media, platita, jubilado VIP, millonario. Cada una genera un $/s base.
- Calidades de máquina, de menor a mayor: funciona, de los 90s, básica, moderna, premium. Cada una multiplica el $/s del cliente que la usa.
- Ingreso de un cliente = $/s de su clase × multiplicador de la máquina × multiplicadores globales.
- Las máquinas se compran por calidad. Cada casino tiene lugares limitados. Se pueden vender en cualquier momento (devuelven el 50 % del precio).
- La cantidad de clientes es un recurso: llegan a una tasa que depende de la Fama y del marketing, y ocupan máquinas libres. En pantalla entran y salen (rotación visual), pero la cantidad solo cambia por llegadas nuevas o desmayos.
- La clase de cada cliente que llega se sortea según la Fama: más Fama, clases más ricas.
- Fama: sube con la limpieza, la calidad promedio de las máquinas, la barra y el marketing.
- Marketing: mejoras que suben la tasa de llegada y atraen ciertas clases.
- El casino empieza abandonado: sucio, con telarañas y vacío. Se llena de vida a medida que crece.

## 5. Eventos y humor en el casino
- Gran premio: luces, monedas y festejo exagerado.
- Pérdida grande: el cliente se enoja, golpea la máquina (que tiembla) y mete más plata.
- Un golpe puede romper la máquina: humo y cartel "fuera de servicio" hasta que la arregle un técnico.
- Desmayo por cerveza: entran dos paramédicos con una camilla y se lo llevan; ningún otro cliente se da vuelta.
- Detalles chicos por todas partes. Cada evento tiene un nivel de absurdo (1 a 5) y aparece cuando el progreso lo habilita.
- Barra de noticias: titulares cada vez más absurdos según la etapa.
- Estilo: caricatura, español rioplatense; los nombres de las cosas son parte del chiste. Sin personas ni marcas reales.

## 6. Personal (se contrata en Mejoras)
- Técnicos: caminan hasta la máquina rota y la arreglan. Más técnicos, menos tiempo fuera de servicio.
- Limpieza: saca suciedad y telarañas y sube la Fama.
- Mozos: reparten consumibles. Más mozos, el efecto llega antes a todos y dura más.
- Bartenders (personal de barra): preparan los consumibles; más bartenders, menos espera entre pedidos. (Propuesta.)

## 7. Barra y consumibles
- Se desbloquea al remodelar el casino con una barra (pestaña Desbloqueos).
- Café: los clientes juegan más rápido; sube el $/s mientras dura.
- Cerveza: apuestan más; el extra es el doble que el del café, pero cada cliente tiene una chance chica de desmayarse. El desmayado se va en camilla, deja de generar y su lugar queda vacío hasta la próxima llegada normal (no se repone al instante: ese es el riesgo).
- Cerveza irlandesa: agrega por poco tiempo un trébol de 4 hojas a la tragamonedas manual; 3 o más tréboles pagan ×10 de su valor.
- Auto-tiro: la palanca se tira sola durante un tiempo.
- Los consumibles se aplican al casino que se está viendo.

## 8. Progresión
- Inicio: $0 y la palanca → primera máquina "funciona" → primer cliente.
- Pestaña Desbloqueos: mejoras grandes de una sola compra (ampliar el casino, remodelar con barra, comprar otro casino, etc.).
- Varios casinos a la vez: todos generan dinero y un selector cambia el que se ve. Cada casino nuevo es más grande y lujoso y tiene más lugares.
- Propuesta: 8 casinos con escena propia y, al final, la compra en bloque del "resto de los casinos del mundo". Al comprar el último, cinemática final.
- Reinicio con premio: "quiebra fraudulenta". Se pierde el progreso y se gana un multiplicador permanente.
- Ganancia sin jugar: al volver se cobra lo mismo que se habría ganado con el juego abierto según clientes y máquinas, sin tope. Los consumibles temporales no cuentan. Pantalla "Mientras no estabas…" con un chiste.

## 9. Números
- Menos de 1.000.000: número completo con separadores del idioma (es: 999.999 / en: 999,999).
- De 1 millón a menos de mil millones: abreviado con M (es: 1,5M / en: 1.5M).
- Desde 10^9: notación científica (es: 1,23×10⁹ / en: 1.23×10⁹).

## 10. Sonido
- Todo generado por código: ambiente de casino, música de fondo que cambia por casino y efectos (palanca, carriles, premios, golpes, monedas, camilla).
- Volumen separado para música, ambiente y efectos.

## 11. Opciones y guardado
- Volumen, idioma (español/inglés), resolución y pantalla completa, "reducir destellos".
- Autoguardado cada 30 segundos y al cerrar. Exportar e importar partida como texto.
- Logros y Steam Cloud solo si se publica en Steam.

## 12. Valores iniciales de balance (los ajusta la Tarea 23)
- $/s por clase: callejero 0,1 · pobre 0,5 · jubilado 2 · media 8 · platita 40 · jubilado VIP 200 · millonario 1.000
- Multiplicador por máquina: funciona ×1 · de los 90s ×3 · básica ×10 · moderna ×40 · premium ×200
- Costo de cada compra repetida: ×1,15 la anterior.
