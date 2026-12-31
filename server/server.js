// Servidor WebSocket mínimo de salas para Trivia Show Web.
// Solo hace de relevo: el anfitrión (primer jugador de la sala) sigue
// siendo la autoridad de preguntas/temporizador/revelado, igual que en P2P.
// Pensado para navegadores sin WebRTC (p. ej. el de PlayStation).
// Uso: npm install && npm start   (PORT por variable de entorno, def. 8080)
"use strict";
const http = require("http");
const { WebSocketServer } = require("ws");

const PORT = process.env.PORT || 8080;
const rooms = new Map(); // code -> { host: ws, clients: Map<netId, ws> }
let nextNetId = 1;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Trivia Show Web · servidor de salas OK. Salas activas: " + rooms.size + "\n");
});
const wss = new WebSocketServer({ server });

function send(ws, obj) {
  if (ws && ws.readyState === 1) ws.send(JSON.stringify(obj));
}

wss.on("connection", (ws) => {
  ws._netId = nextNetId++;
  ws._code = null;
  ws.on("message", (raw) => {
    let msg;
    try { msg = JSON.parse(raw.toString()); } catch (e) { return; }

    if (msg.t === "create" || msg.t === "join") {
      const code = String(msg.code || "").toUpperCase().slice(0, 6);
      if (code.length !== 6) return send(ws, { t: "error", msg: "Código de sala no válido." });
      if (msg.t === "create") {
        if (rooms.has(code)) return send(ws, { t: "error", msg: "Ese código ya está en uso, prueba otra vez." });
        rooms.set(code, { host: ws, clients: new Map([[ws._netId, ws]]) });
        ws._code = code; ws._isHost = true;
        return send(ws, { t: "joined", host: true, id: ws._netId, code });
      }
      const room = rooms.get(code);
      if (!room) return send(ws, { t: "error", msg: "No existe ninguna sala con ese código (o el anfitrión salió)." });
      if (room.clients.size >= 4) return send(ws, { t: "error", msg: "La sala está llena (4/4)." });
      room.clients.set(ws._netId, ws);
      ws._code = code; ws._isHost = false;
      send(ws, { t: "joined", host: false, id: ws._netId, code });
      // el hello del invitado va al anfitrión como un relay más
      if (msg.hello) send(room.host, { t: "relay", from: ws._netId, data: msg.hello });
      return;
    }

    if (msg.t === "relay" && ws._code) {
      const room = rooms.get(ws._code);
      if (!room) return;
      if (msg.to === "host") {
        send(room.host, { t: "relay", from: ws._netId, data: msg.data });
      } else if (msg.to === "all") {
        for (const [id, client] of room.clients) {
          if (client !== ws) send(client, { t: "relay", from: ws._netId, data: msg.data });
        }
      } else {
        send(room.clients.get(msg.to), { t: "relay", from: ws._netId, data: msg.data });
      }
    }
  });

  ws.on("close", () => {
    if (!ws._code) return;
    const room = rooms.get(ws._code);
    if (!room) return;
    room.clients.delete(ws._netId);
    if (ws._isHost) {
      for (const client of room.clients.values())
        send(client, { t: "relay", from: 0, data: { t: "hostLeft" } });
      rooms.delete(ws._code);
    } else {
      send(room.host, { t: "peerLeft", from: ws._netId });
      if (room.clients.size === 0) rooms.delete(ws._code);
    }
  });
});

server.listen(PORT, () => {
  console.log("Trivia Show Web · servidor de salas en puerto " + PORT);
});
