import { useMutation, useQueryClient } from '@tanstack/react-query';
import { customerKeys } from '../queryKeys';
import { customerService } from '../services/customerService';

export const useDeleteCustomer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: customerService.remove,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: customerKeys.lists() });
    },
  });
};
