'use client';

import { Controller } from 'react-hook-form';
import type { ControlProps, OptionProps } from 'react-select';
import { components } from 'react-select';
import type { FormSectionBaseProps } from './types';

import { Avatar, Card, FFormItem, Input } from '@/shared/components/ui';
import { Option as DefaultOption } from '@/shared/components/ui/Select';

type OverviewSectionProps = FormSectionBaseProps;

type CountryOption = {
  label: string;
  dialCode: string;
  value: string;
};

const { Control } = components;

const CustomSelectOption = (props: OptionProps<CountryOption>) => {
  return (
    <DefaultOption<CountryOption>
      {...props}
      customLabel={(data) => (
        <span className="flex items-center gap-2">
          <Avatar
            shape="circle"
            size={20}
            src={`/img/countries/${data.value}.png`}
          />
          <span>{data.dialCode}</span>
        </span>
      )}
    />
  );
};

const CustomControl = ({ children, ...props }: ControlProps<CountryOption>) => {
  const selected = props.getValue()[0];
  return (
    <Control {...props}>
      {selected && (
        <Avatar
          className="ltr:ml-4 rtl:mr-4"
          shape="circle"
          size={20}
          src={`/img/countries/${selected.value}.png`}
        />
      )}
      {children}
    </Control>
  );
};

const OverviewSection = ({ control, errors }: OverviewSectionProps) => {
  return (
    <Card>
      <h4 className="mb-6">Overview</h4>
      <div className="grid md:grid-cols-2 gap-4">
        <FFormItem
          label="ID"
          invalid={Boolean(errors.id)}
          errorMessage={errors.id?.message}
        >
          <Controller
            name="id"
            control={control}
            render={({ field }) => (
              <Input
                type="text"
                autoComplete="off"
                placeholder="ID"
                {...field}
              />
            )}
          />
        </FFormItem>
        <FFormItem
          label="Phone"
          invalid={Boolean(errors.phone)}
          errorMessage={errors.phone?.message}
        >
          <Controller
            name="phone"
            control={control}
            render={({ field }) => (
              <Input
                type="text"
                autoComplete="off"
                placeholder="Phone"
                {...field}
              />
            )}
          />
        </FFormItem>
        <FFormItem
          label="Email"
          invalid={Boolean(errors.email)}
          errorMessage={errors.email?.message}
        >
          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <Input
                type="email"
                autoComplete="off"
                placeholder="Email"
                {...field}
              />
            )}
          />
        </FFormItem>
      </div>
    </Card>
  );
};

export default OverviewSection;
