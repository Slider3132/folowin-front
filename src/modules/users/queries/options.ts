import { userQueryKeys } from '@/modules/users/queries/keys';
import { userService } from '@/modules/users/services';

export const userQueryOptions = {
  profile: {
    queryKey: userQueryKeys.profile(),
    queryFn: userService.getMe,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    meta: { auth: true },
    retry: false,
  },
  list: {
    queryKey: userQueryKeys.list(),
    queryFn: userService.getList,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    meta: { auth: true },
    retry: false,
  },
  byId: (id: string | number) => ({
    queryKey: userQueryKeys.byId(id),
    queryFn: () => userService.getById(id),
  }),
};
