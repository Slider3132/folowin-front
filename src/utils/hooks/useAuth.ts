'use client';

import { tokenStore } from '@/lib/token-store';
import { useCallback, useSyncExternalStore } from 'react';

export type AuthSnapshot = {
  token: string | null;
  exp?: number;
  isAuth: boolean;
};

// Hoisted, cached server snapshot to avoid identity changes on SSR
const SERVER_SNAPSHOT: AuthSnapshot = {
  token: null,
  exp: undefined,
  isAuth: false,
};

const getServerSnapshot = () => SERVER_SNAPSHOT;

let CLIENT_SNAPSHOT: AuthSnapshot = SERVER_SNAPSHOT;
let clientKey = 'null|undefined|0';

const getClientSnapshot = (): AuthSnapshot => {
  const token = tokenStore.get();
  const exp = tokenStore.getExp();
  const isAuth = tokenStore.isAuthenticated();
  const nextKey = `${token ?? ''}|${exp ?? ''}|${isAuth ? 1 : 0}`;
  if (nextKey === clientKey) return CLIENT_SNAPSHOT;
  clientKey = nextKey;
  CLIENT_SNAPSHOT = { token, exp, isAuth };
  return CLIENT_SNAPSHOT;
};

export function useAuth(): AuthSnapshot {
  // Stable subscribe callback
  const subscribe = useCallback((notify: () => void) => {
    return tokenStore.onChange(() => notify());
  }, []);

  return useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
}
