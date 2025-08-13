// src/services/http/axiosExternal.ts
import { globalRefresh } from '@/lib/auth/refresh';
import { tokenStore } from '@/lib/token-store';

import sleep from '@/utils/sleep';
import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';

// --- невеличкі утиліти ---
const randId = () => Math.random().toString(36).slice(2, 10);

// Ретраї дозволяємо тільки для безпечних методів
const IDEMPOTENT = new Set(['get', 'head', 'options']);

type ExtConfig = InternalAxiosRequestConfig & {
  _retried?: boolean;
  _retryCount?: number;
};

const external = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API, // Nest API
  withCredentials: false, // ходимо по Bearer
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
});

// 1) REQUEST: підставляємо Bearer + корисні метадані
external.interceptors.request.use((config) => {
  const t = tokenStore.get();
  if (t) {
    config.headers = config.headers ?? {};
    (config.headers as any).Authorization = `Bearer ${t}`;
  }

  // Діагностика/трейсинг: request-id, мова та таймзона (корисно на бекенді)
  (config.headers as any)['X-Request-Id'] =
    (config.headers as any)['X-Request-Id'] ?? randId();
  try {
    (config.headers as any)['Accept-Language'] =
      (config.headers as any)['Accept-Language'] ?? navigator.language;
    //  SSR цього немає — інстанс використовується у браузері
    (config.headers as any)['X-Timezone'] =
      (config.headers as any)['X-Timezone'] ??
      Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    /* no-op для SSR */
  }

  return config;
});

// 2) RESPONSE: 401 → refresh → ретрай; 429/503/мережа → м'який ретрай для GET
external.interceptors.response.use(
  (r) => r,
  async (error: AxiosError) => {
    const original = error.config as ExtConfig | undefined;
    const status = error.response?.status;
    const method = (original?.method || 'get').toLowerCase();

    // Не тригеримо refresh для auth-ендпоінтів
    const url = original?.url || '';
    const isAuthRoute =
      url.includes('/auth/login') ||
      url.includes('/auth/refresh') ||
      url.includes('/auth/logout');

    // --- A) 401: пробуємо раз оновити access і ретраїти ---
    if (status === 401 && original && !original._retried && !isAuthRoute) {
      try {
        const newAccess = await globalRefresh();
        original._retried = true;
        original.headers = original.headers ?? {};
        (original.headers as any).Authorization = `Bearer ${newAccess}`;
        return external.request(original);
      } catch {
        tokenStore.clear(); // сесія мертва
      }
      // впадемо нижче у reject
    }

    // --- B) М'який ретрай для ідемпотентних запитів ---
    const transient =
      status === 429 ||
      status === 503 ||
      error.code === 'ECONNABORTED' ||
      error.code === 'ERR_NETWORK';

    if (original && IDEMPOTENT.has(method) && transient) {
      const max = 2;
      const n = original._retryCount ?? 0;
      if (n < max) {
        original._retryCount = n + 1;
        const backoff = 200 * Math.pow(2, n); // 200ms, 400ms
        await sleep(backoff);
        return external.request(original);
      }
    }

    return Promise.reject(normalizeAxiosError(error));
  }
);

// 3) Уніфікація помилок для UI/логів
export function normalizeAxiosError(error: unknown) {
  if (!axios.isAxiosError(error)) {
    return {
      status: 0,
      code: 'UNKNOWN',
      message: 'Unexpected error',
      raw: error,
    };
  }
  const status = error.response?.status ?? 0;
  const data: any = error.response?.data;
  const message =
    (typeof data === 'string' && data) ||
    data?.message ||
    error.message ||
    'Request failed';
  return {
    status,
    code: (error.code || '').toUpperCase(),
    message,
    details: data,
  };
}

export default external;
