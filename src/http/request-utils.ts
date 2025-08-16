// src/http/request-utils.ts

import { API } from '@/configs/api.endpoints.config';

/**
 * Генерує унікальний ID для запиту
 */
export const generateRequestId = (): string =>
  Math.random().toString(36).slice(2, 10);

/**
 * Додає метадані до заголовків запиту
 */
export const addMetaHeaders = (headers: Record<string, any>): void => {
  // Request ID для трейсингу
  headers['X-Request-Id'] = headers['X-Request-Id'] ?? generateRequestId();

  try {
    // Мова та таймзона (корисно на бекенді)
    headers['Accept-Language'] =
      headers['Accept-Language'] ?? navigator.language;
    headers['X-Timezone'] =
      headers['X-Timezone'] ?? Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    // no-op для SSR
  }
};

/**
 * Перевіряє, чи є маршрут auth-ендпоінтом
 */
export const isAuthEndpoint = (url: string): boolean => {
  return (
    url.includes(API.AUTH.LOGIN) ||
    url.includes(API.AUTH.REFRESH) ||
    url.includes(API.AUTH.LOGOUT) ||
    url.includes(API.AUTH.LOGIN_GOOGLE) ||
    url.includes(API.AUTH.SIGN_UP)
  );
};
