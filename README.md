# Trivia Show Web v2 — 3D + online + PS4/PS5

Concurso de preguntas en 3D primera persona, juego **original** de
SoyHckrcitoo (código, arte, preguntas y sonidos propios; sin afiliación
con ningún juego de Steam). Coge lingotes del pedestal central (máx. 6 en
manos), repártelos entre las 4 cintas y salva solo los de la respuesta
correcta; el resto cae a la piscina de pirañas. Tras revelar, devuelve
los lingotes salvados al centro antes de la siguiente pregunta.

- 10 preguntas, 40 lingotes, **preguntas infinitas sin repetición**: banco
  propio de 292 en español (10 categorías) + generador procedural (mates,
  capitales, elementos, animales, años, binario…) con más de 5.500 únicas
  finitas y las de cálculo sin fin. Registro persistente de vistas: nunca se
  repite una hasta agotar su familia; contador y reinicio en Opciones.
- 23 rondas especiales con toggles Sí/No (Empezar → Opciones de juego):
  giratoria, rápida, doble botín, apagón, espejo, pirañas hambrientas,
  cristal personal, suelo resbaladizo, gravedad baja, intercambio, niebla,
  impostor, respuestas invisibles, tercera persona, memoria, lingotes
  pesados, turbo, viento, trampolín, carrusel, linterna, cámara loca y
  suelo pegajoso.
- Perfil con personaje 3D, trajes/sombreros/caras/accesorios, banco de
  lingotes y coronas
  (se gana 1 corona llegando al final con oro; artículos con coronas).
- Coop local 2-4 y online 2-4 con código de sala de 6 caracteres.
- Teclado, ratón y mandos de cualquier tipo (Xbox, PlayStation, Switch,
  8BitDo, genéricos; remapeo en Opciones → Mando, vibración).
- `clasico.html` = versión 2D v1. `test-ps.html` = diagnóstico PS4/PS5.

## Jugar en web

Abre `index.html` (o la web publicada). Sin CDN: Three.js y PeerJS van
vendorizados en `js/`, funciona offline salvo el online.

Controles PC: clic para capturar el ratón · WASD moverte · ratón mirar ·
Shift correr · Espacio saltar · E recoger/depositar · Q retirar ·
R depositar/recoger todos · C primera/tercera persona · Enter confirmar ·
Esc pausa · F pantalla completa · M silencio. También botones +/− bajo
cada respuesta.

Mando: stick izquierdo moverte, derecho mirar, botón inferior
(A/✕/B) recoger/depositar/elegir, derecho (B/○/A) retirar, superior
(Y/△/X) saltar, gatillo correr, Start/Options/+ confirmar o pausa.

## Online

- **Por defecto P2P (PeerJS)**: Empezar → Crear sala, pasa el código de
  6 caracteres; tus amigos: Unirse → código. Sin cuentas. El anfitrión
  es la autoridad (preguntas, temporizador, revelado) y sus toggles de
  rondas mandan. Si el anfitrión sale, la sala se cierra.
- **Servidor WebSocket** (recomendado para navegador PlayStation, que
  puede no soportar WebRTC): carpeta `server/` lista para Render gratis
  (ver `server/README.md`). Todos ponen la misma URL `wss://…` en
  Online → «Servidor WebSocket», o entra con `?ws=wss://tu-servidor`.
- Enlace directo a una sala: `index.html?sala=CODIGO`.

## PS4 / PS5 (navegador integrado)

- **PS4**: abre el navegador de internet y escribe la URL del juego.
  Añade `?ps=1` al final para forzar el modo PlayStation.
- **PS5**: no tiene app de navegador visible. La vía habitual es abrir
  un enlace recibido (p. ej. enviarte la URL por un mensaje de PSN desde
  el móvil/PC y abrirla en la consola) o usar los accesos que Sony deje
  en cada firmware. No prometemos que Sony no cierre esos trucos: si no
  abre, prueba primero `test-ps.html` para ver qué soporta tu consola.
- Modo PS: gráficos bajos, textos y botones grandes +/− para repartir,
  cámara del plató (L1/R1 cambia de vista), cruceta + ✕ en menús, y
  caminar con el stick si el mando responde. Si no hay WebGL, cae solo
  a la versión 2D (`clasico.html`), nunca pantalla en blanco.
- Para el online en PS usa el servidor WebSocket (arriba).

## Descargas Windows / Mac

Zips portables sin firmar (Electron): descomprime y doble clic.

- Windows: si SmartScreen avisa, «Más información» → «Ejecutar de todas formas».
- Mac: clic derecho en la app → «Abrir» (Gatekeeper). Hay zip Apple
  Silicon (M1-M4) y zip Intel.

## Desarrollo

```bash
python3 build-v2.py     # src/template-v2.html + banco -> v2/index.html (+ clasico.html)
node test-v2.mjs        # Playwright: capturas, partida, online WS 2 contextos, modo PS
node pack-v2.mjs        # Electron Windows x64 + Mac arm64/x64 -> dist-v2/
```

Tiempos y distribución ajustables en el objeto `CONFIG` al principio del
script de `src/template-v2.html`.
