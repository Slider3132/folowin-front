export const userKeys = {
  root: ['user'] as const,
  me: () => [...userKeys.root, 'me'] as const,
  // на майбутнє:
  byId: (id: string) => [...userKeys.root, 'byId', id] as const,
};
