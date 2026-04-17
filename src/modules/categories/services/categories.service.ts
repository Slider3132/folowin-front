import { apiClient } from '@/http';
import { API } from '@/configs/api.endpoints.config';
import type { Category, CategoryQueryParams, CreateCategoryRequest, UpdateCategoryRequest } from '../types';
import type { PaginatedResponse } from '@/types/common/pagination';

export const categoriesService = {
  // Получить список категорий с пагинацией
  getList: (params: CategoryQueryParams) =>
    apiClient.get<PaginatedResponse<Category>>(API.CATEGORY.BASE, { params }),

  // Получить категорию по ID
  getById: (id: string) =>
    apiClient.get<Category>(API.CATEGORY.BY_ID(id)),

  // Получить дерево категорий с каскадной загрузкой
  getTreeCascade: (params?: CategoryQueryParams) =>
    apiClient.get<PaginatedResponse<Category>>(API.CATEGORY.TREE_CASCADE, { params }),

  // Получить дерево категорій
  getTree: () =>
    apiClient.get<Category[]>(API.CATEGORY.TREE),

  // Создать новую категорию
  create: (data: CreateCategoryRequest) =>
    apiClient.post<Category>(API.CATEGORY.BASE, data),

  // Обновить категорию
  update: (id: string, data: UpdateCategoryRequest) =>
    apiClient.patch<Category>(API.CATEGORY.BY_ID(id), data),

  // Удалить категорию
  delete: (id: string) =>
    apiClient.delete<void>(API.CATEGORY.BY_ID(id)),

  // Получить категорию по slug
  getBySlug: (slug: string) =>
    apiClient.get<Category>(API.CATEGORY.BY_SLUG(slug)),

  // Получить дочерние категории
  getChildren: (id: string) =>
    apiClient.get<Category[]>(API.CATEGORY.CHILDREN(id)),

  // Получить путь от корня до категории
  getCategoryPath: (id: string) =>
    apiClient.get<Category[]>(`${API.CATEGORY.BY_ID(id)}/path`),

  // Получить товары категории
  getProducts: (id: string) =>
    apiClient.get<any[]>(API.CATEGORY.PRODUCTS(id)),
};
