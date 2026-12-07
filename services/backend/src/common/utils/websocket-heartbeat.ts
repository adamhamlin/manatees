import { WebSocket } from '@fastify/websocket';

const WEBSOCKET_HEARTBEAT_INTERVAL_MS = 30_000;

export function setupWebSocketHeartbeat(socket: WebSocket, onTimeout: () => void): void {
  let isAlive = true;
  socket.on('pong', () => {
    isAlive = true;
  });

  const heartbeat = setInterval(() => {
    if (socket.readyState !== 1) {
      clearInterval(heartbeat);
      return;
    }

    if (!isAlive) {
      onTimeout();
      socket.terminate();
      return;
    }

    isAlive = false;
    socket.ping();
  }, WEBSOCKET_HEARTBEAT_INTERVAL_MS);

  socket.on('close', () => clearInterval(heartbeat));
}
