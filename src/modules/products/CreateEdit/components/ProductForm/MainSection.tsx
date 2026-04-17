'use client';

import { Input, FFormItem, Select, Card } from '$components/ui';
import { Control, Controller, FieldErrors } from 'react-hook-form';
import { ProductFormSchema } from '../../types';
import { useCategories } from '@/modules/categories/hooks/useCategories';
import { useTranslation } from '@/shared/hooks';

interface MainSectionProps {
  control: Control<ProductFormSchema>;
  errors: FieldErrors<ProductFormSchema>;
}

const MainSection = ({ control, errors }: MainSectionProps) => {
  const t = useTranslation('products.createEdit.form');
  const { data: categoriesResponse, isLoading } = useCategories();

  const categoryOptions =
    categoriesResponse?.data?.map((cat) => ({
      value: cat.id,
      label: cat.name,
    })) || [];

  return (
    <Card>
      <h5 className="mb-4">{t('mainSection.title')}</h5>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FFormItem
          label={t('fields.name')}
          invalid={Boolean(errors.name)}
          errorMessage={errors.name?.message}
        >
          <Controller
            name="name"
            control={control}
            render={({ field }) => (
              <Input
                type="text"
                autoComplete="off"
                placeholder={t('placeholders.name')}
                {...field}
              />
            )}
          />
        </FFormItem>

        <FFormItem
          label={t('fields.sku')}
          invalid={Boolean(errors.sku)}
          errorMessage={errors.sku?.message}
        >
          <Controller
            name="sku"
            control={control}
            render={({ field }) => (
              <Input
                type="text"
                autoComplete="off"
                placeholder={t('placeholders.sku')}
                {...field}
              />
            )}
          />
        </FFormItem>

        <FFormItem
          label={t('fields.category')}
          invalid={Boolean(errors.categoryId)}
          errorMessage={errors.categoryId?.message}
          className="col-span-2"
        >
          <Controller
            name="categoryId"
            control={control}
            render={({ field }) => (
              <Select
                instanceId="product-category-select"
                placeholder={t('placeholders.category')}
                options={categoryOptions}
                isLoading={isLoading}
                {...field}
                onChange={(option) => field.onChange(option?.value)}
                value={categoryOptions.find((opt) => opt.value === field.value)}
              />
            )}
          />
        </FFormItem>

        <FFormItem
          label={t('fields.description')}
          invalid={Boolean(errors.description)}
          errorMessage={errors.description?.message}
          className="col-span-2"
        >
          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <Input
                textArea
                rows={4}
                placeholder={t('placeholders.description')}
                {...field}
              />
            )}
          />
        </FFormItem>

        <FFormItem
          label={t('fields.minOrderQuantity')}
          invalid={Boolean(errors.minOrderQuantity)}
          errorMessage={errors.minOrderQuantity?.message}
        >
          <Controller
            name="minOrderQuantity"
            control={control}
            render={({ field }) => (
              <Input
                type="number"
                min={1}
                placeholder={t('placeholders.minOrderQuantity')}
                {...field}
                onChange={(e) => field.onChange(Number(e.target.value))}
              />
            )}
          />
        </FFormItem>

        <FFormItem
          label={t('fields.orderStep')}
          invalid={Boolean(errors.orderStep)}
          errorMessage={errors.orderStep?.message}
        >
          <Controller
            name="orderStep"
            control={control}
            render={({ field }) => (
              <Input
                type="number"
                min={1}
                placeholder={t('placeholders.orderStep')}
                {...field}
                onChange={(e) => field.onChange(Number(e.target.value))}
              />
            )}
          />
        </FFormItem>
      </div>
    </Card>
  );
};

export default MainSection;
