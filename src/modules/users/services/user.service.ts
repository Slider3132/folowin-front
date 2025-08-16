import { API } from '@/configs/api.endpoints.config';
import { apiClient } from '@/http';
import type { User } from '@/modules/users/types';

export const userService = {
  getMe: () => apiClient.get<User>(API.USER.PROFILE),
  getList: () => apiClient.get<User[]>(API.USER.LIST),
  getById: (id: string | number) =>
    apiClient.get<User>(`${API.USER.BY_ID}/${id}`),
};
