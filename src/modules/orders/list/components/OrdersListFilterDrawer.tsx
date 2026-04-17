'use client';

import {
  Badge,
  Button,
  Checkbox,
  DatePicker,
  Drawer,
  FFormItem,
  Select,
} from '$components/ui';
import { Option as SelectOption } from '$components/ui/Select';
import cn from '$components/ui/utils/classNames';
import useAppendQueryParams from '$hooks/useAppendQueryParams';
import { FForm } from '@/shared/components/ui/Form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { TbFilter } from 'react-icons/tb';
import type { ControlProps, OptionProps } from 'react-select';
import { components } from 'react-select';
import type { ZodType } from 'zod';
import { z } from 'zod';
import { useOrdersListStore } from '../_store/useOrdersListStore';

const { Control } = components;

type FormSchema = {
  date: [Date, Date];
  status: string;
  paymentMethod: string[];
};

const validationSchema: ZodType<FormSchema> = z.object({
  date: z.tuple([z.date(), z.date()]),
  status: z.string(),
  paymentMethod: z.array(z.string()),
});

type Option = { value: string; label: string; className: string };

const statusOption: Option[] = [
  { value: 'paid', label: 'Paid', className: 'bg-emerald-500' },
  { value: 'failed', label: 'Failed', className: 'bg-red-500' },
  { value: 'pending', label: 'Pending', className: 'bg-amber-500' },
  { value: 'all', label: 'All', className: 'bg-gray-400' },
];

const paymentMethodList = [
  'Credit card',
  'Debit card',
  'Paypal',
  'Stripe',
  'Cash',
];

const CustomSelectOption = (props: OptionProps<Option>) => {
  return (
    <SelectOption<Option>
      {...props}
      customLabel={(data: Option, label: string) => (
        <span className="flex items-center gap-2">
          <Badge className={data.className} />
          <span className="ml-2 rtl:mr-2">{label}</span>
        </span>
      )}
    />
  );
};

const CustomControl = ({ children, ...props }: ControlProps<Option>) => {
  const selected = props.getValue()[0];
  return (
    <Control {...props}>
      {selected && <Badge className={cn('ml-4', selected.className)} />}
      {children}
    </Control>
  );
};

const OrdersListFilterDrawer = () => {
  const [filterIsOpen, setFilterIsOpen] = useState(false);

  const filter = useOrdersListStore((s) => s.filter);
  const setFilter = useOrdersListStore((s) => s.setFilter);

  const { onAppendQueryParams } = useAppendQueryParams();

  const { handleSubmit, control } = useForm<FormSchema>({
    defaultValues: filter,
    resolver: zodResolver(validationSchema),
  });

  const onSubmit = (values: FormSchema) => {
    setFilter(values);
    onAppendQueryParams({
      minDate: values.date[0].toISOString(),
      maxDate: values.date[1].toISOString(),
      status: values.status,
      paymentMethod: values.paymentMethod.join(','),
    });
    setFilterIsOpen(false);
  };

  return (
    <>
      <Button icon={<TbFilter />} onClick={() => setFilterIsOpen(true)}>
        Filter
      </Button>
      <Drawer
        title="Filter"
        isOpen={filterIsOpen}
        onClose={() => setFilterIsOpen(false)}
        onRequestClose={() => setFilterIsOpen(false)}
      >
        <FForm
          className="h-full"
          containerClassName="flex flex-col justify-between h-full"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div>
            <FFormItem label="Date">
              <div className="flex items-center gap-2">
                <Controller
                  name="date"
                  control={control}
                  render={({ field }) => (
                    <DatePicker.DatePickerRange
                      value={field.value}
                      onChange={field.onChange}
                    />
                  )}
                />
              </div>
            </FFormItem>
            <FFormItem label="Status">
              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <Select<Option>
                    instanceId="status"
                    options={statusOption}
                    {...field}
                    value={statusOption.filter(
                      (option) => option.value === field.value
                    )}
                    components={{
                      Option: CustomSelectOption,
                      Control: CustomControl,
                    }}
                    onChange={(option) => field.onChange(option?.value)}
                  />
                )}
              />
            </FFormItem>
            <FFormItem label="Payment method">
              <div className="mt-4">
                <Controller
                  name="paymentMethod"
                  control={control}
                  render={({ field }) => (
                    <Checkbox.Group vertical className="flex" {...field}>
                      {paymentMethodList.map((type, index) => (
                        <Checkbox
                          key={type + index}
                          name={field.name}
                          value={type}
                          className="justify-between flex-row-reverse heading-text"
                        >
                          {type}
                        </Checkbox>
                      ))}
                    </Checkbox.Group>
                  )}
                />
              </div>
            </FFormItem>
          </div>
          <Button variant="solid" type="submit">
            Apply
          </Button>
        </FForm>
      </Drawer>
    </>
  );
};

export default OrdersListFilterDrawer;
