import { bffClient } from '@/http';

export async function apiGetNotificationCount() {
  return bffClient.get<{
    count: number;
  }>('/notifications/count');
}

export async function apiGetNotificationList() {
  return bffClient.get<
    {
      id: string;
      target: string;
      description: string;
      date: string;
      image: string;
      type: number;
      location: string;
      locationLabel: string;
      status: string;
      readed: boolean;
    }[]
  >('/notifications');
}

export async function apiGetSearchResult<T>(params: { query: string }) {
  return bffClient.get<T>('/search', {
    params,
  });
}
