import type { BaseEntity } from '../common';
import type { User, UserLight } from '../users';

/**
 * Адрес клиента
 */
export interface Address {
  id: string;
  label: string | null;
  line1: string;
  line2: string | null;
  city: string;
  region: string | null;
  postalCode: string | null;
  countryCode: string | null;
  isDefault: boolean;
  placeId: string | null;
  lat: number | null;
  lng: number | null;
}

/**
 * Контекст менеджера (информация о клиенте от менеджера)
 */
export interface ManagerContext {
  firstName: string;
  lastName?: string;
  category?: string;
  comment?: string;
  notes?: string;
  extra?: Record<string, unknown>;
  addresses: Address[];
}

/**
 * Клиент
 */
export interface Customer extends BaseEntity {
  phone: string;
  email?: string;
  user?: User;
  managerContext: ManagerContext;
}

/**
 * Клиент с заказами
 */
export interface CustomerWithOrders extends Customer {
  orders: Array<{ id: string; total: number; status: string; createdAt: string }>;
}

/**
 * Легкая версия клиента (для списков и вложений)
 */
export interface CustomerLight {
  id: string;
  name?: string | null;
  email?: string | null;
  phone?: string;
}

// Re-export UserLight for convenience
export type { UserLight };
