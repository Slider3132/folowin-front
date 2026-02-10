import type { BaseEntity } from '../common/base';
import { OrderStatus, PaymentStatus } from '../common/enums';
import type { CustomerLight } from '../customers';
import type { UserLight } from '../users';

/**
 * Легкая версия метода оплаты
 */
export interface PaymentMethodLight {
  id: string;
  name?: string | null;
}

/**
 * Легкая версия метода доставки
 */
export interface ShippingMethodLight {
  id: string;
  name?: string | null;
}

/**
 * Атрибуты позиции заказа
 */
export interface OrderItemAttributes {
  [key: string]: unknown;
}

/**
 * Позиция заказа
 */
export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  productVariantId: string;
  name: string;
  unit: string;
  quantity: number;
  price: number;
  purchasePrice: number;
  total: number;
  discount?: number | null;
  attributes?: OrderItemAttributes | null;
  createdAt?: string;
  updatedAt?: string;
}

/**
 * Заказ
 */
export interface Order extends BaseEntity {
  customerId: string;
  customer?: CustomerLight;

  managerId?: string | null;
  manager?: UserLight | null;

  status: OrderStatus;
  orderItems: OrderItem[];

  // Доставка
  shippingMethodId: string;
  shippingMethod?: ShippingMethodLight;
  deliveryAddress: string;
  shippingPrice?: number | null;
  deliveryStatus?: string | null;
  trackingNumber?: string | null;
  deliveryComment?: string | null;

  // Оплата
  paymentMethodId: string;
  paymentMethod?: PaymentMethodLight;
  paymentComment?: string | null;
  paymentStatus?: PaymentStatus | string | null;
  paidAt?: string | null;

  // Итого
  total: number;
  discount?: number | null;
  notes?: string | null;
}
