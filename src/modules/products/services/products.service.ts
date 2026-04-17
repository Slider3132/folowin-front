import { apiClient } from '$http';
import { API } from '@/configs/api.endpoints.config';
import type {
    CreateProductRequest,
    CreateProductVariantRequest,
    Product,
    ProductVariant,
    UpdateProductRequest,
    UpdateProductVariantRequest,
} from '@/types/products';

export const productsService = {
  // Products
  async getAll(params?: {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
    availability?: string;
    categoryId?: string;
  }): Promise<{ data: Product[]; total: number }> {
    return apiClient.get<{ data: Product[]; total: number }>(API.PRODUCT.BASE, {
      params,
    });
  },

  async getOne(id: string): Promise<Product> {
    return apiClient.get<Product>(API.PRODUCT.BY_ID(id));
  },

  async create(data: CreateProductRequest): Promise<Product> {
    return apiClient.post<Product>(API.PRODUCT.BASE, data);
  },

  async update(id: string, data: UpdateProductRequest): Promise<Product> {
    return apiClient.patch<Product>(API.PRODUCT.BY_ID(id), data);
  },

  async delete(id: string): Promise<void> {
    await apiClient.delete(API.PRODUCT.BY_ID(id));
  },

  // Variants
  async getVariants(productId: string): Promise<ProductVariant[]> {
    return apiClient.get<ProductVariant[]>(API.PRODUCT.VARIANTS(productId));
  },

  async createVariant(
    productId: string,
    data: CreateProductVariantRequest
  ): Promise<ProductVariant> {
    return apiClient.post<ProductVariant>(
      API.PRODUCT.VARIANTS(productId),
      data
    );
  },

  async updateVariant(
    productId: string,
    variantId: string,
    data: UpdateProductVariantRequest
  ): Promise<ProductVariant> {
    return apiClient.patch<ProductVariant>(
      API.PRODUCT.VARIANT_BY_ID(productId, variantId),
      data
    );
  },

  async deleteVariant(productId: string, variantId: string): Promise<void> {
    await apiClient.delete(API.PRODUCT.VARIANT_BY_ID(productId, variantId));
  },
};
