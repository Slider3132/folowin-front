import navigationConfig from '@/configs/navigation.config';
import { NavigationTree } from '@/types/navigation';
import { filterByRoles } from '@/utils/filterByRoles';
import { getServerRoles } from '@/utils/server-auth';

export async function getNavigation(): Promise<NavigationTree[]> {
  try {
    // Получаем роли из JWT токена (быстро, без API запросов)
    const roles = await getServerRoles();

    // Конвертируем Roles enum в строки для фильтрации
    const roleStrings = roles.map((role) => role.toString());

    // requireAll: false → достатньо будь-якої ролі з authority
    // keepEmptyGroups: false → порожні групи/заголовки прибираємо
    return filterByRoles(navigationConfig, roleStrings, {
      requireAll: false,
      keepEmptyGroups: false,
    });
  } catch (error) {
    console.error('Error getting navigation:', error);
    // В случае ошибки возвращаем полную навигацию
    return filterByRoles(navigationConfig, [], {
      requireAll: false,
      keepEmptyGroups: false,
    });
  }
}
