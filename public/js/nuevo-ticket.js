const socket = io();

const txtAsunto = document.getElementById('txtAsunto');
const txtDetalle = document.getElementById('txtDetalle');
const btnCrear = document.getElementById('btnCrear');
const mensajes = document.getElementById('mensajes');

function pushMensaje(texto) {
  if (!mensajes) return;
  const div = document.createElement('div');
  div.className = 'alert alert-info';
  div.textContent = texto;
  mensajes.appendChild(div);
  mensajes.scrollTop = mensajes.scrollHeight;
}

btnCrear.addEventListener('click', () => {
  const asunto = txtAsunto.value.trim();
  const detalle = txtDetalle.value.trim();

  if (!asunto || !detalle) {
    pushMensaje('Completa asunto y detalle antes de crear el ticket.');
    return;
  }

  const payload = {
    tipo: 'nuevo-ticket',
    asunto,
    detalle,
    fecha: Date.now(),
  };

  socket.emit('enviar-mensaje', payload, (id) => {
    pushMensaje(`Ticket creado (ID: ${id}): ${asunto}`);
  });

  txtAsunto.value = '';
  txtDetalle.value = '';
  txtAsunto.focus();
});
