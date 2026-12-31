# Servidor de salas (WebSocket)

Relevo mínimo para el online de Trivia Show Web cuando el navegador no
soporta WebRTC/P2P (caso típico: navegador integrado de PS4/PS5).
El anfitrión de cada sala sigue siendo la autoridad del juego; este
servidor solo crea salas por código de 6 caracteres y reenvía mensajes.

## En local

```bash
npm install
npm start            # puerto 8080 (o $PORT)
```

En el juego: Online → «Servidor WebSocket» → `ws://localhost:8080`
(todos los jugadores deben poner la misma URL).

## Gratis en Render

1. Sube esta carpeta `server/` a un repo de GitHub (o usa el repo del juego
   con *Root Directory* = `server`).
2. Render → New → Web Service → conecta el repo.
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Plan: Free.
3. Render te da una URL tipo `https://trivia-show-web.onrender.com`.
   En el juego se pone con `wss://`: `wss://trivia-show-web.onrender.com`.
4. Ojo: en el plan gratis el servicio se duerme sin uso y la primera
   conexión puede tardar ~1 minuto en despertar. Sin cuentas ni contraseñas
   en el juego; cualquiera con el código de sala puede entrar.
