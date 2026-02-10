/**
 * DTO для создания продукта
 */
export interface CreateProductRequest {
  name: string;
  sku?: string;
  description?: string;
  categoryId: string;
  isActive?: boolean;
  minOrderQuantity?: number;
  orderStep?: number;
  mediaIds?: string[];
  variants?: CreateProductVariantRequest[];
  /** Вариант по умолчанию (если variants не указан) */
  defaultVariant?: {
    sku?: string;
    price: number;
    stock: number;
    attributes?: Record<string, string>;
  };
}

/**
 * DTO для обновления продукта
 */
export interface UpdateProductRequest {
  name?: string;
  sku?: string;
  description?: string;
  categoryId?: string;
  isActive?: boolean;
  minOrderQuantity?: number;
  orderStep?: number;
  mediaIds?: string[];
}

/**
 * DTO для создания варианта
 */
export interface CreateProductVariantRequest {
  sku?: string;
  name: string;
  price: number;
  purchasePrice?: number;
  stock?: number;
  attributes?: Record<string, string>;
  isActive?: boolean;
  mediaIds?: string[];
}

/**
 * DTO для обновления варианта
 */
export interface UpdateProductVariantRequest {
  sku?: string;
  name?: string;
  price?: number;
  purchasePrice?: number;
  stock?: number;
  attributes?: Record<string, string>;
  isActive?: boolean;
  mediaIds?: string[];
}
