// src/store/auth/refresh.ts
import type { BffRefreshResponse } from '@/@types/auth';
import { tokenStore } from '@/lib/token-store';

function waitForExternalRefresh(timeoutMs = 5000): Promise<BffRefreshResponse> {
  return new Promise((resolve, reject) => {
    const token = tokenStore.get();
    const exp = tokenStore.getExp();
    if (token) {
      resolve({ accessToken: token, accessExp: exp });
      return;
    }
    const off = tokenStore.onChange(({ accessToken, accessExp }) => {
      if (accessToken) {
        off();
        resolve({ accessToken, accessExp });
      }
    });
    const t = setTimeout(() => {
      off();
      reject(new Error('Refresh wait timeout'));
    }, timeoutMs);
    // safety: clear timeout when promise settles (in case resolve happens first)
    // TS is fine: resolve/reject will GC 't', but we clear explicitly
    const _ = (p: Promise<any>) => p.finally(() => clearTimeout(t));
    _((async () => {})());
  });
}

let refreshPromise: Promise<BffRefreshResponse> | null = null;

async function callBffRefresh(): Promise<BffRefreshResponse> {
  const res = await fetch('/api/auth/refresh', {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
  });
  if (!res.ok) {
    const err: any = new Error(`Refresh failed: ${res.status}`);
    err.status = res.status;
    throw err;
  }
  return res.json();
}

export async function globalRefresh(): Promise<BffRefreshResponse> {
  // Helper: start (or join) single-flight in this tab
  const startSingleFlight = async (): Promise<BffRefreshResponse> => {
    if (refreshPromise) return refreshPromise;
    refreshPromise = (async () => {
      const { accessToken, accessExp } = await callBffRefresh();
      tokenStore.set(accessToken, accessExp); // will broadcast to other tabs
      return { accessToken, accessExp };
    })();
    try {
      return await refreshPromise;
    } finally {
      refreshPromise = null;
    }
  };

  // If LockManager is available, try to act as leader; otherwise wait for leader
  const hasLocks =
    typeof window !== 'undefined' &&
    typeof (navigator as any)?.locks?.request === 'function';

  if (hasLocks) {
    // Try to grab exclusive lock immediately; if not available, don't queue — just wait for signal
    const result = await (navigator as any).locks.request(
      'auth-refresh',
      { mode: 'exclusive', ifAvailable: true },
      async (lock: any) => {
        if (lock) {
          // We are the leader
          return startSingleFlight();
        } else {
          // Another tab is leader; wait for its update (bounded), then fall back
          try {
            return await waitForExternalRefresh(5000);
          } catch {
            // Leader might have crashed — do a single-flight ourselves
            return await startSingleFlight();
          }
        }
      }
    );
    return result;
  }

  // No LockManager support — single-flight in this tab; other tabs will sync via BroadcastChannel
  return startSingleFlight();
}

// ПОВЕРТАЄ true, якщо після операції є валідний access-токен
export async function bootstrapAccess(): Promise<boolean> {
  const exp = tokenStore.getExp();
  const skew = 60_000; // 60s
  const nearExpire = !exp || exp * 1000 - Date.now() < skew;

  if (!tokenStore.get() || nearExpire) {
    try {
      await globalRefresh();
    } catch (e: any) {
      // чистимо токен лише при 401/403; інші помилки можна спробувати пізніше
      if (e.status === 401 || e.status === 403) {
        tokenStore.clear();
      }
    }
  }

  return Boolean(tokenStore.get());
}
