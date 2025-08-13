// src/lib/token-store.ts
import { AuthEvent } from '@/@types/events';
import { bus } from '@/lib/event-bus';

const AUTH_CHANNEL = 'auth_channel' as const;

type Snapshot = { accessToken: string | null; accessExp?: number };
type Listener = (s: Snapshot) => void;

type BCMessage =
  | { type: 'SET'; accessToken: string; accessExp?: number }
  | { type: 'CLEAR' };

class TokenStore {
  private accessToken: string | null = null;
  private accessExp?: number;
  private timer: ReturnType<typeof setTimeout> | null = null;
  private listeners = new Set<Listener>();
  private bc?: BroadcastChannel;

  constructor() {
    if (typeof window !== 'undefined') {
      const BC: any = (window as any)['BroadcastChannel'];
      if (BC)
        this.initBroadcastChannel(BC as new (name: string) => BroadcastChannel);
    }
  }

  private initBroadcastChannel(BC: new (name: string) => BroadcastChannel) {
    this.bc = new BC(AUTH_CHANNEL);
    this.bc.onmessage = (ev) => {
      const msg = (ev as MessageEvent<BCMessage>).data;
      if (!msg || !('type' in msg)) return;

      if (msg.type === 'SET') {
        this.apply(msg.accessToken ?? null, msg.accessExp);
      }

      if (msg.type === 'CLEAR') {
        this.apply(null, undefined);
      }
    };
  }

  /** Застосувати локально без ребродкасту й повідомити слухачів/події */
  private apply(token: string | null, exp?: number) {
    // Ідемпотентність: якщо нічого не змінилося — не шумимо подіями
    if (this.accessToken === token && this.accessExp === exp) return;

    this.accessToken = token;
    this.accessExp = exp;
    this.scheduleAutoNotice();
    this.emit();

    bus.emit(token ? AuthEvent.REFRESHED : AuthEvent.LOGOUT);
  }

  get() {
    return this.accessToken;
  }
  getExp() {
    return this.accessExp;
  }
  isAuthenticated() {
    return !!this.accessToken;
  }
  secondsToExpiry() {
    return this.accessExp
      ? Math.max(0, Math.floor(this.accessExp - Date.now() / 1000))
      : 0;
  }

  onChange(fn: Listener) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  /** Публічне встановлення: локально + сигнал у BC з передачею самого токена */
  set(accessToken: string, accessExp?: number) {
    this.apply(accessToken, accessExp);
    this.bc?.postMessage({ type: 'SET', accessToken, accessExp } as BCMessage);
  }

  /** Публічне очищення: локально + сигнал у BC */
  clear() {
    this.apply(null, undefined);
    this.bc?.postMessage({ type: 'CLEAR' } as BCMessage);
  }

  private emit() {
    const snap: Snapshot = {
      accessToken: this.accessToken,
      accessExp: this.accessExp,
    };
    this.listeners.forEach((l) => l(snap));
  }

  private scheduleAutoNotice() {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    if (!this.accessExp) return;

    const skewSec = 60;
    const ms = this.accessExp * 1000 - Date.now() - skewSec * 1000;
    if (ms <= 0) return;

    this.timer = setTimeout(() => {
      bus.emit(AuthEvent.EXPIRING);
    }, ms);
  }
}

export const tokenStore = new TokenStore();

export const onAuthRefreshed = (cb: () => void) => {
  bus.on(AuthEvent.REFRESHED, cb);
  return () => bus.off(AuthEvent.REFRESHED, cb);
};
export const onAuthLogout = (cb: () => void) => {
  bus.on(AuthEvent.LOGOUT, cb);
  return () => bus.off(AuthEvent.LOGOUT, cb);
};
export const onAuthExpiring = (cb: () => void) => {
  bus.on(AuthEvent.EXPIRING, cb);
  return () => bus.off(AuthEvent.EXPIRING, cb);
};
