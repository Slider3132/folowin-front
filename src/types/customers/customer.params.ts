import type { PaginationParams, SortParams } from '../common';

/**
 * Параметры для списка клиентов
 */
export interface CustomerListParams extends PaginationParams, SortParams {
  search?: string;
  category?: string;
}
