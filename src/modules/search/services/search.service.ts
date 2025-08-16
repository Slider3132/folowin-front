import { bffClient } from '@/http';

export async function getSearchResult<T>(params: { query: string }) {
  return bffClient.get<T>('/search', { params });
}
