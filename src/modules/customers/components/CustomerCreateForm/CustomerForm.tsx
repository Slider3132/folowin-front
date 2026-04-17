'use client';

import { useEffect } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import isEmpty from 'lodash/isEmpty';
import { useForm } from 'react-hook-form';
import type { ZodType } from 'zod';
import { z } from 'zod';
import AccountSection from './AccountSection';
import AddressSection from './AddressSection';
import OverviewSection from './OverviewSection';
import ProfileImageSection from './ProfileImageSection';
import TagsSection from './TagsSection';

import { Container } from '@/shared/components/shared';
import { BottomStickyBar } from '@/shared/components/template';
import { FForm } from '@/shared/components/ui/Form';
import { CommonProps } from '@/types/common';
import ManagerContextSection from './ManagerContextSection';
import type { CustomerFormSchema } from './types';

type CustomerFormProps = {
  onFormSubmit: (values: CustomerFormSchema) => void;
  defaultValues?: CustomerFormSchema;
  newCustomer?: boolean;
} & CommonProps;

const validationSchema: ZodType<CustomerFormSchema> = z.object({
  id: z.string(),
  phone: z.string().min(1, { message: 'Phone is required' }),
  email: z.string().email({ message: 'Invalid email' }).optional(),
  user: z.string().optional(),
  orders: z.array(z.any()), // Made required to match CustomerFormSchema
  managerContext: z.object({
    id: z.string(), // Made required to match CustomerFormSchema
    name: z.string().optional(),
    category: z.string().optional(),
    comment: z.string().optional(),
    notes: z.string().optional(),
    extra: z.record(z.any()).optional(),
    addresses: z.array(
      z.object({
        id: z.string(),
        line1: z.string().min(1, { message: 'Address line 1 is required' }),
        line2: z.string().optional(),
        city: z.string().min(1, { message: 'City is required' }),
        region: z.string().optional(),
        postalCode: z.string().optional(),
        countryCode: z.string().optional(),
        isDefault: z.boolean(),
        placeId: z.string().optional(),
        lat: z.number().optional(),
        lng: z.number().optional(),
      })
    ),
  }),
});

const defaultValues: CustomerFormSchema = {
  id: '',
  phone: '',
  email: '',
  user: '',
  orders: [],
  managerContext: {
    id: '',
    name: '',
    category: '',
    comment: '',
    notes: '',
    extra: {},
    addresses: [],
  },
};

const CustomerForm = (props: CustomerFormProps) => {
  const {
    onFormSubmit,
    defaultValues = {},
    newCustomer = false,
    children,
  } = props;

  const {
    handleSubmit,
    reset,
    formState: { errors },
    control,
  } = useForm<CustomerFormSchema>({
    defaultValues: {
      ...defaultValues,
    },
    resolver: zodResolver(validationSchema),
  });

  useEffect(() => {
    if (!isEmpty(defaultValues)) {
      reset(defaultValues);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(defaultValues)]);

  const onSubmit = (values: CustomerFormSchema) => {
    onFormSubmit?.(values);
  };

  return (
    <FForm
      className="flex w-full h-full"
      containerClassName="flex flex-col w-full justify-between"
      onSubmit={handleSubmit(onSubmit)}
    >
      <Container>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="gap-4 flex flex-col flex-auto">
            <OverviewSection control={control} errors={errors} />
            <AddressSection control={control} errors={errors} />
            <ManagerContextSection control={control} errors={errors} />
          </div>
          <div className="md:w-[370px] gap-4 flex flex-col">
            <ProfileImageSection control={control} errors={errors} />
            <TagsSection control={control} errors={errors} />
            {!newCustomer && (
              <AccountSection control={control} errors={errors} />
            )}
          </div>
        </div>
      </Container>
      <BottomStickyBar>{children}</BottomStickyBar>
    </FForm>
  );
};

export default CustomerForm;
