// Factory for user-related React Query keys
export const userQueryKeys = {
  all: ['users'] as const,
  profile: () => [...userQueryKeys.all, 'profile'] as const,
  list: () => [...userQueryKeys.all, 'list'] as const,
  byId: (id: string | number) => [...userQueryKeys.all, 'byId', id] as const,
};
