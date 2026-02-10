'use client';

import { Input, FFormItem, Card } from '$components/ui';
import { Control, Controller, FieldErrors } from 'react-hook-form';
import { ProductFormSchema } from '../../types';
import { useTranslation } from '@/shared/hooks';

interface VariantSectionProps {
  control: Control<ProductFormSchema>;
  errors: FieldErrors<ProductFormSchema>;
  mode?: 'create' | 'edit';
}

const VariantSection = ({
  control,
  errors,
  mode = 'create',
}: VariantSectionProps) => {
  const t = useTranslation('products.createEdit.form');

  return (
    <Card>
      <h5 className="mb-2">{t('variantSection.title')}</h5>
      <p className="text-sm text-gray-500 mb-4">
        {t('variantSection.description')}
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <FFormItem
          label={t('fields.variantSku')}
          invalid={Boolean(errors.defaultVariant?.sku)}
          errorMessage={errors.defaultVariant?.sku?.message}
        >
          <Controller
            name="defaultVariant.sku"
            control={control}
            render={({ field }) => (
              <Input
                type="text"
                autoComplete="off"
                placeholder={t('placeholders.variantSku')}
                disabled={mode === 'edit'}
                {...field}
              />
            )}
          />
        </FFormItem>

        <FFormItem
          label={t('fields.price')}
          invalid={Boolean(errors.defaultVariant?.price)}
          errorMessage={errors.defaultVariant?.price?.message}
        >
          <Controller
            name="defaultVariant.price"
            control={control}
            render={({ field }) => (
              <Input
                type="number"
                min={0}
                step="0.01"
                placeholder={t('placeholders.price')}
                disabled={mode === 'edit'}
                {...field}
                onChange={(e) => field.onChange(Number(e.target.value))}
              />
            )}
          />
        </FFormItem>

        <FFormItem
          label={t('fields.stock')}
          invalid={Boolean(errors.defaultVariant?.stock)}
          errorMessage={errors.defaultVariant?.stock?.message}
        >
          <Controller
            name="defaultVariant.stock"
            control={control}
            render={({ field }) => (
              <Input
                type="number"
                min={0}
                placeholder={t('placeholders.stock')}
                disabled={mode === 'edit'}
                {...field}
                onChange={(e) => field.onChange(Number(e.target.value))}
              />
            )}
          />
        </FFormItem>
      </div>
      {mode === 'edit' && (
        <p className="text-sm text-gray-400 mt-3 italic">
          Для управления вариантами используйте раздел &quot;Варианты&quot;
          ниже.
        </p>
      )}
    </Card>
  );
};

export default VariantSection;
