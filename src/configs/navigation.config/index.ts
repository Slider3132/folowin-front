import { NAV_ITEM_TYPE_ITEM } from '@/constants/navigation.constant';

import type { NavigationTree } from '@/types/navigation';
import managersNavigationConfig from './managers.navigation.config';

const navigationConfig: NavigationTree[] = [
  {
    key: 'dashboard',
    path: '/dashboard',
    title: 'Dashboard',
    translateKey: 'nav.dashboard',
    icon: 'home',
    type: NAV_ITEM_TYPE_ITEM,
    authority: [],
    subMenu: [],
  },
  {
    key: 'orders',
    path: '/orders',
    title: 'Orders',
    translateKey: 'nav.orders',
    icon: 'groupMenu',
    type: NAV_ITEM_TYPE_ITEM,
    authority: [],
    subMenu: [],
  },
  ...managersNavigationConfig,
];

export default navigationConfig;
