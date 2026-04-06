import { createServer } from 'http';
import { Server } from 'socket.io';
import { generateRandomDrop } from './data';

const PORT = 3001;

const httpServer = createServer();
const io = new Server(httpServer, {
  cors: {
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST'],
  },
});

function scheduleNextDrop() {
  const delay = Math.random() * 500 + 300;

  setTimeout(() => {
    const count = Math.floor(Math.random() * 4) + 1;
    const drops = Array.from({ length: count }, () => generateRandomDrop());
    io.emit('new-drops', drops);
    scheduleNextDrop();
  }, delay);
}

const INITIAL_COUNT = 15;

io.on('connection', (socket) => {
  const initialDrops = Array.from({ length: INITIAL_COUNT }, () => generateRandomDrop());
  socket.emit('initial-drops', initialDrops);

  socket.on('disconnect', () => {
  });
});

httpServer.listen(PORT, () => {
  console.log(`Socket.IO mock server running on http://localhost:${PORT}`);
  scheduleNextDrop();
});
