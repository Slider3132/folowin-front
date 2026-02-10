export const ordersQueryKeys = {
  all: ['orders'] as const,
  list: (params?: { customerId?: string; expanded?: boolean }) =>
    [
      ...ordersQueryKeys.all,
      'list',
      params?.customerId ?? '',
      params?.expanded ?? false,
    ] as const,
  byId: (id: string, expanded?: boolean) =>
    [...ordersQueryKeys.all, 'byId', id, expanded ?? false] as const,
};
