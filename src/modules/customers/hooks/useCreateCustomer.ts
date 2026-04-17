import { useMutation, useQueryClient } from '@tanstack/react-query';
import { customerKeys } from '../queryKeys';
import { customerService } from '../services/customerService';

export const useCreateCustomer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: customerService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: customerKeys.lists() });
    },
  });
};
