import { User } from '@/@types/user.type';
import { userService } from '@/services/user.service';
import { useAuth } from '@/utils/hooks/useAuth';
import { useQuery } from '@tanstack/react-query';
import { userKeys } from './keys';

export const useAuthUser = () => {
  const { isAuth } = useAuth();

  console.log(isAuth);

  return useQuery<User>({
    queryKey: userKeys.me(),
    queryFn: userService.getMe,
    meta: { auth: true },
    enabled: isAuth,
    retry: false,

    // глобальні дефолти стоять у QueryClient; тут лишаємо мінімум
  });
};
