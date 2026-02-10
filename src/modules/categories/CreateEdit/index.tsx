'use client';

import { useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { TbTrash } from 'react-icons/tb';

import { ConfirmDialog, Container } from '@/shared/components/shared';
import { Button, Notification, toast, Breadcrumb, Skeleton, Card } from '@/shared/components/ui';
import FForm from '@/shared/components/ui/Form/Form';
import { BottomStickyBar } from '@/shared/components/template';
import { useTranslation } from '@/shared/hooks';

import {
  useCategory,
  useCreateCategory,
  useUpdateCategory,
  useUploadCategoryImage,
} from '../hooks/useCategories';
import type { Category } from '$types/categories';
import { categoryFormSchema, type CategoryFormSchema } from '$types/categories';
import CategoryFormFields from './components/CategoryFormFields';
import { mediaService } from '../services/media.service';

const DEFAULT_VALUES: CategoryFormSchema = {
  name: '',
  description: '',
  parentId: '',
  icon: '',
  isActive: true,
  order: 0,
};

const mapCategoryToForm = (category: Category): CategoryFormSchema => ({
  name: category.name,
  description: category.description || '',
  parentId: category.parent?.id || '',
  icon: category.icon || '',
  isActive: category.isActive,
  order: category.order ?? 0,
});

const CategoryCreateEdit = () => {
  const router = useRouter();
  const { id } = useParams();
  const t = useTranslation('categories.createEdit.form');
  const { data: category, isLoading, error } = useCategory(id as string);
  const { mutateAsync: onCreate, isPending: isCreating } = useCreateCategory();
  const { mutateAsync: onUpdate, isPending: isUpdating } = useUpdateCategory();
  const { mutateAsync: onUploadImage, isPending: isUploading } = useUploadCategoryImage();

  const [discardConfirmationOpen, setDiscardConfirmationOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);

  const formValues = category ? mapCategoryToForm(category) : undefined;

  const methods = useForm<CategoryFormSchema>({
    defaultValues: formValues ?? DEFAULT_VALUES,
    resolver: zodResolver(categoryFormSchema),
    values: formValues,
  });

  const {
    handleSubmit,
    control,
    formState: { errors },
  } = methods;

  const handleFormSubmit = async (values: CategoryFormSchema) => {
    try {
      const data = {
        name: values.name,
        description: values.description || undefined,
        parentId: values.parentId || undefined,
        icon: values.icon || undefined,
        isActive: values.isActive,
        order: values.order,
      };

      let categoryId: string;

      if (id) {
        await onUpdate({
          id: id as string,
          data,
        });
        categoryId = id as string;
        
        // Upload image if selected
        if (selectedImage) {
          await onUploadImage({ categoryId, file: selectedImage });
        }
        
        toast.push(
          <Notification type="success">
            {t('messages.updateSuccess')}
          </Notification>,
          { placement: 'top-center' },
        );
      } else {
        const result = await onCreate(data);
        categoryId = result.id;
        
        // Upload image if selected
        if (selectedImage) {
          await onUploadImage({ categoryId, file: selectedImage });
        }
        
        toast.push(
          <Notification type="success">
            {t('messages.createSuccess')}
          </Notification>,
          { placement: 'top-center' },
        );
      }
      router.push('/categories');
    } catch (err) {
      toast.push(
        <Notification type="danger">{t('messages.error')}</Notification>,
        { placement: 'top-center' },
      );
    }
  };

  const handleConfirmDiscard = () => {
    setDiscardConfirmationOpen(false);
    toast.push(
      <Notification type="info">{t('messages.discardChanges')}</Notification>,
      { placement: 'top-center' },
    );
    
    router.push('/categories');
  };

  const handleDiscard = () => {
    setDiscardConfirmationOpen(true);
  };

  const handleCancel = () => {
    setDiscardConfirmationOpen(false);
  };

  const breadcrumbItems = [
    { label: t('breadcrumbs.list'), href: '/categories' },
    { label: id ? (category?.name || '...') : t('breadcrumbs.create') },
  ];

  if (isLoading) {
    return (
        <Container>
            <div className="flex flex-col gap-4 max-w-3xl mx-auto mt-8">
                 <div className="flex gap-2 mb-4">
                    <Skeleton height={20} width={100} />
                    <Skeleton height={20} width={200} />
                 </div>
                 <Card>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="col-span-2">
                             <Skeleton height={20} width={100} className="mb-2" />
                             <Skeleton height={40} />
                        </div>
                        <div className="col-span-2">
                             <Skeleton height={20} width={100} className="mb-2" />
                             <Skeleton height={100} />
                        </div>
                         <div className="col-span-2">
                             <Skeleton height={20} width={100} className="mb-2" />
                             <Skeleton height={40} />
                        </div>
                    </div>
                 </Card>
            </div>
        </Container>
    );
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

      <FormProvider {...methods}>
        <FForm
          className="flex w-full h-full"
          containerClassName="flex flex-col w-full justify-between"
          onSubmit={handleSubmit(handleFormSubmit)}
        >
          <Container>
            <div className="flex flex-col gap-4 max-w-full mx-auto">
              <Breadcrumb items={breadcrumbItems} />
              <CategoryFormFields
                control={control}
                errors={errors}
                currentCategoryId={id as string}
                initialParent={category?.parent}
                initialCategory={category}
                onImageChange={setSelectedImage}
              />
            </div>
          </Container>

          <BottomStickyBar>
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
                    loading={isCreating || isUpdating || isUploading}
                  >
                    {id ? t('buttons.update') : t('buttons.create')}
                  </Button>
                </div>
              </div>
            </Container>
          </BottomStickyBar>
        </FForm>
      </FormProvider>
    </>
  );
};

export default CategoryCreateEdit;
