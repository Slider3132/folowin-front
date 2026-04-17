import type { Address, ManagerContext } from './customer';

/**
 * DTO для создания клиента
 */
export interface CreateCustomerRequest {
  phone: string;
  email?: string;
  managerContext: Partial<ManagerContext>;
}

/**
 * DTO для обновления клиента
 */
export interface UpdateCustomerRequest {
  phone?: string;
  email?: string;
  managerContext?: Partial<ManagerContext>;
}

/**
 * DTO для создания/обновления адреса
 */
export interface AddressRequest {
  label?: string;
  line1: string;
  line2?: string;
  city: string;
  region?: string;
  postalCode?: string;
  countryCode?: string;
  isDefault?: boolean;
  placeId?: string;
  lat?: number;
  lng?: number;
}
