// src/services/user.service.ts
import type { User } from '@/@types/user.type';
import { API } from '@/configs/api.routes.config';
import { http } from '@/http';

export const userService = {
  getMe: () => http.get<User>(API.USER.PROFILE),
};
