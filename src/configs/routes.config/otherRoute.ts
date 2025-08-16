import { Routes } from '@/types/routes';

const otherRoute: Routes = {
  resetPassword: {
    url: '/reset-password',
    key: 'resetPassword',
    authority: [],
    meta: {
      pageBackgroundType: 'plain',
      pageContainerType: 'contained',
    },
  },
};

export default otherRoute;
