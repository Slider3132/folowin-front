import type { PaginationParams, SortParams } from '../common';

/**
 * Параметры для списка продуктов
 */
export interface ProductListParams extends PaginationParams, SortParams {
  search?: string;
  categoryId?: string;
  isActive?: boolean;
}
