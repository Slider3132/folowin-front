/**
 * Статусы заказа
 */
export enum OrderStatus {
  DRAFT = 'draft',
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  PROCESSING = 'processing',
  SHIPPED = 'shipped',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled',
  REFUNDED = 'refunded',
}

/**
 * Статусы оплаты
 */
export enum PaymentStatus {
  PENDING = 'pending',
  PAID = 'paid',
  PARTIALLY_PAID = 'partially_paid',
  REFUNDED = 'refunded',
  FAILED = 'failed',
}

/**
 * Лейблы статусов заказа (для UI)
 */
export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  [OrderStatus.DRAFT]: 'Черновик',
  [OrderStatus.PENDING]: 'Ожидает',
  [OrderStatus.CONFIRMED]: 'Подтверждён',
  [OrderStatus.PROCESSING]: 'В обработке',
  [OrderStatus.SHIPPED]: 'Отправлен',
  [OrderStatus.DELIVERED]: 'Доставлен',
  [OrderStatus.CANCELLED]: 'Отменён',
  [OrderStatus.REFUNDED]: 'Возврат',
};

/**
 * Лейблы статусов оплаты (для UI)
 */
export const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  [PaymentStatus.PENDING]: 'Ожидает оплаты',
  [PaymentStatus.PAID]: 'Оплачен',
  [PaymentStatus.PARTIALLY_PAID]: 'Частично оплачен',
  [PaymentStatus.REFUNDED]: 'Возвращён',
  [PaymentStatus.FAILED]: 'Ошибка оплаты',
};
