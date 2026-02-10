'use client';

import { Option as DefaultOption } from '@/shared/components/ui/Select';

import { countryList } from '@/constants/countries.constant';
import { Avatar, Card, FFormItem, Input, Select } from '@/shared/components/ui';
import { useTranslations } from 'next-intl';
import { Controller } from 'react-hook-form';
import type { ControlProps, OptionProps } from 'react-select';
import { components } from 'react-select';
import { FormSectionBaseProps } from '../../types';

type AddressSectionProps = FormSectionBaseProps;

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
      customLabel={(data, label) => (
        <span className="flex items-center gap-2">
          <Avatar
            shape="circle"
            size={20}
            src={`/img/countries/${data.value}.png`}
          />
          <span>{label}</span>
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

const AddressSection = ({ control, errors }: AddressSectionProps) => {
  const t = useTranslations('common');
  return (
    <Card>
      <h4 className="mb-6">{t('address.title')}</h4>
      <FFormItem
        className="hidden"
        label={t('address.country')}
        invalid={Boolean(errors.managerContext?.addresses?.[0]?.countryCode)}
        errorMessage={
          errors.managerContext?.addresses?.[0]?.countryCode?.message
        }
      >
        <Controller
          name="managerContext.addresses.0.countryCode"
          control={control}
          render={({ field }) => (
            <Select<CountryOption>
              style={{
                display: 'none',
                visibility: 'hidden',
              }}
              instanceId="country"
              options={countryList}
              {...field}
              components={{
                Option: CustomSelectOption,
                Control: CustomControl,
              }}
              placeholder=""
              value={countryList.filter((option) => option.value === 'UA')}
              onChange={(option) => field.onChange('UA')}
            />
          )}
        />
      </FFormItem>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FFormItem
          label={t('address.city')}
          invalid={Boolean(errors.managerContext?.addresses?.[0]?.city)}
          errorMessage={errors.managerContext?.addresses?.[0]?.city?.message}
        >
          <Controller
            name="managerContext.addresses.0.city"
            control={control}
            render={({ field }) => (
              <Input
                type="text"
                autoComplete="off"
                placeholder={t('address.city')}
                {...field}
              />
            )}
          />
        </FFormItem>
        <FFormItem
          label={t('address.line1')}
          invalid={Boolean(errors.managerContext?.addresses?.[0]?.line1)}
          errorMessage={errors.managerContext?.addresses?.[0]?.line1?.message}
        >
          <Controller
            name="managerContext.addresses.0.line1"
            control={control}
            render={({ field }) => (
              <Input
                type="text"
                autoComplete="off"
                placeholder={t('address.line1')}
                {...field}
              />
            )}
          />
        </FFormItem>
      </div>
    </Card>
  );
};

export default AddressSection;
