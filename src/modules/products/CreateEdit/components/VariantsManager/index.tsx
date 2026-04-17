'use client';

import { useState } from 'react';
import { TbPlus, TbEdit, TbTrash, TbCheck, TbX } from 'react-icons/tb';
import {
  Button,
  Card,
  Input,
  Badge,
  Dialog,
  FFormItem,
  Notification,
  toast,
} from '$components/ui';
import {
  useProductVariants,
  useCreateVariant,
  useUpdateVariant,
  useDeleteVariant,
} from '@/modules/products/hooks/useProducts';
import type {
  ProductVariant,
  CreateProductVariantRequest,
} from '@/types/products';

interface VariantsManagerProps {
  productId: string;
}

interface VariantFormData {
  name: string;
  sku: string;
  price: number;
  purchasePrice: number;
  stock: number;
  isActive: boolean;
}

const defaultVariantForm: VariantFormData = {
  name: '',
  sku: '',
  price: 0,
  purchasePrice: 0,
  stock: 0,
  isActive: true,
};

const VariantsManager = ({ productId }: VariantsManagerProps) => {
  const { data: variants, isLoading } = useProductVariants(productId);
  const { mutate: createVariant, isPending: isCreating } = useCreateVariant();
  const { mutate: updateVariant, isPending: isUpdating } = useUpdateVariant();
  const { mutate: deleteVariant } = useDeleteVariant();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingVariant, setEditingVariant] = useState<ProductVariant | null>(
    null
  );
  const [formData, setFormData] = useState<VariantFormData>(defaultVariantForm);

  const handleOpenCreate = () => {
    setEditingVariant(null);
    setFormData(defaultVariantForm);
    setIsDialogOpen(true);
  };

  const handleOpenEdit = (variant: ProductVariant) => {
    setEditingVariant(variant);
    setFormData({
      name: variant.name,
      sku: variant.sku,
      price: variant.price,
      purchasePrice: variant.purchasePrice || 0,
      stock: variant.stock,
      isActive: variant.isActive,
    });
    setIsDialogOpen(true);
  };

  const handleClose = () => {
    setIsDialogOpen(false);
    setEditingVariant(null);
    setFormData(defaultVariantForm);
  };

  const handleSubmit = () => {
    if (editingVariant) {
      updateVariant(
        {
          productId,
          variantId: editingVariant.id,
          data: {
            name: formData.name,
            sku: formData.sku,
            price: formData.price,
            purchasePrice: formData.purchasePrice,
            stock: formData.stock,
            isActive: formData.isActive,
          },
        },
        {
          onSuccess: () => {
            toast.push(
              <Notification type="success">Вариант обновлён</Notification>,
              { placement: 'top-center' }
            );
            handleClose();
          },
          onError: () => {
            toast.push(
              <Notification type="danger">Ошибка при обновлении</Notification>,
              { placement: 'top-center' }
            );
          },
        }
      );
    } else {
      const createData: CreateProductVariantRequest = {
        name: formData.name,
        sku: formData.sku || undefined,
        price: formData.price,
        purchasePrice: formData.purchasePrice,
        stock: formData.stock,
        isActive: formData.isActive,
      };

      createVariant(
        { productId, data: createData },
        {
          onSuccess: () => {
            toast.push(
              <Notification type="success">Вариант создан</Notification>,
              { placement: 'top-center' }
            );
            handleClose();
          },
          onError: () => {
            toast.push(
              <Notification type="danger">Ошибка при создании</Notification>,
              { placement: 'top-center' }
            );
          },
        }
      );
    }
  };

  const handleDelete = (variantId: string) => {
    if (confirm('Вы уверены, что хотите удалить этот вариант?')) {
      deleteVariant(
        { productId, variantId },
        {
          onSuccess: () => {
            toast.push(
              <Notification type="success">Вариант удалён</Notification>,
              { placement: 'top-center' }
            );
          },
          onError: () => {
            toast.push(
              <Notification type="danger">Ошибка при удалении</Notification>,
              { placement: 'top-center' }
            );
          },
        }
      );
    }
  };

  if (isLoading) {
    return (
      <Card>
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/4"></div>
          <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded"></div>
          <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded"></div>
        </div>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h5>Варианты товара</h5>
          <Button size="sm" icon={<TbPlus />} onClick={handleOpenCreate}>
            Добавить вариант
          </Button>
        </div>

        {variants && variants.length > 0 ? (
          <div className="space-y-3">
            {variants.map((variant) => (
              <div
                key={variant.id}
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{variant.name}</span>
                    <Badge
                      className={
                        variant.isActive
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }
                    >
                      {variant.isActive ? 'Активен' : 'Неактивен'}
                    </Badge>
                  </div>
                  <div className="text-sm text-gray-500 mt-1">
                    SKU: {variant.sku} | Ціна:{' '}
                    {variant.price.toLocaleString('uk-UA')} ₴ | Залишок:{' '}
                    {variant.stock}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="plain"
                    icon={<TbEdit />}
                    onClick={() => handleOpenEdit(variant)}
                  />
                  <Button
                    size="sm"
                    variant="plain"
                    className="text-red-600 hover:text-red-700"
                    icon={<TbTrash />}
                    onClick={() => handleDelete(variant.id)}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            Нет вариантов товара
          </div>
        )}
      </Card>

      <Dialog
        isOpen={isDialogOpen}
        onClose={handleClose}
        onRequestClose={handleClose}
      >
        <h5 className="mb-4">
          {editingVariant ? 'Редактирование варианта' : 'Новый вариант'}
        </h5>

        <div className="space-y-4">
          <FFormItem label="Название варианта">
            <Input
              type="text"
              placeholder="Например: Красный, XL"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </FFormItem>

          <FFormItem label="SKU">
            <Input
              type="text"
              placeholder="Артикул варианта"
              value={formData.sku}
              onChange={(e) =>
                setFormData({ ...formData, sku: e.target.value })
              }
            />
          </FFormItem>

          <div className="grid grid-cols-2 gap-4">
            <FFormItem label="Цена продажи">
              <Input
                type="number"
                min={0}
                step="0.01"
                placeholder="0.00"
                value={formData.price}
                onChange={(e) =>
                  setFormData({ ...formData, price: Number(e.target.value) })
                }
              />
            </FFormItem>

            <FFormItem label="Закупочная цена">
              <Input
                type="number"
                min={0}
                step="0.01"
                placeholder="0.00"
                value={formData.purchasePrice}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    purchasePrice: Number(e.target.value),
                  })
                }
              />
            </FFormItem>
          </div>

          <FFormItem label="Остаток на складе">
            <Input
              type="number"
              min={0}
              placeholder="0"
              value={formData.stock}
              onChange={(e) =>
                setFormData({ ...formData, stock: Number(e.target.value) })
              }
            />
          </FFormItem>

          <FFormItem label="Статус">
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant={formData.isActive ? 'solid' : 'plain'}
                icon={<TbCheck />}
                onClick={() => setFormData({ ...formData, isActive: true })}
              >
                Активен
              </Button>
              <Button
                size="sm"
                variant={!formData.isActive ? 'solid' : 'plain'}
                icon={<TbX />}
                onClick={() => setFormData({ ...formData, isActive: false })}
              >
                Неактивен
              </Button>
            </div>
          </FFormItem>
        </div>

        <div className="flex justify-end gap-2 mt-6">
          <Button variant="plain" onClick={handleClose}>
            Отмена
          </Button>
          <Button
            variant="solid"
            onClick={handleSubmit}
            loading={isCreating || isUpdating}
            disabled={!formData.name}
          >
            {editingVariant ? 'Сохранить' : 'Создать'}
          </Button>
        </div>
      </Dialog>
    </>
  );
};

export default VariantsManager;
