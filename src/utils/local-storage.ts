// src/utils/local-storage.ts

import isBrowser from '@/utils/isBrowser';

export const localStorage = {
  get(key: string) {
    if (!isBrowser) return null;
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, val: string) {
    if (!isBrowser) return;
    try {
      window.localStorage.setItem(key, val);
    } catch {}
  },
  remove(key: string) {
    if (!isBrowser) return;
    try {
      window.localStorage.removeItem(key);
    } catch {}
  },
};
