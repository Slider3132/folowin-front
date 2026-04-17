import type { BaseEntity } from '../common/base';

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
export enum ProductStatus {
  DRAFT = 'DRAFT',
  ACTIVE = 'ACTIVE',
  ARCHIVED = 'ARCHIVED',
  HIDDEN = 'HIDDEN',
}

export enum AvailabilityStatus {
  IN_STOCK = 'IN_STOCK',
  OUT_OF_STOCK = 'OUT_OF_STOCK',
  PRE_ORDER = 'PRE_ORDER',
  ON_DEMAND = 'ON_DEMAND',
}

export interface ProductVariant extends BaseEntity {
  sku: string;
  name: string;
  price: number;
  purchasePrice: number;
  stock: number;
  attributes: Record<string, string>;
  unit?: string;
  isActive: boolean; // Keeping for now if backend still sends it for variants, or remove if backend removed it. Backend removed it from DTOs but Entity might still have it?
  // Checking backend variant entity: Step 679 showed isActive: boolean. 
  // Step 692 (Service) uses isActive.
  // So Variant still has isActive.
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
  status: ProductStatus;
  availability: AvailabilityStatus;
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
