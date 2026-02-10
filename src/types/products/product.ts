import type { BaseEntity } from '../common';

/**
 * Категория продукта (вложенная в Product)
 */
export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
}

/**
 * Медиа файл продукта
 */
export interface ProductMedia {
  id: string;
  url: string;
  mimeType: string;
  size: number;
  createdAt: string;
}

/**
 * Вариант продукта
 */
export interface ProductVariant extends BaseEntity {
  sku: string;
  name: string;
  price: number;
  purchasePrice: number;
  stock: number;
  attributes: Record<string, string>;
  isActive: boolean;
  media?: ProductMedia[];
}

/**
 * Продукт (базовый, для списков)
 */
export interface Product extends BaseEntity {
  name: string;
  sku?: string;
  description?: string;
  category: ProductCategory;
  isActive: boolean;
  minOrderQuantity: number;
  orderStep: number;
  variants: ProductVariant[];
  media: ProductMedia[];
}

/**
 * Продукт с детальной информацией
 */
export interface ProductDetails extends Product {
  // Дополнительные поля для детальной страницы
}
