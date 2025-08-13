import { bffHttp } from '@/http';

export async function apiGetNotificationCount() {
  return bffHttp.get<{
    count: number;
  }>('/notifications/count');
}

export async function apiGetNotificationList() {
  return bffHttp.get<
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
  return bffHttp.get<T>('/search', {
    params,
  });
}
