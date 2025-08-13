import type { NavigationTree } from '@/@types/navigation';

type FilterOptions = {
  requireAll?: boolean; // true: потрібні всі ролі з authority; за замовчуванням false (достатньо будь-якої)
  keepEmptyGroups?: boolean; // true: не зрізати порожні collapse/title; за замовчуванням false
};

const hasAny = (need: string[], user: string[]) =>
  need.some((r) => user.includes(r));
const hasAll = (need: string[], user: string[]) =>
  need.every((r) => user.includes(r));

function isAllowed(
  item: NavigationTree,
  userRoles: string[],
  opts: FilterOptions
): boolean {
  const auth = item.authority || [];
  if (auth.length === 0) return true; // публічний
  return opts.requireAll ? hasAll(auth, userRoles) : hasAny(auth, userRoles);
}

export function filterByRoles(
  tree: NavigationTree[],
  userRoles: string[] = [],
  opts: FilterOptions = {}
): NavigationTree[] {
  const { keepEmptyGroups = false } = opts;

  const walk = (node: NavigationTree): NavigationTree | null => {
    // Спочатку фільтруємо дітей (якщо є)
    const children = node.subMenu?.map(walk).filter(Boolean) as
      | NavigationTree[]
      | undefined;

    if (node.type === 'item') {
      // Клікабельний пункт
      return isAllowed(node, userRoles, opts)
        ? { ...node, subMenu: children ?? [] }
        : null;
    }

    // Це група або заголовок
    const hasVisibleChildren = !!children && children.length > 0;

    if (!hasVisibleChildren && !keepEmptyGroups) {
      return null; // зрізаємо порожні групи/title
    }

    return { ...node, subMenu: children ?? [] };
  };

  return tree.map(walk).filter(Boolean) as NavigationTree[];
}
