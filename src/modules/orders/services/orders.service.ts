import { API } from '@/configs/api.endpoints.config';
import { apiClient } from '@/http';
import type {
  CreateOrderRequest,
  OrderListParams,
  Order,
  UpdateOrderRequest,
} from '@/types/orders';

function buildQuery(params?: OrderListParams): string {
  if (!params) return '';
  const q = new URLSearchParams();
  if (params.customerId) q.set('customerId', params.customerId);
  if (params.expanded) q.set('expanded', 'true');
  const s = q.toString();
  return s ? `?${s}` : '';
}

export const ordersService = {
  list: (params?: OrderListParams) =>
    apiClient.get<Order[]>(`${API.ORDER.BASE}${buildQuery(params)}`),

  byId: (id: string) => apiClient.get<Order>(`${API.ORDER.BY_ID(id)}`),

  create: (dto: CreateOrderRequest) =>
    apiClient.post<Order>(API.ORDER.BASE, dto),
  update: (id: string, dto: UpdateOrderRequest) =>
    apiClient.patch<Order>(API.ORDER.BY_ID(id), dto),

  remove: (id: string) => apiClient.delete<void>(API.ORDER.BY_ID(id)),
};
