import {
  NAV_ITEM_TYPE_COLLAPSE,
  NAV_ITEM_TYPE_ITEM,
  NAV_ITEM_TYPE_TITLE,
} from '@/constants/navigation.constant';
import { UserRole } from '@/types/users';
import { NavigationTree } from '@/types/navigation';
import { CUSTOMER_PREFIX_PATH } from '../routes.config/route.constant';

const managersNavigationConfig: NavigationTree[] = [
  {
    key: 'managers',
    path: '',
    title: 'Managers',
    translateKey: 'nav.managers',
    icon: 'managers',
    type: NAV_ITEM_TYPE_TITLE,
    authority: [UserRole.manager],
    meta: {
      horizontalMenu: {
        layout: 'columns',
        columns: 4,
      },
    },
    subMenu: [
      {
        key: 'customers',
        path: '',
        title: 'Customers',
        translateKey: 'nav.customers.title',
        icon: 'user',
        type: NAV_ITEM_TYPE_COLLAPSE,
        authority: [UserRole.manager],
        meta: {
          description: {
            translateKey: 'nav.customers.desc',
            label: 'customers',
          },
        },
        subMenu: [
          {
            key: 'customers.new',
            path: `${CUSTOMER_PREFIX_PATH}/new`,
            title: 'New Customer',
            translateKey: 'nav.customers.new',
            icon: 'plus',
            type: NAV_ITEM_TYPE_ITEM,
            authority: [UserRole.manager],
            meta: {
              description: {
                translateKey: 'nav.customers.new',
                label: 'New Customer',
              },
            },
            subMenu: [],
          },
        ],
      },
      {
        key: 'products',
        path: '/products',
        title: 'Products',
        translateKey: 'nav.products.title',
        icon: 'package',
        type: NAV_ITEM_TYPE_COLLAPSE,
        authority: [UserRole.manager],
        meta: {
          description: {
            translateKey: 'nav.products.desc',
            label: 'products',
          },
        },
        subMenu: [
          {
            key: 'products.list',
            path: '/products',
            title: 'All Products',
            translateKey: 'nav.products.list',
            icon: 'list',
            type: NAV_ITEM_TYPE_ITEM,
            authority: [UserRole.manager],
            subMenu: [],
          },
          {
            key: 'products.new',
            path: '/products/new',
            title: 'New Product',
            translateKey: 'nav.products.new',
            icon: 'plus',
            type: NAV_ITEM_TYPE_ITEM,
            authority: [UserRole.manager],
            subMenu: [],
          },
        ],
      },
      {
        key: 'categories',
        path: '/categories',
        title: 'Categories',
        translateKey: 'nav.categories.title',
        icon: 'list',
        type: NAV_ITEM_TYPE_ITEM,
        authority: [UserRole.manager],
        meta: {
          description: {
            translateKey: 'nav.categories.desc',
            label: 'categories',
          },
        },
        subMenu: [],
      },
    ],
  },
];

export default managersNavigationConfig;
