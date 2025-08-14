export const userKeys = {
  root: ['user'] as const,
  me: () => [...userKeys.root, 'me'] as const,
  byId: (id: string) => [...userKeys.root, 'byId', id] as const,
};
