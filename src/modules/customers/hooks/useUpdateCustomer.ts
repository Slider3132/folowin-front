import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { CustomerFormSchema } from '../CreateEdit/types';
import { customerKeys } from '../queryKeys';
import { customerService } from '../services/customerService';

export const useUpdateCustomer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: CustomerFormSchema }) =>
      customerService.update(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: customerKeys.lists() });
      queryClient.invalidateQueries({ queryKey: customerKeys.detail(id) });
    },
  });
};
