import { useQuery } from '@tanstack/react-query';
import { ordersQueryOptions } from '../queries/options';

export const useOrders = (params?: {
  customerId?: string;
  expanded?: boolean;
}) => {
  return useQuery(ordersQueryOptions.list(params));
};
