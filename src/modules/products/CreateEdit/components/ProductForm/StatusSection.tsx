'use client';

import { Card, Switcher, FFormItem } from '$components/ui';
import { Control, Controller, FieldErrors } from 'react-hook-form';
import { ProductFormSchema } from '../../types';
import { useTranslation } from '@/shared/hooks';

interface StatusSectionProps {
  control: Control<ProductFormSchema>;
  errors: FieldErrors<ProductFormSchema>;
}

const StatusSection = ({ control }: StatusSectionProps) => {
  const t = useTranslation('products.createEdit.form');

  return (
    <Card>
      <h5 className="mb-4">{t('statusSection.title')}</h5>
      <FFormItem
        label={t('fields.isActive')}
        className="flex items-center gap-3"
      >
        <Controller
          name="isActive"
          control={control}
          render={({ field }) => (
            <div className="flex items-center gap-3">
              <Switcher checked={field.value} onChange={field.onChange} />
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {field.value ? 'Активен' : 'Неактивен'}
              </span>
            </div>
          )}
        />
      </FFormItem>
    </Card>
  );
};

export default StatusSection;
