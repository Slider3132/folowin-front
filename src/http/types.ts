// src/http/types.ts
import type { InternalAxiosRequestConfig } from 'axios';

export type ExtConfig = InternalAxiosRequestConfig & {
  _retried?: boolean;
  _retryCount?: number;
};

export interface HttpError {
  name: 'HttpError';
  status: number; // 0 = мережа/unknown
  code?: string; // ERR_NETWORK, ECONNABORTED, ...
  message: string; // те, що показуємо користувачу
  details?: unknown; // сирі дані від бекенда
  requestId?: string; // з хедера X-Request-Id (якщо є)
  isNetwork?: boolean; // немає response
  isTimeout?: boolean; // code === ECONNABORTED
}
