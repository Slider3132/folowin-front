export interface ProductFormSchema {
  name: string;
  sku?: string;
  description?: string;
  categoryId: string;
  isActive: boolean;
  minOrderQuantity: number;
  orderStep: number;
  // Вариант по умолчанию
  defaultVariant: {
    sku: string;
    price: number;
    stock: number;
    attributes?: Record<string, string>;
  };
}
