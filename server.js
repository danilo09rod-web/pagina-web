const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const salas = {};

app.use(express.static(path.join(__dirname)));

io.on("connection", (socket) => {
  socket.on("unirseSala", (sala) => {
    socket.join(sala);

    if (!salas[sala]) {
      salas[sala] = {
        anfitrion: socket.id
      };

      socket.emit("asignadoAnfitrion");
    } else {
      socket.emit("usuarioNormal");
    }

    socket.on("disconnect", () => {
      if (salas[sala] && salas[sala].anfitrion === socket.id) {
        delete salas[sala];
      }
    });
  });

  socket.on("mensajeChat", (data) => {
  io.to(data.sala).emit("mensajeChat", {
    usuario: data.usuario,
    mensaje: data.mensaje
  });
});

  socket.on("reproducir", (sala) => {
    socket.to(sala).emit("reproducir");
  });

  socket.on("pausar", (sala) => {
    socket.to(sala).emit("pausar");
  });

  socket.on("sync", (data) => {
    socket.to(data.sala).emit("sync", data.tiempo);
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
