import type { Routes } from '@/@types/routes';
import authRoute from './authRoute';

export const protectedRoutes: Routes = {
  '/dashboard': {
    key: 'dashboard',
    authority: [],
    meta: {
      pageBackgroundType: 'plain',
      pageContainerType: 'contained',
    },
  },
};

export const publicRoutes: Routes = {};

export const authRoutes = authRoute;
