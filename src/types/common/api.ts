/**
 * Стандартный ответ API с данными
 */
export interface ApiResponse<T> {
  data: T;
  message?: string;
}

/**
 * Ответ API с ошибкой
 */
export interface ApiErrorResponse {
  statusCode: number;
  message: string | string[];
  error?: string;
}

/**
 * Параметры сортировки
 */
export interface SortParams {
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}
