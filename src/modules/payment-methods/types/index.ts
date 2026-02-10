import { ShippingMethod } from '@/modules/types';

export interface PaymentMethod {
  id: string;
  name: string;
  type?: string;
  isActive: boolean;
  isGlobal: boolean;
  managerId?: string;
  description?: string;
  externalId?: string;
  settings?: Record<string, any>;
  order?: number;
  shippingMethods?: ShippingMethod[];
}
