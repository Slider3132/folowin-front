export const categoryKeys = {
  all: ['categories'] as const,
  lists: () => [...categoryKeys.all, 'list'] as const,
  tree: () => [...categoryKeys.all, 'tree'] as const,
  detail: (id: string) => [...categoryKeys.all, 'detail', id] as const,
  children: (id: string) => [...categoryKeys.all, 'children', id] as const,
  products: (id: string) => [...categoryKeys.all, 'products', id] as const,
};
