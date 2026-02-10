import type { Routes } from '@/types/routes';
import authRoutes from './auth.routes';
export { authRoutes };

export const publicRoutes: Routes = {};

export const protectedRoutes: Routes = {
  '/dashboard': {
    url: '/dashboard',
    key: 'dashboard',
    authority: [],
    meta: {
      pageBackgroundType: 'default',
      pageContainerType: 'contained',
    },
  },
  '/orders': {
    url: '/orders',
    key: 'orders',
    authority: [],
    meta: {
      pageBackgroundType: 'default',
      pageContainerType: 'contained',
    },
  },
  '/customers/new': {
    url: '/customers/new',
    key: 'customers.new',
    authority: [],
    meta: {
      pageBackgroundType: 'default',
      header: {
        translationKey: 'customers',
        title: 'createEdit.create.title',
        description:
          'Manage customer details, track purchases, and update preferences easily.',
        contained: true,
      },
      footer: false,
    },
  },
  '/products/new': {
    url: '/products/new',
    key: 'products.new',
    authority: [],
    meta: {
      pageBackgroundType: 'default',
      header: {
        translationKey: 'products',
        title: 'createEdit.create.title',
        description:
          'Manage product details, track inventory, and update pricing easily.',
        contained: true,
      },
      footer: false,
    },
  },
  '/products': {
    url: '/products',
    key: 'products.list',
    authority: [],
    meta: {
      pageBackgroundType: 'default',
      pageContainerType: 'contained',
    },
  },
  '/products/[id]': {
    url: '/products/[id]',
    key: 'products.edit',
    authority: [],
    dynamicRoute: true,
    meta: {
      pageBackgroundType: 'default',
      header: {
        translationKey: 'products',
        title: 'createEdit.edit.title',
        description:
          'Manage product details, track inventory, and update pricing easily.',
        contained: true,
      },
      footer: false,
    },
  },
  '/categories': {
    url: '/categories',
    key: 'categories.list',
    authority: [],
    meta: {
      pageBackgroundType: 'default',
    },
  },
  '/categories/new': {
    url: '/categories/new',
    key: 'categories.new',
    authority: [],
    meta: {
      pageBackgroundType: 'default',
      header: {
        translationKey: 'categories',
        title: 'createEdit.create.title',
        description:
          'Manage category structure and organize your product catalog.',
        contained: true,
      },
      footer: false,
    },
  },
  '/categories/[id]': {
    url: '/categories/[id]',
    key: 'categories.edit',
    authority: [],
    dynamicRoute: true,
    meta: {
      pageBackgroundType: 'default',
      header: {
        translationKey: 'categories',
        title: 'createEdit.edit.title',
        description:
          'Manage category structure and organize your product catalog.',
        contained: true,
      },
      footer: false,
    },
  },
};
