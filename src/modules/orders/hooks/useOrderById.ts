import { useQuery } from '@tanstack/react-query';
import { ordersQueryOptions } from '../queries/options';

export const useOrderById = (id: string, expanded?: boolean) => {
  return useQuery(ordersQueryOptions.byId(id, expanded));
};
