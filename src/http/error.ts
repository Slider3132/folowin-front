import type { AxiosError } from 'axios';

export type HttpError = {
  name: 'HttpError';
  status: number; // 0 = мережа/unknown
  code?: string; // ERR_NETWORK, ECONNABORTED, ...
  message: string; // те, що показуємо користувачу
  details?: unknown; // сирі дані від бекенда
  requestId?: string; // з хедера X-Request-Id (якщо є)
  isNetwork?: boolean; // немає response
  isTimeout?: boolean; // code === ECONNABORTED
};

/** Витягає корисне текстове повідомлення з різних форматів відповіді бекенда */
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

/** Приводить AxiosError до єдиного формату для UI/логів */
export function normalizeAxiosError(err: unknown): HttpError {
  const ax = err as AxiosError;
  const status = ax.response?.status ?? 0;
  const data = ax.response?.data as any;
  const code = (ax.code || '').toUpperCase();

  const requestId =
    (ax.response?.headers?.['x-request-id'] as string | undefined) ||
    (ax.config?.headers as any)?.['X-Request-Id'];

  const message =
    pickServerMessage(data) ||
    ax.message ||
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
    isNetwork: !ax.response,
    isTimeout: code === 'ECONNABORTED',
  };
}

/** Type guard для зручної перевірки */
export const isHttpError = (e: unknown): e is HttpError =>
  !!e && typeof e === 'object' && (e as any).name === 'HttpError';
