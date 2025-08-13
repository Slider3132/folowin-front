import { NavigationTree } from '@/@types/navigation';
import { auth } from '@/auth';
import navigationConfig from '@/configs/navigation.config';
import { filterByRoles } from '@/utils/filterByRoles';

export async function getNavigation(): Promise<NavigationTree[]> {
  const session = await auth();
  const roles = session?.user?.roles ?? [];
  // requireAll: false → достатньо будь-якої ролі з authority
  // keepEmptyGroups: false → порожні групи/заголовки прибираємо
  return filterByRoles(navigationConfig, roles, {
    requireAll: false,
    keepEmptyGroups: false,
  });
}
