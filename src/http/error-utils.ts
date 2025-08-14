// src/http/error-utils.ts
import axios, { type AxiosError } from 'axios';
import type { HttpError } from './types';

/**
 * Множина ідемпотентних HTTP методів, для яких дозволені ретраї
 */
export const IDEMPOTENT_METHODS = new Set(['get', 'head', 'options']);

/**
 * Перевіряє, чи є помилка тимчасовою (можна повторити запит)
 */
export const isTransientError = (error: AxiosError): boolean => {
  const status = error.response?.status;

  return (
    status === 429 || // Too Many Requests
    status === 503 || // Service Unavailable
    error.code === 'ECONNABORTED' || // Timeout
    error.code === 'ERR_NETWORK'
  ); // Network error
};

/**
 * Розраховує затримку для exponential backoff
 */
export const calculateBackoffDelay = (
  attempt: number,
  baseDelay = 200
): number => {
  return baseDelay * Math.pow(2, attempt);
};

/**
 * Витягає корисне текстове повідомлення з різних форматів відповіді бекенда
 */
export const pickServerMessage = (data: any): string | undefined => {
  if (!data) return;
  if (typeof data === 'string') return data; // text/plain або HTML
  if (typeof data.message === 'string') return data.message; // звичайні помилки Nest
  if (Array.isArray(data.message) && data.message.length)
    return String(data.message[0]); // валідація
  if (typeof data.title === 'string') return data.title; // RFC7807
  if (typeof data.error === 'string') return data.error; // інколи бек кладе сюди
  return;
};

export const isHttpError = (e: unknown): e is HttpError =>
  !!e && typeof e === 'object' && (e as any).name === 'HttpError';

/**
 * Приводит AxiosError до єдиного формату для UI/логів
 */
export function normalizeAxiosError(err: unknown): HttpError {
  if (isHttpError(err)) {
    return err;
  }

  if (!axios.isAxiosError(err)) {
    return {
      name: 'HttpError',
      status: 0,
      code: 'UNKNOWN',
      message: 'Unexpected error',
      details: err,
    };
  }

  const status = err.response?.status ?? 0;
  const data = err.response?.data as any;
  const code = (err.code || '').toUpperCase();

  const requestId =
    (err.response?.headers?.['x-request-id'] as string | undefined) ||
    (err.config?.headers as any)?.['X-Request-Id'];

  const message =
    pickServerMessage(data) ||
    err.message ||
    (status === 404
      ? 'Ресурс не знайдено'
      : status === 401
        ? 'Потрібна авторизація'
        : status === 403
          ? 'Недостатньо прав'
          : status
            ? `Помилка ${status}`
            : 'Проблема з мережею');

  return {
    name: 'HttpError',
    status,
    code,
    message,
    details: data,
    requestId,
    isNetwork: !err.response,
    isTimeout: code === 'ECONNABORTED',
  };
}
