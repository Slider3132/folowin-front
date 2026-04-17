/**
 * Роли пользователя
 */
export enum UserRole {
  admin = 'admin',
  guest = 'guest',
  manager = 'manager',
  user = 'user',
}

/**
 * Пользователь
 */
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  roles: UserRole[];
  authority?: string[];
}

/**
 * Легкая версия пользователя (для вложений)
 */
export interface UserLight {
  id: string;
  firstName?: string | null;
  lastName?: string | null;
  email?: string | null;
}
