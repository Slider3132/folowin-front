import { useQuery } from '@tanstack/react-query';
import { customerKeys } from '../queryKeys';
import { customerService } from '../services/customerService';

export const useCustomersList = (params?: Record<string, any>) => {
  return useQuery({
    queryKey: customerKeys.list(params || {}),
    queryFn: () => customerService.list(params),
  });
};
