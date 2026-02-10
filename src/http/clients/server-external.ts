// src/http/clients/server-external.ts

import { API } from '@/configs/api.endpoints.config';
import { getServerToken } from '@/modules/auth/server/actions/auth.actions';

export class ServerClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  async request<T>(
    method: 'GET' | 'POST' | 'PUT' | 'DELETE',
    url: string,
    options: RequestInit = {}
  ): Promise<T> {
    const token = (await getServerToken('ACCESS_TOKEN')) || '';
    const response = await this.makeRequest<T>(method, url, token, options);

    if (!response.ok) {
      if (response.status === 401) {
        await this.refreshToken();
        return this.request<T>(method, url, options);
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
  }

  private async makeRequest<T>(
    method: 'GET' | 'POST' | 'PUT' | 'DELETE',
    url: string,
    token: string,
    options: RequestInit
  ): Promise<Response> {
    return fetch(`${this.baseUrl}${url}`, {
      ...options,
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });
  }

  private async refreshToken(): Promise<void> {
    const response = await fetch(`${process.env.NEXT_URL}${API.AUTH.REFRESH}`);

    if (!response.ok) {
      throw response.status;
    }

    const { success } = await response.json();

    return success;
  }

  async get<T>(url: string, options: RequestInit = {}): Promise<T> {
    return this.request<T>('GET', url, options);
  }

  async post<T>(url: string, body: any, options: RequestInit = {}): Promise<T> {
    return this.request<T>('POST', url, {
      ...options,
      body: JSON.stringify(body),
    });
  }

  async put<T>(url: string, body: any, options: RequestInit = {}): Promise<T> {
    return this.request<T>('PUT', url, {
      ...options,
      body: JSON.stringify(body),
    });
  }

  async delete<T>(url: string, options: RequestInit = {}): Promise<T> {
    return this.request<T>('DELETE', url, options);
  }
}

export const serverClient = new ServerClient(
  `${process.env.NEXT_PUBLIC_API_URL}`
);
