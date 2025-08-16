// src/http/clients/external.ts
import { getAccessToken } from '$utils/cookie-tokens';
import sleep from '$utils/sleep';
import {
  calculateBackoffDelay,
  IDEMPOTENT_METHODS,
  isTransientError,
  normalizeAxiosError,
} from '@/http/error-utils';
import { addMetaHeaders, isAuthEndpoint } from '@/http/request-utils';
import type { ExtConfig } from '@/http/types';
import axios, { type AxiosError } from 'axios';

import { API } from '@/configs/api.endpoints.config';
import internal from './internal';

const external = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: false,
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
});

external.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }

  addMetaHeaders(config.headers);

  return config;
});

external.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as ExtConfig | undefined;
    const status = error.response?.status;
    const method = (original?.method || 'get').toLowerCase();
    const url = original?.url || '';

    // --- A) 401: пробуємо оновити токени через internal API і повторити запит ---
    if (
      status === 401 &&
      original &&
      !original._retried &&
      !isAuthEndpoint(url)
    ) {
      try {
        await internal.get(API.AUTH.REFRESH);

        original._retried = true;
        return external.request(original);
      } catch (refreshError) {
        // Якщо не вдалося оновити токени, повертаємо оригінальну помилку
        // return Promise.reject(normalizeAxiosError(refreshError));
      }
    }

    if (original && IDEMPOTENT_METHODS.has(method) && isTransientError(error)) {
      const maxRetries = 2;
      const currentRetry = original._retryCount ?? 0;

      if (currentRetry < maxRetries) {
        original._retryCount = currentRetry + 1;
        const delay = calculateBackoffDelay(currentRetry);
        await sleep(delay);
        return external.request(original);
      }
    }

    return Promise.reject(normalizeAxiosError(error));
  }
);

export default external;
