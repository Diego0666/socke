const socket = io();

const btnAtender = document.getElementById('btnAtender');
const btnResponder = document.getElementById('btnResponder');
const txtRespuesta = document.getElementById('txtRespuesta');
const listaEntrantes = document.getElementById('listaEntrantes');
const lblAtendiendo = document.getElementById('lblAtendiendo');
const lblPendientes = document.getElementById('lblPendientes');

btnAtender.addEventListener('click', () => {
  socket.emit('atender-ticket');
});

btnResponder.addEventListener('click', () => {
  const texto = txtRespuesta.value.trim();
  if (!texto) return;

  socket.emit('enviar-mensaje', { mensaje: texto, fecha: Date.now() });
  txtRespuesta.value = '';
  txtRespuesta.focus();
});

socket.on('tickets-pendientes', (cantidad) => {
  if (lblPendientes) lblPendientes.textContent = cantidad;
});

socket.on('ticket-atendido', (ticket) => {
  if (ticket && lblAtendiendo)
    lblAtendiendo.textContent = `Ticket #${ticket.id} - ${ticket.asunto}`;
  else if (lblAtendiendo)
    lblAtendiendo.textContent = 'No hay tickets';
});

socket.on('enviar-mensaje', (payload) => {
  if (!listaEntrantes) return;

  const div = document.createElement('div');
  div.textContent = payload.mensaje
    ? `Respuesta: ${payload.mensaje}`
    : 'Nuevo evento recibido';
  div.className = 'alert alert-secondary';
  listaEntrantes.appendChild(div);
  listaEntrantes.scrollTop = listaEntrantes.scrollHeight;
});

console.log('escritorio.js cargado');
