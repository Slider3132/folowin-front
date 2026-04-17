import { API } from '@/configs/api.endpoints.config';
import { serverClient } from '@/http/clients/server-external';
import OrderEditClient from '@/modules/orders/components/OrderEditClient';
import { Order } from '$types';
import type { PageProps } from '@/types/common';

export default async function EditOrderPage(props: PageProps) {
  const { params } = props;
  const { id } = await params;
  const order = await serverClient.get<Order>(API.ORDER.BY_ID(id));

  return (
    <OrderEditClient
      order={order} // Передаём весь объект order напрямую
    />
  );
}
