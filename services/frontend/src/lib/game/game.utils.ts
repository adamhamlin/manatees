import { serverGameEventSchema, type ServerGameEvent } from '@manatees/shared/types';

import { environment } from '../environment';

export function connectToGame(
  gameId: string,
  onMessage: (message: ServerGameEvent) => void,
  onOpen?: () => void,
  onClose?: () => void
): WebSocket {
  const url = new URL(`/game/${encodeURIComponent(gameId)}`, environment.apiUrl);
  url.protocol = url.protocol === 'https:' ? 'wss:' : 'ws:';
  const socket = new WebSocket(url);

  socket.addEventListener('open', () => {
    onOpen?.();
  });

  socket.addEventListener('message', (event) => {
    const message = serverGameEventSchema.parse(JSON.parse(event.data));
    onMessage(message);
  });

  socket.addEventListener('close', () => {
    onClose?.();
  });

  return socket;
}
