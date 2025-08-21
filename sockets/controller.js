const socketController = (socket) => {
  console.log('Cliente conectado', socket.id);


  socket.on('disconnect', () => {
    console.log('Cliente desconectado', socket.id);
  });


  socket.on('enviar-mensaje', (payload = {}, callback) => {

    const id = 123456789;

    if (typeof callback === 'function') {
      try {
        callback(id);
      } catch (err) {
        console.error('Error en callback del cliente:', err);
      }
    }


    socket.broadcast.emit('enviar-mensaje', payload);


  });
};

module.exports = { socketController };
