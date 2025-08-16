import type { Routes } from '@/types/routes';
import authRoutes from './auth.routes';
export { authRoutes };

export const publicRoutes: Routes = {};

export const protectedRoutes: Routes = {
  dashboard: {
    url: '/dashboard',
    key: 'dashboard',
    authority: [],
    meta: {
      pageBackgroundType: 'plain',
      pageContainerType: 'contained',
    },
  },
};
