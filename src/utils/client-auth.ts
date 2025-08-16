// src/utils/client-auth.ts
import { COOKIES_KEY } from '@/constants/app.constant';
import { Roles } from '@/types/user.type';
import Cookies from 'js-cookie';
import {
  getAuthorityFromToken,
  getRolesFromToken,
  isTokenExpired,
} from './jwt-decode';

export function getClientRoles(): Roles[] {
  try {
    const token = Cookies.get(COOKIES_KEY.ACCESS_TOKEN);

    if (!token) {
      return [];
    }

    if (isTokenExpired(token)) {
      return [];
    }

    return getRolesFromToken(token);
  } catch (error) {
    console.error('Error getting client roles:', error);
    return [];
  }
}

export function getClientAuthority(): string[] {
  try {
    const token = Cookies.get(COOKIES_KEY.ACCESS_TOKEN);

    if (!token) {
      return [];
    }

    if (isTokenExpired(token)) {
      return [];
    }

    return getAuthorityFromToken(token);
  } catch (error) {
    console.error('Error getting client authority:', error);
    return [];
  }
}

export function isClientAuthenticated(): boolean {
  try {
    const token = Cookies.get(COOKIES_KEY.ACCESS_TOKEN);

    if (!token) {
      return false;
    }

    return !isTokenExpired(token);
  } catch (error) {
    console.error('Error checking client authentication:', error);
    return false;
  }
}
