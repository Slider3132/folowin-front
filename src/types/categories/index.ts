import { z } from 'zod';
import { Media } from '$types/media';

// Base Category interface
export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  imageUrl?: string;
  icon?: string;
  isActive: boolean;
  order: number;
  parent?: Category | null;
  children?: Category[];
  media?: Media[];
  productsCount?: number;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string;
}

// Query параметры для списка категорий
export interface CategoryQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: 'name' | 'createdAt' | 'updatedAt' | 'order';
  order?: 'ASC' | 'DESC';
  isActive?: boolean;
  parentId?: string | null;
}

// Пагинированный ответ
export interface PageMeta {
  page: number;
  limit: number;
  itemCount: number;
  pageCount: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export interface PaginatedCategoriesResponse {
  data: Category[];
  meta: PageMeta;
}

// Request types
export interface CreateCategoryRequest {
  name: string;
  slug?: string;
  description?: string;
  parentId?: string;
  icon?: string;
  isActive?: boolean;
  order?: number;
}

export interface UpdateCategoryRequest {
  name?: string;
  slug?: string;
  description?: string;
  parentId?: string | null;
  icon?: string;
  isActive?: boolean;
  order?: number;
}

// Zod validation schemas
export const categoryFormSchema = z.object({
  name: z
    .string()
    .min(2, { message: 'Назва має бути не менше 2 символів' })
    .max(128, { message: 'Назва має бути не більше 128 символів' }),
  description: z
    .string()
    .max(500, { message: 'Опис має бути не більше 500 символів' })
    .optional()
    .or(z.literal('')),
  parentId: z.string().uuid().optional().or(z.literal('')),
  icon: z
    .string()
    .max(50, { message: 'Іконка має бути не більше 50 символів' })
    .optional()
    .or(z.literal('')),
  isActive: z.boolean().default(true),
  order: z
    .number()
    .min(0, { message: "Порядок не може бути від'ємним" })
    .default(0),
});

export type CategoryFormSchema = z.infer<typeof categoryFormSchema>;
