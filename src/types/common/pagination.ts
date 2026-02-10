/**
 * Параметры пагинации для запросов
 */
export interface PaginationParams {
  page?: number;
  limit?: number;
}

/**
 * Мета-информация о пагинации
 */
export interface PaginationMeta {
  page: number;
  limit: number;
  itemCount: number;
  pageCount: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

/**
 * Пагинированный ответ
 */
export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}
