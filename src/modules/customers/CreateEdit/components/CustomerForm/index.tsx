import Container from '@/shared/components/shared/Container';
import { BottomStickyBar } from '@/shared/components/template';
import FForm from '@/shared/components/ui/Form/Form';
import { zodResolver } from '@hookform/resolvers/zod';
import React, { ReactNode } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import z, { ZodType } from 'zod';
import { CustomerFormSchema } from '../../types';
import AddressSection from './AddressSection';
import MainSection from './MainSection';

interface CustomerFormProps {
  children: ReactNode;
  defaultValues: Partial<CustomerFormSchema>;
  onSubmit: (values: CustomerFormSchema) => void;
  mode: 'create' | 'edit';
}

const validationSchema: ZodType<CustomerFormSchema> = z.object({
  phone: z.string().min(1, { message: 'Phone is required' }),
  dialCode: z.string().min(1, { message: 'Dial code is required' }),
  phoneNumber: z.string().min(1, { message: 'Phone number is required' }),
  email: z.string().email({ message: 'Invalid email' }).optional(),
  user: z.string().optional(),
  managerContext: z.object({
    firstName: z.string(),
    lastName: z.string().optional(),
    category: z.string().optional(),
    comment: z.string().optional(),
    notes: z.string().optional(),
    extra: z.record(z.any()).optional(),
    addresses: z.array(
      z.object({
        line1: z.string().min(1, { message: 'Address line 1 is required' }),
        city: z.string().min(1, { message: 'City is required' }),
        region: z.string(),
        isDefault: z.boolean(),
        line2: z.string().optional(),
        postalCode: z.string().optional(),
        countryCode: z.string().optional(),
        placeId: z.string().optional(),
        lat: z.number().optional(),
        lng: z.number().optional(),
      })
    ),
  }),
});

export const CustomerForm: React.FC<CustomerFormProps> = ({
  defaultValues,
  onSubmit,
  children,
  mode,
}) => {
  const methods = useForm<CustomerFormSchema>({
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
          <div className="flex flex-col md:flex-row gap-4">
            <div className="gap-4 flex flex-col flex-auto">
              <MainSection control={control} errors={errors} />
              <AddressSection control={control} errors={errors} />
              {/* <ManagerContextSection control={control} errors={errors} /> */}
            </div>
          </div>
        </Container>
        <BottomStickyBar>{children}</BottomStickyBar>
      </FForm>
    </FormProvider>
  );
};
