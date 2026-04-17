import { API } from '@/configs/api.endpoints.config';
import { serverClient } from '@/http/clients/server-external';
import { Order } from '@/types/orders';
import type { PageProps } from '@/types/common';

export default async function OrderDetailsPage(props: PageProps) {
  const { params } = props;
  const { id } = await params;

  const order = await serverClient.get<Order>(`${API.ORDER.BY_ID(id)}`);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Заказ #{order.id.slice(0, 8)}</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-2">
          <div>Клиент: {order.customer?.name ?? order.customerId}</div>
          <div>Статус: {order.status}</div>
          <div>Сумма: {order.total}</div>
        </div>
        <div className="space-y-2">
          <div>Оплата: {order.paymentStatus ?? '—'}</div>
          <div>Доставка: {order.deliveryStatus ?? '—'}</div>
          <div>Трек: {order.trackingNumber ?? '—'}</div>
        </div>
      </div>
      <div>
        <h2 className="text-lg font-semibold mb-2">Товары</h2>
        <ul className="list-disc pl-6">
          {order.orderItems.map((i) => (
            <li key={i.id}>
              {i.name} • {i.quantity} {i.unit} × {i.price} = {i.total}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
