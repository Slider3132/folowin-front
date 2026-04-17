'use client';

import { Controller, useFormContext } from 'react-hook-form';
import type { ControlProps, OptionProps } from 'react-select';
import { components } from 'react-select';

import { countryList } from '@/constants/countries.constant';
import { NumericInput } from '@/shared/components/shared';
import { Avatar, Card, FFormItem, Input } from '@/shared/components/ui';
import Select, { Option as DefaultOption } from '@/shared/components/ui/Select';
import { useTranslations } from 'next-intl';
import { useMemo } from 'react';
import { FormSectionBaseProps } from '../../types';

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

const MainSection = ({ control, errors }: OverviewSectionProps) => {
  const { setValue, getValues } = useFormContext();
  const t = useTranslations(`customers.createEdit.form`);
  const dialCodeList = useMemo(() => {
    const newCountryList: Array<CountryOption> = JSON.parse(
      JSON.stringify(countryList)
    );

    return newCountryList.map((country) => {
      country.label = country.dialCode;
      return country;
    });
  }, []);

  return (
    <Card>
      <h4 className="mb-6">{t(`title`)}</h4>
      <div className="grid md:grid-cols-2 gap-4">
        <FFormItem
          label={t('fields.firstName')}
          invalid={Boolean(errors.managerContext?.firstName)}
          errorMessage={errors.managerContext?.firstName?.message}
        >
          <Controller
            name="managerContext.firstName"
            control={control}
            render={({ field }) => (
              <Input
                type="text"
                autoComplete="off"
                placeholder={t('placeholders.firstName')}
                {...field}
              />
            )}
          />
        </FFormItem>
        <FFormItem
          label={t('fields.lastName')}
          invalid={Boolean(errors.managerContext?.lastName)}
          errorMessage={errors.managerContext?.lastName?.message}
        >
          <Controller
            name="managerContext.lastName"
            control={control}
            render={({ field }) => (
              <Input
                type="text"
                autoComplete="off"
                placeholder={t('placeholders.lastName')}
                {...field}
              />
            )}
          />
        </FFormItem>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="flex items-end gap-4 w-full">
          <FFormItem>
            <label className="form-label mb-2">{t('fields.phone')}</label>
            <Controller
              name="dialCode"
              control={control}
              render={({ field }) => (
                <Select<CountryOption>
                  instanceId="dial-code"
                  options={dialCodeList}
                  {...field}
                  className="w-[150px]"
                  components={{
                    Option: CustomSelectOption,
                    Control: CustomControl,
                  }}
                  placeholder=""
                  value={dialCodeList.find(
                    (option) => option.dialCode === field.value
                  )}
                  onChange={(option) => {
                    field.onChange(option?.dialCode);
                    setValue(
                      'phone',
                      `${option?.dialCode || ''}${getValues('phoneNumber')}`
                    );
                  }}
                />
              )}
            />
          </FFormItem>
          <FFormItem
            className="w-full"
            invalid={Boolean(errors.phoneNumber)}
            errorMessage={errors.phoneNumber?.message}
          >
            <Controller
              name="phoneNumber"
              control={control}
              render={({ field }) => (
                <NumericInput
                  autoComplete="off"
                  placeholder={t('placeholders.phone')}
                  value={field.value}
                  onChange={(value) => {
                    field.onChange(value);
                    setValue('phone', `${getValues('dialCode')}${value || ''}`);
                  }}
                  onBlur={field.onBlur}
                />
              )}
            />
          </FFormItem>
        </div>
        <FFormItem
          label={t('fields.email')}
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
                placeholder={t('placeholders.email')}
                {...field}
              />
            )}
          />
        </FFormItem>
      </div>
    </Card>
  );
};

export default MainSection;
