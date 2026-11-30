import { FIREBASE_CONFIG, isFirebaseConfigured } from './firebase-config.js';

const FIREBASE_SDK_VERSION = '11.0.2';

function makePlayerId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return 'p_' + crypto.randomUUID().slice(0, 12);
  }
  return 'p_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}

export function sanitizeRoomId(raw) {
  const cleaned = String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9가-힣_-]/g, '')
    .slice(0, 24);
  return cleaned || 'st-michaela';
}

export function getRoomIdFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    return sanitizeRoomId(params.get('room') || 'st-michaela');
  } catch {
    return 'st-michaela';
  }
}

/**
 * Dual-mode Chapel Multiplayer Client:
 * - Online mode: Firebase Realtime Database (when js/firebase-config.js is filled in)
 * - Local preview mode: BroadcastChannel + localStorage (works immediately across browser tabs)
 *
 * Privacy guarantee: Confessional text is NEVER sent through this module.
 */
export class ChapelMultiplayer {
  constructor({
    roomId = getRoomIdFromUrl(),
    onPeersChanged = () => {},
    onPeerEvent = () => {},
    onCandlesChanged = () => {},
    onStatusChanged = () => {},
  } = {}) {
    this.roomId = sanitizeRoomId(roomId);
    this.playerId = makePlayerId();
    this.onPeersChanged = onPeersChanged;
    this.onPeerEvent = onPeerEvent;
    this.onCandlesChanged = onCandlesChanged;
    this.onStatusChanged = onStatusChanged;

    this.mode = 'connecting'; // 'firebase' | 'local' | 'offline'
    this.peers = new Map(); // id -> state object
    this.lastEventTs = new Map(); // peerId -> last processed event.ts
    this.latestLocalState = null;
    this.lastSentTime = 0;
    this.heartbeatTimer = null;
    this.sweepTimer = null;

    // Transport handles
    this.fb = null;
    this.channel = null;
    this.disposed = false;
  }

  async connect(initialState) {
    this.latestLocalState = { ...initialState, updatedAt: Date.now() };

    if (isFirebaseConfigured()) {
      try {
        await this._connectFirebase();
        return;
      } catch (err) {
        console.warn('[ChapelMultiplayer] Firebase connection failed, falling back to local mode:', err);
      }
    }
    this._connectLocalChannel();
  }

  async _connectFirebase() {
    const [{ initializeApp, getApps }, dbMod] = await Promise.all([
      import(`https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-app.js`),
      import(`https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-database.js`),
    ]);

    const app = getApps().length ? getApps()[0] : initializeApp(FIREBASE_CONFIG);
    const db = dbMod.getDatabase(app);

    const roomPath = `chapels/${this.roomId}`;
    const playersRef = dbMod.ref(db, `${roomPath}/players`);
    const myRef = dbMod.ref(db, `${roomPath}/players/${this.playerId}`);
    const candlesRef = dbMod.ref(db, `${roomPath}/candles`);
    const connectedRef = dbMod.ref(db, '.info/connected');

    this.fb = { db, dbMod, playersRef, myRef, candlesRef, connectedRef, unsubs: [] };

    const unsubConn = dbMod.onValue(connectedRef, (snap) => {
      if (this.disposed) return;
      if (snap.val() === true) {
        dbMod.onDisconnect(myRef).remove().catch(() => {});
        if (this.latestLocalState) {
          dbMod
            .set(myRef, { ...this.latestLocalState, updatedAt: Date.now() })
            .catch((err) => console.warn('[ChapelMultiplayer] Firebase write error:', err));
        }
        this.mode = 'firebase';
        this.onStatusChanged({ mode: 'firebase', roomId: this.roomId });
      }
    });

    const unsubPlayers = dbMod.onValue(playersRef, (snap) => {
      if (this.disposed) return;
      const val = snap.val() || {};
      const now = Date.now();
      const nextIds = new Set();

      for (const [id, data] of Object.entries(val)) {
        if (id === this.playerId || !data) continue;
        // Ignore stale ghost entries older than 65s
        if (data.updatedAt && now - data.updatedAt > 65000) continue;
        nextIds.add(id);
        this.peers.set(id, data);
        this._checkPeerEvent(id, data);
      }

      for (const id of Array.from(this.peers.keys())) {
        if (!nextIds.has(id)) {
          this.peers.delete(id);
          this.lastEventTs.delete(id);
        }
      }
      this.onPeersChanged(this.peers);
    });

    const unsubCandles = dbMod.onValue(candlesRef, (snap) => {
      if (this.disposed) return;
      const val = snap.val();
      if (val && typeof val.count === 'number') {
        this.onCandlesChanged({
          count: Math.max(1, Math.min(18, Math.floor(val.count))),
          lastBy: val.lastBy || '',
          bySelf: val.lastById === this.playerId,
        });
      }
    });

    this.fb.unsubs.push(unsubConn, unsubPlayers, unsubCandles);

    // Periodic full-state heartbeat so active presence self-heals after brief network drops
    this.heartbeatTimer = setInterval(() => {
      if (this.disposed || !this.latestLocalState) return;
      this.fb.dbMod
        .set(myRef, { ...this.latestLocalState, updatedAt: Date.now() })
        .catch(() => {});
    }, 15000);

    window.addEventListener('beforeunload', this._handleUnload);
    this.mode = 'firebase';
    this.onStatusChanged({ mode: 'firebase', roomId: this.roomId });
  }

  _connectLocalChannel() {
    this.mode = 'local';
    const chanName = `mika-chapel-room-${this.roomId}`;
    const candleKey = `mika-chapel-local-candles-${this.roomId}`;

    // Restore shared local tab candle count if present
    try {
      const savedCount = parseInt(localStorage.getItem(candleKey) || '1', 10);
      if (savedCount > 1) {
        this.onCandlesChanged({
          count: Math.min(18, savedCount),
          lastBy: '',
          bySelf: true,
        });
      }
    } catch {}

    if (typeof BroadcastChannel !== 'undefined') {
      this.channel = new BroadcastChannel(chanName);
      this.channel.onmessage = (e) => {
        if (this.disposed) return;
        const msg = e.data;
        if (!msg || msg.from === this.playerId) return;

        if (msg.type === 'hello') {
          this._upsertLocalPeer(msg.from, msg.state);
          // Reply with our own current state so the newcomer sees us immediately
          if (this.latestLocalState) {
            this.channel.postMessage({
              type: 'state',
              from: this.playerId,
              state: { ...this.latestLocalState, updatedAt: Date.now() },
            });
          }
        } else if (msg.type === 'state') {
          this._upsertLocalPeer(msg.from, msg.state);
        } else if (msg.type === 'candle') {
          this.onCandlesChanged({
            count: Math.max(1, Math.min(18, msg.count)),
            lastBy: msg.lastBy || '',
            bySelf: false,
          });
        } else if (msg.type === 'bye') {
          this.peers.delete(msg.from);
          this.lastEventTs.delete(msg.from);
          this.onPeersChanged(this.peers);
        }
      };

      // Announce arrival
      this.channel.postMessage({
        type: 'hello',
        from: this.playerId,
        state: this.latestLocalState,
      });

      this.heartbeatTimer = setInterval(() => {
        if (this.disposed || !this.latestLocalState || !this.channel) return;
        this.channel.postMessage({
          type: 'state',
          from: this.playerId,
          state: { ...this.latestLocalState, updatedAt: Date.now() },
        });
      }, 3500);

      this.sweepTimer = setInterval(() => {
        if (this.disposed) return;
        const now = Date.now();
        let removed = false;
        for (const [id, data] of Array.from(this.peers.entries())) {
          if (now - (data.updatedAt || 0) > 12000) {
            this.peers.delete(id);
            this.lastEventTs.delete(id);
            removed = true;
          }
        }
        if (removed) this.onPeersChanged(this.peers);
      }, 4000);
    }

    window.addEventListener('beforeunload', this._handleUnload);
    window.addEventListener('pagehide', this._handleUnload);
    this.onStatusChanged({ mode: 'local', roomId: this.roomId });
  }

  _upsertLocalPeer(id, state) {
    if (!state) return;
    const stamped = { ...state, updatedAt: Date.now() };
    this.peers.set(id, stamped);
    this._checkPeerEvent(id, stamped);
    this.onPeersChanged(this.peers);
  }

  _checkPeerEvent(peerId, data) {
    const ev = data && data.event;
    if (!ev || !ev.ts) return;
    const prevTs = this.lastEventTs.get(peerId) || 0;
    if (ev.ts > prevTs) {
      this.lastEventTs.set(peerId, ev.ts);
      // Only fire fresh events (within 10s) so newly joining users don't replay old actions
      if (Date.now() - ev.ts < 10000) {
        this.onPeerEvent(peerId, ev, data);
      }
    }
  }

  _handleUnload = () => {
    if (this.mode === 'local' && this.channel) {
      try {
        this.channel.postMessage({ type: 'bye', from: this.playerId });
      } catch {}
    } else if (this.mode === 'firebase' && this.fb) {
      try {
        this.fb.dbMod.remove(this.fb.myRef);
      } catch {}
    }
  };

  /**
   * Sends local avatar transform & posture. Throttled to ~10Hz unless force=true.
   */
  sendState(state, force = false) {
    const now = Date.now();
    this.latestLocalState = {
      ...(this.latestLocalState || {}),
      ...state,
      updatedAt: now,
    };

    if (!force && now - this.lastSentTime < 100) return;
    this.lastSentTime = now;

    if (this.mode === 'firebase' && this.fb) {
      this.fb.dbMod.set(this.fb.myRef, this.latestLocalState).catch(() => {});
    } else if (this.mode === 'local' && this.channel) {
      this.channel.postMessage({
        type: 'state',
        from: this.playerId,
        state: this.latestLocalState,
      });
    }
  }

  /**
   * Broadcasts a one-shot action event ('signCross' | 'candle' | 'greet').
   */
  sendEvent(type, text = '') {
    const ev = { type, text, ts: Date.now() };
    this.sendState({ event: ev }, true);
  }

  /**
   * Syncs shared votive candle count across everyone in the room.
   */
  publishCandleCount(count, playerName) {
    const clamped = Math.max(1, Math.min(18, Math.floor(count)));
    if (this.mode === 'firebase' && this.fb) {
      this.fb.dbMod
        .set(this.fb.candlesRef, {
          count: clamped,
          lastBy: playerName,
          lastById: this.playerId,
          updatedAt: Date.now(),
        })
        .catch(() => {});
    } else if (this.mode === 'local') {
      try {
        localStorage.setItem(`mika-chapel-local-candles-${this.roomId}`, String(clamped));
      } catch {}
      if (this.channel) {
        this.channel.postMessage({
          type: 'candle',
          from: this.playerId,
          count: clamped,
          lastBy: playerName,
        });
      }
    }
  }

  getPeerCount() {
    return this.peers.size;
  }

  dispose() {
    this.disposed = true;
    this._handleUnload();
    if (this.heartbeatTimer) clearInterval(this.heartbeatTimer);
    if (this.sweepTimer) clearInterval(this.sweepTimer);
    window.removeEventListener('beforeunload', this._handleUnload);
    window.removeEventListener('pagehide', this._handleUnload);
    if (this.channel) {
      this.channel.close();
      this.channel = null;
    }
    if (this.fb) {
      this.fb.unsubs.forEach((fn) => {
        try {
          fn();
        } catch {}
      });
      this.fb = null;
    }
  }
}
