// src/http/clients/server-external.ts
import { COOKIES_KEY } from '@/constants/app.constant';
import { normalizeAxiosError } from '@/http/error-utils';
import type { ExtConfig } from '@/http/types';
import axios, { type AxiosError } from 'axios';
import { cookies } from 'next/headers';

import { API } from '@/configs/api.routes.config';
import { HttpClient } from '../HttpClient';

const serverExternal = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: false,
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
});

// Server-side token utilities
async function getServerToken(
  tokenType: keyof Pick<typeof COOKIES_KEY, 'ACCESS_TOKEN' | 'REFRESH_TOKEN'>
): Promise<string | undefined> {
  try {
    const cookieStore = await cookies();
    return cookieStore.get(COOKIES_KEY[tokenType])?.value;
  } catch {
    return undefined;
  }
}

serverExternal.interceptors.request.use(async (config) => {
  const token = await getServerToken('ACCESS_TOKEN');
  console.log('serverExternal.interceptors.request');

  console.log({ token });

  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

serverExternal.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    console.log({ error });

    const original = error.config as ExtConfig | undefined;
    const status = error.response?.status;
    const url = original?.url || '';

    // 401: пытаемся обновить токены и повторить запрос
    if (
      status === 401 &&
      original &&
      !original._retried &&
      !url.includes(API.AUTH.BASE) // не для auth endpoints
    ) {
      try {
        original._retried = true;
        const refreshToken = await getServerToken('REFRESH_TOKEN');
        if (!refreshToken) {
          throw new Error('No refresh token');
        }

        const refreshResponse = await serverExternal.post(
          API.AUTH.REFRESH,
          undefined,
          {
            headers: {
              Authorization: `Bearer ${refreshToken}`,
              'Content-Type': 'application/json',
            },
          }
        );

        const { accessToken: newAccessToken } = refreshResponse.data;

        if (original.headers) {
          original.headers.Authorization = `Bearer ${newAccessToken}`;
        }

        return serverExternal(original);
      } catch {
        return Promise.reject(normalizeAxiosError(error));
      }
    }

    return Promise.reject(normalizeAxiosError(error));
  }
);

export const serverClient = new HttpClient(serverExternal);

export default serverExternal;
