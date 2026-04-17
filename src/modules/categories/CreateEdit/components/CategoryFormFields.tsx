import { Card, FFormItem, Input, Switcher } from '$components/ui';
import AsyncTreeSelect, { TreeOptionData } from '$components/ui/AsyncTreeSelect';
import { API } from '@/configs/api.endpoints.config';
import { useTranslation } from '@/shared/hooks';
import { useState } from 'react';
import { Control, Controller, FieldErrors } from 'react-hook-form';
import { useCategoryTreeSelect } from '../../hooks/useCategoryTreeSelect';
import { Category, CategoryFormSchema } from '../../types';
import CategoryImageUpload from './CategoryImageUpload';


interface CategoryFormFieldsProps {
  control: Control<CategoryFormSchema>;
  errors: FieldErrors<CategoryFormSchema>;
  currentCategoryId?: string;
  initialParent?: Category | null;
  initialCategory?: Category | null;
  onImageChange?: (file: File | null) => void;
}

const CategoryFormFields = ({
  control,
  errors,
  currentCategoryId,
  initialParent,
  initialCategory,
  onImageChange,
}: CategoryFormFieldsProps) => {
  const t = useTranslation('categories.createEdit.form');
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  
  const handleImageChange = (file: File | null) => {
    setSelectedImage(file);
    onImageChange?.(file);
  };
  
  const existingImageUrl = initialCategory?.media?.[0]?.url 
    ? API.MEDIA.GET_FILE(initialCategory.media[0].url) 
    : null;

  const { loadRoots, loadChildren, loadCategoryPath } = useCategoryTreeSelect(currentCategoryId);

  // Default parent option for initial display
  const defaultParentOption: TreeOptionData | undefined = initialParent ? {
      value: initialParent.id,
      label: initialParent.name,
      depth: 0,
      hasChildren: false
  } : undefined;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h5>{t('mainSection.title')}</h5>
          <div className="flex items-center gap-2">
            <Controller
              name="isActive"
              control={control}
              render={({ field }) => (
                <Switcher checked={field.value} onChange={field.onChange} />
              )}
            />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4">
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
            label={t('fields.description')}
            invalid={Boolean(errors.description)}
            errorMessage={errors.description?.message}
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
        </div>
      </Card>

      <Card>
        <h5 className="mb-4">{t('sections.hierarchy')}</h5>
        <div className="grid grid-cols-1 gap-4">
          <FFormItem label={t('fields.parent')}>
            <Controller
              name="parentId"
              control={control}
              render={({ field }) => (
                <AsyncTreeSelect
                  {...field}
                  loadRoots={loadRoots}
                  loadChildren={loadChildren}
                  loadCategoryPath={loadCategoryPath}
                  defaultParent={defaultParentOption}
                  placeholder={t('placeholders.parent')}
                  value={field.value}
                  onChange={(val) => field.onChange(val)}
                />
              )}
            />
          </FFormItem>

          <FFormItem
            label={t('fields.sortOrder')}
            invalid={Boolean(errors.order)}
            errorMessage={errors.order?.message}
          >
            <Controller
              name="order"
              control={control}
              render={({ field }) => (
                <Input
                  type="number"
                  min={0}
                  placeholder={t('placeholders.sortOrder')}
                  {...field}
                  onChange={(e) => field.onChange(Number(e.target.value))}
                />
              )}
            />
          </FFormItem>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('sections.image')}
            </label>
            <CategoryImageUpload
              value={selectedImage}
              imageUrl={existingImageUrl}
              onChange={handleImageChange}
            />
          </div>

          {!selectedImage && !existingImageUrl && (
            <FFormItem
              label={t('fields.icon')}
              invalid={Boolean(errors.icon)}
              errorMessage={errors.icon?.message}
            >
              <Controller
                name="icon"
                control={control}
                render={({ field }) => (
                  <Input
                    type="text"
                    placeholder={t('placeholders.icon')}
                    {...field}
                  />
                )}
              />
            </FFormItem>
          )}
        </div>
      </Card>
    </div>
  );
};

export default CategoryFormFields;
