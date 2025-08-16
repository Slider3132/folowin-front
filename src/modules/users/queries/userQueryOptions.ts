import { userQueryKeys } from '@/modules/users/queries/userQueryKeys';
import { userService } from '@/modules/users/services';

export const userQueryOptions = {
  profile: {
    queryKey: userQueryKeys.profile(),
    queryFn: userService.getMe,
  },
  list: {
    queryKey: userQueryKeys.list(),
    queryFn: userService.getList,
  },
  byId: (id: string | number) => ({
    queryKey: userQueryKeys.byId(id),
    queryFn: () => userService.getById(id),
  }),
};
