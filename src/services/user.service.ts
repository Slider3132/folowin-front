// src/services/user.service.ts
import { API } from '@/configs/api.routes.config';
import { apiClient } from '@/http';
import type { User } from '@/types/user.type';

export const userService = {
  getMe: () => apiClient.get<User>(API.USER.PROFILE),
};
