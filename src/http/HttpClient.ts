// src/http/HttpClient.ts
import { normalizeAxiosError } from '@/http/error-utils';
import type { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';

/**
 * Тонка обгортка над AxiosInstance:
 *  - завжди повертає `response.data`
 *  - у разі помилки кидає нормалізований HttpError (див. '@/http/error')
 */
export class HttpClient {
  constructor(private readonly client: AxiosInstance) {}

  async request<R = unknown, B = any>(
    config: AxiosRequestConfig<B>
  ): Promise<R> {
    try {
      const res: AxiosResponse<R> = await this.client.request<
        R,
        AxiosResponse<R>,
        B
      >(config);
      return res.data;
    } catch (e) {
      console.log('Error occurred during HTTP request:', e);

      throw normalizeAxiosError(e);
    }
  }

  get<R = unknown>(url: string, config: AxiosRequestConfig = {}) {
    return this.request<R>({ ...config, url, method: 'get' });
  }

  post<R = unknown, B = any>(
    url: string,
    data?: B,
    config: AxiosRequestConfig<B> = {}
  ) {
    return this.request<R, B>({ ...config, url, method: 'post', data });
  }

  put<R = unknown, B = any>(
    url: string,
    data?: B,
    config: AxiosRequestConfig<B> = {}
  ) {
    return this.request<R, B>({ ...config, url, method: 'put', data });
  }

  patch<R = unknown, B = any>(
    url: string,
    data?: B,
    config: AxiosRequestConfig<B> = {}
  ) {
    return this.request<R, B>({ ...config, url, method: 'patch', data });
  }

  delete<R = unknown>(url: string, config: AxiosRequestConfig = {}) {
    return this.request<R>({ ...config, url, method: 'delete' });
  }
}
