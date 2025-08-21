const socket = io();

const listaEntrantes = document.getElementById('listaEntrantes');

socket.on('nuevo-ticket', (ticket) => {
  if (!listaEntrantes) return;

  const div = document.createElement('div');
  div.className = 'alert alert-secondary';
  div.textContent = `Ticket #${ticket.id}: ${ticket.asunto}`;
  listaEntrantes.appendChild(div);
  listaEntrantes.scrollTop = listaEntrantes.scrollHeight;
});
