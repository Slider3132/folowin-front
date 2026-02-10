'use client';

import {
  Button,
  Card,
  FFormContainer,
  FFormItem,
  Input,
  Notification,
  Tag,
  toast,
} from '$components/ui';
import { Order } from '$types';

import { useMemo } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { TbPlus, TbTrash } from 'react-icons/tb';
import { NumericFormat } from 'react-number-format';

export type OrderFormValues = {
  customerId: string;
  status: string;
  orderItems: { name: string; quantity: number; price: number }[];
  paymentMethodId?: string;
  shippingMethodId?: string;
  deliveryAddress?: string;
  notes?: string;
};

type Props = {
  initial?: Partial<Order>;
  onSubmit: (values: OrderFormValues) => Promise<void> | void;
  submitting?: boolean;
};

export default function OrderForm({ initial, onSubmit, submitting }: Props) {
  const defaultValues: OrderFormValues = {
    customerId: initial?.customerId ?? '',
    status: initial?.status ?? 'new',
    orderItems: initial?.orderItems?.map((i) => ({
      name: i.name,
      quantity: i.quantity ?? 1,
      price: i.price ?? 0,
    })) ?? [{ name: '', quantity: 1, price: 0 }],
    paymentMethodId: initial?.paymentMethodId ?? '',
    shippingMethodId: initial?.shippingMethodId ?? '',
    deliveryAddress: initial?.deliveryAddress ?? '',
    notes: initial?.notes ?? '',
  };

  const { control, register, handleSubmit, watch } = useForm<OrderFormValues>({
    defaultValues,
  });
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'orderItems',
  });

  const items = watch('orderItems');
  const total = useMemo(() => {
    return (
      items?.reduce(
        (s, i) => s + Number(i.quantity || 0) * Number(i.price || 0),
        0
      ) ?? 0
    );
  }, [items]);

  const submit = async (values: OrderFormValues) => {
    if (!values.customerId || values.orderItems.length === 0) {
      toast.push(
        <Notification type="danger" duration={2500}>
          Заполните клиента и добавьте хотя бы один товар
        </Notification>,
        { placement: 'top-center' }
      );
      return;
    }
    await onSubmit(values);
  };

  return (
    <FFormContainer>
      <form onSubmit={handleSubmit(submit)} className="space-y-4">
        <Card
          header={{ content: <div className="font-semibold">Основное</div> }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <FFormItem label="ID клиента">
              <Input placeholder="customerId" {...register('customerId')} />
            </FFormItem>
            <FFormItem label="Статус">
              <Input
                placeholder="new|paid|pending|failed"
                {...register('status')}
              />
            </FFormItem>
            <FFormItem label="Метод оплаты">
              <Input
                placeholder="paymentMethodId"
                {...register('paymentMethodId')}
              />
            </FFormItem>
            <FFormItem label="Метод доставки">
              <Input
                placeholder="shippingMethodId"
                {...register('shippingMethodId')}
              />
            </FFormItem>
            <FFormItem label="Адрес доставки">
              <Input
                placeholder="delivery address"
                {...register('deliveryAddress')}
              />
            </FFormItem>
            <FFormItem label="Заметки" className="lg:col-span-2">
              <Input
                textArea
                rows={3}
                placeholder="notes"
                {...register('notes')}
              />
            </FFormItem>
          </div>
        </Card>

        <Card header={{ content: <div className="font-semibold">Товары</div> }}>
          <div className="space-y-3">
            {fields.map((f, idx) => (
              <div key={f.id} className="grid grid-cols-12 gap-2 items-end">
                <FFormItem label="Наименование" className="col-span-6">
                  <Input
                    {...register(`orderItems.${idx}.name` as const)}
                    placeholder="Название"
                  />
                </FFormItem>
                <FFormItem label="Кол-во" className="col-span-2">
                  <Input
                    type="number"
                    step="1"
                    min="0"
                    {...register(`orderItems.${idx}.quantity` as const, {
                      valueAsNumber: true,
                    })}
                  />
                </FFormItem>
                <FFormItem label="Цена" className="col-span-3">
                  <Input
                    type="number"
                    step="0.01"
                    min="0"
                    {...register(`orderItems.${idx}.price` as const, {
                      valueAsNumber: true,
                    })}
                  />
                </FFormItem>
                <div className="col-span-1 flex justify-end">
                  <Button
                    type="button"
                    size="sm"
                    customColorClass={() =>
                      'bg-transparent text-error ring-1 ring-error'
                    }
                    onClick={() => remove(idx)}
                  >
                    <TbTrash />
                  </Button>
                </div>
              </div>
            ))}
            <Button
              type="button"
              icon={<TbPlus />}
              onClick={() => append({ name: '', quantity: 1, price: 0 })}
            >
              Добавить товар
            </Button>
          </div>
          <div className="flex items-center justify-end mt-4 gap-2">
            <span className="text-sm text-gray-500">Итого:</span>
            <Tag>
              <NumericFormat
                value={(Math.round(total * 100) / 100).toFixed(2)}
                displayType="text"
                prefix="$"
                thousandSeparator
              />
            </Tag>
          </div>
        </Card>

        <div className="flex items-center justify-end gap-2">
          <Button type="submit" variant="solid" loading={submitting}>
            Сохранить
          </Button>
        </div>
      </form>
    </FFormContainer>
  );
}
