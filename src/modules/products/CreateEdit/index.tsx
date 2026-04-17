'use client';
import { useState } from 'react';

import { ConfirmDialog, Container } from '@/shared/components/shared';
import { Button, Notification, toast } from '@/shared/components/ui';
import { useTranslation } from '@/shared/hooks';

import {
  useCreateProduct,
  useProduct,
  useUpdateProduct,
} from '../hooks/useProducts';

import { useParams, useRouter } from 'next/navigation';
import { TbTrash } from 'react-icons/tb';
import ProductForm from './components/ProductForm';
import VariantsManager from './components/VariantsManager';
import { ProductFormSchema } from './types';

const defaultValues: ProductFormSchema = {
  name: '',
  sku: '',
  description: '',
  categoryId: '',
  isActive: true,
  minOrderQuantity: 1,
  orderStep: 1,
  defaultVariant: {
    sku: '',
    price: 0,
    stock: 0,
  },
};

const ProductCreateEdit = () => {
  const router = useRouter();
  const { id } = useParams();
  const t = useTranslation('products.createEdit.form');
  const { data: product, isLoading, error } = useProduct(id as string);
  const { mutateAsync: onCreate, isPending: isCreating } = useCreateProduct();
  const { mutateAsync: onUpdate, isPending: isUpdating } = useUpdateProduct();

  const [discardConfirmationOpen, setDiscardConfirmationOpen] = useState(false);

  // Подготовка данных формы из продукта
  const getFormValues = (): Partial<ProductFormSchema> => {
    if (!product) return defaultValues;

    const firstVariant = product.variants?.[0];
    return {
      name: product.name,
      sku: product.sku || '',
      description: product.description || '',
      categoryId: product.category?.id || '',
      isActive: product.isActive,
      minOrderQuantity: product.minOrderQuantity,
      orderStep: product.orderStep,
      defaultVariant: firstVariant
        ? {
            sku: firstVariant.sku,
            price: firstVariant.price,
            stock: firstVariant.stock,
          }
        : defaultValues.defaultVariant,
    };
  };

  const handleFormSubmit = async (values: ProductFormSchema) => {
    try {
      if (id) {
        await onUpdate({
          id: id as string,
          data: {
            name: values.name,
            sku: values.sku,
            description: values.description,
            categoryId: values.categoryId,
            isActive: values.isActive,
            minOrderQuantity: values.minOrderQuantity,
            orderStep: values.orderStep,
          },
        });
        toast.push(
          <Notification type="success">
            {t('messages.updateSuccess')}
          </Notification>,
          {
            placement: 'top-center',
          }
        );
      } else {
        await onCreate({
          name: values.name,
          sku: values.sku,
          description: values.description,
          categoryId: values.categoryId,
          isActive: values.isActive,
          minOrderQuantity: values.minOrderQuantity,
          orderStep: values.orderStep,
          defaultVariant: values.defaultVariant,
        });
        toast.push(
          <Notification type="success">
            {t('messages.createSuccess')}
          </Notification>,
          {
            placement: 'top-center',
          }
        );
      }
      router.push('/products');
    } catch (err) {
      toast.push(
        <Notification type="danger">{t('messages.error')}</Notification>,
        {
          placement: 'top-center',
        }
      );
    }
  };

  const handleConfirmDiscard = () => {
    setDiscardConfirmationOpen(false);
    toast.push(
      <Notification type="info">{t('messages.discardChanges')}</Notification>,
      {
        placement: 'top-center',
      }
    );
    router.push('/products');
  };

  const handleDiscard = () => {
    setDiscardConfirmationOpen(true);
  };

  const handleCancel = () => {
    setDiscardConfirmationOpen(false);
  };

  if (isLoading) {
    return <div>{t('loading', { ns: 'common' })}</div>;
  }

  if (error) {
    return (
      <div>
        {t('error', { ns: 'common' })}: {error.message}
      </div>
    );
  }

  return (
    <>
      <ConfirmDialog
        isOpen={discardConfirmationOpen}
        type="danger"
        title={t('confirmDiscard.title')}
        onClose={handleCancel}
        onRequestClose={handleCancel}
        onCancel={handleCancel}
        onConfirm={handleConfirmDiscard}
      >
        <p>{t('confirmDiscard.message')}</p>
      </ConfirmDialog>
      <ProductForm
        mode={id ? 'edit' : 'create'}
        defaultValues={getFormValues()}
        onSubmit={handleFormSubmit}
      >
        <Container>
          <div className="flex items-center justify-between px-8">
            <span></span>
            <div className="flex items-center">
              <Button
                className="ltr:mr-3 rtl:ml-3"
                type="button"
                customColorClass={() =>
                  'border-error ring-1 ring-error text-error hover:border-error hover:ring-error hover:text-error bg-transparent'
                }
                icon={<TbTrash />}
                onClick={handleDiscard}
              >
                {t('buttons.discard')}
              </Button>
              <Button
                variant="solid"
                type="submit"
                loading={isCreating || isUpdating}
              >
                {id ? t('buttons.update') : t('buttons.create')}
              </Button>
            </div>
          </div>
        </Container>
      </ProductForm>

      {/* Показываем менеджер вариантов только при редактировании */}
      {id && (
        <Container className="mt-4">
          <VariantsManager productId={id as string} />
        </Container>
      )}
    </>
  );
};

export default ProductCreateEdit;
