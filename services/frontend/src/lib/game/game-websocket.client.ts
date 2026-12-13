import { serverGameEventSchema, type ClientGameEvent, type ServerGameEvent } from '@manatees/shared/types';

import { environment } from '../environment';

export type GameWebSocketConnectionStatus = 'connecting' | 'connected' | 'reconnecting' | 'disconnected';
export type GameWebSocketReconnectProgress = { attempt: number; retryInSeconds: number };

const RECONNECT_BASE_DELAY_MS = 1_000;
const RECONNECT_MAX_DELAY_MS = 5_000;

export class ManateesGameWebSocketClient {
  private socket: WebSocket | undefined;
  private reconnectTimer: ReturnType<typeof setTimeout> | undefined;
  private reconnectCountdownTimer: ReturnType<typeof setInterval> | undefined;
  private reconnectAttempts = 0;
  private isDisconnected = false;

  constructor(
    private readonly gameId: string,
    private readonly onMessage: (message: ServerGameEvent) => void,
    private readonly onStatusChange: (
      status: GameWebSocketConnectionStatus,
      reconnectProgress?: GameWebSocketReconnectProgress,
    ) => void,
    private readonly onError: (error: unknown) => void,
  ) {}

  connect(): void {
    this.openSocket();
  }

  disconnect(): void {
    this.isDisconnected = true;
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = undefined;
    }
    this.clearReconnectCountdown();

    const socket = this.socket;
    this.socket = undefined;
    socket?.close(1000);
    this.onStatusChange('disconnected');
  }

  send(event: ClientGameEvent): boolean {
    if (this.socket?.readyState !== WebSocket.OPEN) {
      return false;
    }

    this.socket.send(JSON.stringify(event));
    return true;
  }

  private openSocket(): void {
    if (this.isDisconnected) {
      return;
    }

    try {
      const url = new URL(`/game/${encodeURIComponent(this.gameId)}`, environment.apiUrl);
      url.protocol = url.protocol === 'https:' ? 'wss:' : 'ws:';
      const socket = new WebSocket(url);
      this.socket = socket;

      socket.addEventListener('open', () => {
        if (!this.isCurrentSocket(socket)) {
          return;
        }

        this.reconnectAttempts = 0;
        this.onStatusChange('connected');
      });

      socket.addEventListener('message', (event) => {
        if (!this.isCurrentSocket(socket)) {
          return;
        }

        this.onMessage(serverGameEventSchema.parse(JSON.parse(event.data)));
      });

      socket.addEventListener('close', (event) => {
        if (!this.isCurrentSocket(socket)) {
          return;
        }

        this.socket = undefined;
        if (event.code === 1001) {
          this.onStatusChange('disconnected');
          return;
        }

        this.scheduleReconnect();
      });
    } catch (error) {
      this.onStatusChange('disconnected');
      this.onError(error);
    }
  }

  /**
   * Reconnection can leave queued events from a replaced socket; only the active socket may update client state.
   */
  private isCurrentSocket(socket: WebSocket): boolean {
    return this.socket === socket;
  }

  private scheduleReconnect(): void {
    if (this.isDisconnected || this.reconnectTimer) {
      return;
    }

    const delay = Math.min(RECONNECT_BASE_DELAY_MS * 2 ** this.reconnectAttempts, RECONNECT_MAX_DELAY_MS);
    const jitteredDelay = Math.round(delay * (0.75 + Math.random() * 0.5));
    this.reconnectAttempts += 1;
    const attempt = this.reconnectAttempts;
    const reconnectAt = Date.now() + jitteredDelay;
    let lastReportedSeconds = -1;
    const updateCountdown = (): void => {
      const retryInSeconds = Math.max(0, Math.ceil((reconnectAt - Date.now()) / 1_000));
      if (retryInSeconds === lastReportedSeconds) {
        return;
      }

      lastReportedSeconds = retryInSeconds;
      this.onStatusChange('reconnecting', { attempt, retryInSeconds });
    };

    updateCountdown();
    this.reconnectCountdownTimer = setInterval(updateCountdown, 250);
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = undefined;
      this.clearReconnectCountdown();
      this.openSocket();
    }, jitteredDelay);
  }

  private clearReconnectCountdown(): void {
    if (this.reconnectCountdownTimer) {
      clearInterval(this.reconnectCountdownTimer);
      this.reconnectCountdownTimer = undefined;
    }
  }
}
