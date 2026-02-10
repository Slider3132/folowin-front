'use client';
import { Skeleton, Table } from '$components/ui';
import { Order } from '$types';

export const OrdersTableSkeleton = () => (
  <div className="space-y-2">
    <Skeleton height={40} />
    <Skeleton height={40} />
    <Skeleton height={40} />
  </div>
);

export default function OrdersTable({ orders }: { orders: Order[] }) {
  return (
    <Table>
      <Table.THead>
        <Table.Tr>
          <Table.Th>#</Table.Th>
          <Table.Th>Клиент</Table.Th>
          <Table.Th>Статус</Table.Th>
          <Table.Th>Сумма</Table.Th>
          <Table.Th>Создано</Table.Th>
        </Table.Tr>
      </Table.THead>
      <Table.TBody>
        {orders.map((o) => (
          <Table.Tr key={o.id}>
            <Table.Td>{o.id.slice(0, 8)}</Table.Td>
            <Table.Td>{o.customer?.name ?? o.customerId}</Table.Td>
            <Table.Td>{o.status}</Table.Td>
            <Table.Td>{o.total}</Table.Td>
            <Table.Td>
              {o.createdAt ? new Date(o.createdAt).toLocaleString() : ''}
            </Table.Td>
          </Table.Tr>
        ))}
      </Table.TBody>
    </Table>
  );
}
