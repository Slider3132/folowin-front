import Container from '@/shared/components/shared/Container';
import { BottomStickyBar } from '@/shared/components/template';
import FForm from '@/shared/components/ui/Form/Form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ReactNode } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { z, ZodType } from 'zod';
import { ProductFormSchema } from '../../types';
import MainSection from './MainSection';
import VariantSection from './VariantSection';
import StatusSection from './StatusSection';
import { useTranslation } from '@/shared/hooks';

interface ProductFormProps {
  children: ReactNode;
  defaultValues: Partial<ProductFormSchema>;
  onSubmit: (values: ProductFormSchema) => void;
  mode: 'create' | 'edit';
}

const ProductForm = ({
  defaultValues,
  onSubmit,
  children,
  mode,
}: ProductFormProps) => {
  const t = useTranslation('products.createEdit.form');

  const validationSchema: ZodType<ProductFormSchema> = z.object({
    name: z.string().min(1, { message: t('validation.nameRequired') }),
    sku: z.string().optional(),
    description: z.string().optional(),
    categoryId: z
      .string()
      .min(1, { message: t('validation.categoryRequired') }),
    isActive: z.boolean(),
    minOrderQuantity: z
      .number()
      .min(1, { message: t('validation.minOrderQuantityMin') }),
    orderStep: z.number().min(1, { message: t('validation.orderStepMin') }),
    defaultVariant: z.object({
      sku: z.string().min(1, { message: t('validation.variantSkuRequired') }),
      price: z.number().min(0, { message: t('validation.priceMin') }),
      stock: z.number().min(0, { message: t('validation.stockMin') }),
      attributes: z.record(z.string()).optional(),
    }),
  });

  const methods = useForm<ProductFormSchema>({
    defaultValues,
    resolver: zodResolver(validationSchema),
  });

  const {
    handleSubmit,
    control,
    formState: { errors },
  } = methods;

  return (
    <FormProvider {...methods}>
      <FForm
        className="flex w-full h-full"
        containerClassName="flex flex-col w-full justify-between"
        onSubmit={handleSubmit(onSubmit)}
      >
        <Container>
          <div className="flex flex-col xl:flex-row gap-4">
            <div className="gap-4 flex flex-col flex-auto">
              <MainSection control={control} errors={errors} />
            </div>
            <div className="lg:min-w-[440px] 2xl:w-[500px] gap-4 flex flex-col">
              <StatusSection control={control} errors={errors} />
              <VariantSection control={control} errors={errors} mode={mode} />
            </div>
          </div>
        </Container>
        <BottomStickyBar>{children}</BottomStickyBar>
      </FForm>
    </FormProvider>
  );
};

export default ProductForm;
