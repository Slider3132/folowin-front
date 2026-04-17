import { OrderStatus, PaymentStatus } from '../common/enums';
import type { OrderItemAttributes } from './order';

/**
 * Позиция заказа для создания/обновления
 */
export interface OrderItemInput {
  productId: string;
  productVariantId: string;
  name: string;
  unit: string;
  quantity: number;
  price: number;
  purchasePrice?: number;
  total?: number;
  discount?: number;
  attributes?: OrderItemAttributes;
}

/**
 * DTO для создания заказа
 */
export interface CreateOrderRequest {
  customerId: string;
  status?: OrderStatus | string;

  orderItems: OrderItemInput[];

  // Доставка
  shippingMethodId: string;
  deliveryAddress: string;
  shippingPrice?: number;
  deliveryStatus?: string;
  trackingNumber?: string;
  deliveryComment?: string;

  // Оплата
  paymentMethodId: string;
  paymentComment?: string;
  paymentStatus?: PaymentStatus | string;
  paidAt?: string;

  // Итого
  discount?: number;
  notes?: string;
}

/**
 * DTO для обновления заказа
 */
export interface UpdateOrderRequest extends Partial<Omit<CreateOrderRequest, 'orderItems'>> {
  orderItems?: OrderItemInput[];
}
