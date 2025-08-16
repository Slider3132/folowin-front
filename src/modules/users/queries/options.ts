// Query options for users
import { userService } from '@/modules/users/services/user.service';
import { userQueryKeys } from './keys';

export const userQueryOptions = {
  profile: () => ({
    queryKey: userQueryKeys.profile(),
    queryFn: userService.getMe,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    meta: { auth: true },
    retry: false,
  }),
  // Можно добавить list, detail и другие опции по мере необходимости
};
