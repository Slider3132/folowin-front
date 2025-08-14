import navigationConfig from '@/configs/navigation.config';
import { useAuthUser } from '@/queries/user/queries';
import { NavigationTree } from '@/types/navigation';
import { filterByRoles } from '@/utils/filterByRoles';

export async function getNavigation(): Promise<NavigationTree[]> {
  const { data: user } = await useAuthUser();
  const roles = user?.roles ?? [];
  // requireAll: false → достатньо будь-якої ролі з authority
  // keepEmptyGroups: false → порожні групи/заголовки прибираємо
  return filterByRoles(navigationConfig, roles, {
    requireAll: false,
    keepEmptyGroups: false,
  });
}
