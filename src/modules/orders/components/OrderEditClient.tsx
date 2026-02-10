'use client';

import { Notification, toast } from '$components/ui';
import { ordersService } from '@/modules/orders/services/orders.service';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import OrderForm, { type OrderFormValues } from './OrderForm';
import { Order } from '$types';

export default function OrderEditClient({ order }: { order: Order }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (values: OrderFormValues) => {
    setLoading(true);
    try {
      await ordersService.update(order.id, {
        customerId: values.customerId,
        status: values.status,
        orderItems: values.orderItems.map((i) => ({
          productId: '',
          productVariantId: '',
          name: i.name,
          unit: 'pcs',
          quantity: i.quantity,
          price: i.price,
        })),
        paymentMethodId: values.paymentMethodId || '',
        shippingMethodId: values.shippingMethodId || '',
        deliveryAddress: values.deliveryAddress || '',
        notes: values.notes,
      });
      toast.push(
        <Notification type="success" duration={2000}>
          Заказ обновлён
        </Notification>,
        { placement: 'top-center' }
      );
      router.push(`/orders/${order.id}`);
      router.refresh();
    } catch (e: any) {
      toast.push(
        <Notification type="danger" duration={2500}>
          {e?.message ?? 'Не удалось обновить заказ'}
        </Notification>,
        { placement: 'top-center' }
      );
    } finally {
      setLoading(false);
    }
  };

  return <OrderForm onSubmit={onSubmit} initial={order} submitting={loading} />;
}
