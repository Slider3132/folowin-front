import { API } from '@/configs/api.endpoints.config';
import { apiClient } from '@/http';
import { CustomerFormSchema } from '../CreateEdit/types';
import type { Customer } from '@/types/customers';

function buildQuery(params?: Record<string, any>): string {
  if (!params) return '';
  const q = new URLSearchParams(params);
  const s = q.toString();
  return s ? `?${s}` : '';
}

export const customerService = {
  list: (params?: Record<string, any>) =>
    apiClient.get<Customer[]>(`${API.CUSTOMER.BASE}${buildQuery(params)}`),

  byId: (id: string) => apiClient.get<Customer>(`${API.CUSTOMER.BY_ID(id)}`),

  create: (dto: CustomerFormSchema) =>
    apiClient.post<CustomerFormSchema>(API.CUSTOMER.BASE, dto),

  update: (id: string, dto: CustomerFormSchema) =>
    apiClient.put<CustomerFormSchema>(`${API.CUSTOMER.BY_ID(id)}`, dto),

  remove: (id: string) => apiClient.delete<void>(`${API.CUSTOMER.BY_ID(id)}`),
};
