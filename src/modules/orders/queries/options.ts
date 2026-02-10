import { ordersService } from '../services/orders.service';
import { ordersQueryKeys } from './keys';

export const ordersQueryOptions = {
  list: (params?: { customerId?: string; expanded?: boolean }) => ({
    queryKey: ordersQueryKeys.list(params),
    queryFn: () => ordersService.list(params),
    meta: { auth: true },
  }),
  byId: (id: string, expanded?: boolean) => ({
    queryKey: ordersQueryKeys.byId(id, expanded),
    queryFn: () => ordersService.byId(id),
    meta: { auth: true },
  }),
};
