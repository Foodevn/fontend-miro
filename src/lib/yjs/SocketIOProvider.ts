import { io, Socket } from 'socket.io-client';
import * as Y from 'yjs';
import { Awareness, applyAwarenessUpdate, encodeAwarenessUpdate } from 'y-protocols/awareness';

export class SocketIOProvider {
  public readonly awareness: Awareness;
  private socket: Socket;
  private doc: Y.Doc;
  private boardId: string;
  private _docUpdateHandler: (update: Uint8Array, origin: unknown) => void;
  private _awarenessUpdateHandler: (
    changes: { added: number[]; updated: number[]; removed: number[] },
    origin: unknown
  ) => void;

  constructor(boardId: string, doc: Y.Doc, token: string) {
    this.boardId = boardId;
    this.doc = doc;
    this.awareness = new Awareness(doc);

    const socketUrl = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:4000';

    this.socket = io(socketUrl, {
      auth: { token },
      transports: ['websocket', 'polling'],
    });

    // --- Socket event handlers ---

    this.socket.on('connect', () => {
      console.log('[SocketIOProvider] Connected, joining board:', boardId);
      this.socket.emit('join-board', boardId);
    });

    this.socket.on('yjs:sync', (data: ArrayBuffer) => {
      const update = new Uint8Array(data);
      Y.applyUpdate(this.doc, update, 'remote');
      console.log('[SocketIOProvider] Applied initial sync');
    });

    this.socket.on('yjs:update', (data: ArrayBuffer) => {
      const update = new Uint8Array(data);
      Y.applyUpdate(this.doc, update, 'remote');
    });

    this.socket.on('awareness:sync', (data: ArrayBuffer) => {
      const update = new Uint8Array(data);
      console.log('[SocketIOProvider] Received awareness:sync', update.length);
      applyAwarenessUpdate(this.awareness, update, null);
    });

    this.socket.on('awareness:update', (data: ArrayBuffer) => {
      const update = new Uint8Array(data);
      console.log('[SocketIOProvider] Received awareness:update', update.length);
      applyAwarenessUpdate(this.awareness, update, null);
    });

    this.socket.on('connect_error', (err: Error) => {
      console.error('[SocketIOProvider] Connection error:', err.message);
    });

    // --- Local doc updates → send to server ---

    this._docUpdateHandler = (update: Uint8Array, origin: unknown) => {
      if (origin !== 'remote') {
        this.socket.emit('yjs:update', this.boardId, update);
      }
    };
    this.doc.on('update', this._docUpdateHandler);

    // --- Local awareness updates → send to server ---

    this._awarenessUpdateHandler = (
      changes: { added: number[]; updated: number[]; removed: number[] },
      _origin: unknown
    ) => {
      const changedClients = [...changes.added, ...changes.updated, ...changes.removed];
      if (changedClients.length > 0) {
        const encodedUpdate = encodeAwarenessUpdate(this.awareness, changedClients);
        this.socket.emit('awareness:update', this.boardId, encodedUpdate);
      }
    };
    this.awareness.on('update', this._awarenessUpdateHandler);
  }

  destroy(): void {
    this.awareness.setLocalState(null);
    this.doc.off('update', this._docUpdateHandler);
    this.awareness.off('update', this._awarenessUpdateHandler);
    this.socket.emit('leave-board', this.boardId);
    this.socket.disconnect();
    this.awareness.destroy();
    console.log('[SocketIOProvider] Destroyed');
  }
}
