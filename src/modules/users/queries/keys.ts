// Query keys factory for users
export const userQueryKeys = {
  all: () => ['users'] as const,
  profile: () => ['users', 'profile'] as const,
  list: (filters?: unknown) => ['users', 'list', filters] as const,
  detail: (id: string) => ['users', 'detail', id] as const,
};
