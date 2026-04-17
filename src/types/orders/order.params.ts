import type { PaginationParams } from '../common/pagination';
import type { SortParams } from '../common/api';
import { OrderStatus, PaymentStatus } from '../common/enums';

/**
 * Параметры для списка заказов
 */
export interface OrderListParams extends PaginationParams, SortParams {
  customerId?: string;
  managerId?: string;
  status?: OrderStatus | string;
  paymentStatus?: PaymentStatus | string;
  expanded?: boolean;
  dateFrom?: string;
  dateTo?: string;
}
