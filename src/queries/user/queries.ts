import { userService } from '@/services/user.service';
import { User } from '@/types/user.type';
import { useQuery } from '@tanstack/react-query';
import { userKeys } from './keys';

export const useAuthUser = () => {
  return useQuery<User>({
    queryKey: userKeys.me(),
    queryFn: userService.getMe,
    meta: { auth: true },
    retry: false,
  });
};
