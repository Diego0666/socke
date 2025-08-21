const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public')); // Servir archivos estáticos desde /public

let tickets = [];
let ultimoTicket = 0;

io.on('connection', (socket) => {
  console.log('Cliente conectado', socket.id);

  // Enviar cantidad de tickets pendientes
  socket.emit('tickets-pendientes', tickets.length);

  // Manejar nuevo ticket
  socket.on('enviar-mensaje', (payload, callback) => {
    if (payload.tipo === 'nuevo-ticket') {
      ultimoTicket++;
      const ticket = {
        id: ultimoTicket,
        asunto: payload.asunto,
        detalle: payload.detalle,
        fecha: payload.fecha,
      };
      tickets.push(ticket);

      io.emit('nuevo-ticket', ticket); // A todos los clientes
      io.emit('tickets-pendientes', tickets.length);

      if (callback) callback(ultimoTicket);
    } else {
      // Otros mensajes simples
      io.emit('enviar-mensaje', payload);
      if (callback) callback();
    }
  });

  // Atender siguiente ticket
  socket.on('atender-ticket', () => {
    const siguiente = tickets.shift();
    io.emit('tickets-pendientes', tickets.length);
    io.emit('ticket-atendido', siguiente || null);
  });

  socket.on('disconnect', () => {
    console.log('Cliente desconectado', socket.id);
  });
});

const PORT = process.env.PORT || 8080;
server.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
