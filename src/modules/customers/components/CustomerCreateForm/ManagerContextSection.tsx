import { Button, Card, FFormItem, Input } from '@/shared/components/ui';
import { Controller, useFieldArray } from 'react-hook-form';
import { TbPlus } from 'react-icons/tb';
import AddressSection from './AddressSection';
import type { FormSectionBaseProps } from './types';

type ManagerSectionProps = FormSectionBaseProps;

const ManagerContextSection = ({ control, errors }: ManagerSectionProps) => {
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'managerContext.addresses',
  });

  return (
    <Card>
      <h4 className="mb-6">Manager Context</h4>
      <FFormItem
        label="Manager ID"
        invalid={Boolean(errors.managerContext?.id)}
        errorMessage={errors.managerContext?.id?.message}
      >
        <Controller
          name="managerContext.id"
          control={control}
          render={({ field }) => (
            <Input
              type="text"
              autoComplete="off"
              placeholder="Manager ID"
              {...field}
            />
          )}
        />
      </FFormItem>
      <FFormItem
        label="Name"
        invalid={Boolean(errors.managerContext?.name)}
        errorMessage={errors.managerContext?.name?.message}
      >
        <Controller
          name="managerContext.name"
          control={control}
          render={({ field }) => (
            <Input
              type="text"
              autoComplete="off"
              placeholder="Name"
              {...field}
            />
          )}
        />
      </FFormItem>
      <FFormItem
        label="Category"
        invalid={Boolean(errors.managerContext?.category)}
        errorMessage={errors.managerContext?.category?.message}
      >
        <Controller
          name="managerContext.category"
          control={control}
          render={({ field }) => (
            <Input
              type="text"
              autoComplete="off"
              placeholder="Category"
              {...field}
            />
          )}
        />
      </FFormItem>
      <FFormItem
        label="Comment"
        invalid={Boolean(errors.managerContext?.comment)}
        errorMessage={errors.managerContext?.comment?.message}
      >
        <Controller
          name="managerContext.comment"
          control={control}
          render={({ field }) => (
            <Input
              type="text"
              autoComplete="off"
              placeholder="Comment"
              {...field}
            />
          )}
        />
      </FFormItem>
      <FFormItem
        label="Notes"
        invalid={Boolean(errors.managerContext?.notes)}
        errorMessage={errors.managerContext?.notes?.message}
      >
        <Controller
          name="managerContext.notes"
          control={control}
          render={({ field }) => (
            <Input
              type="text"
              autoComplete="off"
              placeholder="Notes"
              {...field}
            />
          )}
        />
      </FFormItem>
      <FFormItem
        label="Extra Information"
        invalid={Boolean(errors.managerContext?.extra)}
        errorMessage={errors.managerContext?.extra?.message?.toString()}
      >
        <Controller
          name="managerContext.extra"
          control={control}
          render={({ field }) => (
            <Input
              type="text"
              autoComplete="off"
              placeholder="Extra Information (JSON)"
              value={JSON.stringify(field.value || {})}
              onChange={(e) => {
                try {
                  field.onChange(JSON.parse(e.target.value));
                } catch {
                  field.onChange({});
                }
              }}
            />
          )}
        />
      </FFormItem>
      {fields.map((address, index) => (
        <div key={address.id} className=" p-4 mb-4">
          <AddressSection
            control={control}
            errors={errors.managerContext?.addresses?.[index] || {}}
          />
          <Button type="button" variant="solid" onClick={() => remove(index)}>
            Remove Address
          </Button>
        </div>
      ))}
      <Button
        type="button"
        variant="solid"
        icon={<TbPlus className="w-4 h-4" />}
        onClick={() =>
          append({
            id: '',
            line1: '',
            line2: '',
            city: '',
            region: '',
            postalCode: '',
            countryCode: '',
            isDefault: false,
            placeId: '',
            lat: undefined,
            lng: undefined,
          })
        }
      >
        Add Address
      </Button>
    </Card>
  );
};

export default ManagerContextSection;
