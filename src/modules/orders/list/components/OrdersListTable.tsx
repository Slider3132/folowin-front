'use client';

import { ConfirmDialog, DataTable } from '$components/shared';
import type {
  CellContext,
  ColumnDef,
  OnSortParam,
} from '$components/shared/DataTable';
import { Notification, Tag, Tooltip, toast } from '$components/ui';
import useAppendQueryParams from '$hooks/useAppendQueryParams';
import { ordersService } from '@/modules/orders/services/orders.service';
import { Order } from '$types';

import dayjs from 'dayjs';
import { useRouter, useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import { TbEye, TbPencil, TbTrash } from 'react-icons/tb';
import { NumericFormat } from 'react-number-format'; // This line is redundant
// toast is imported above from UI

const orderStatusColor: Record<
  string,
  { label: string; bgClass: string; textClass: string }
> = {
  paid: {
    label: 'Оплачено',
    bgClass: 'bg-success-subtle',
    textClass: 'text-success',
  },
  pending: {
    label: 'В ожидании',
    bgClass: 'bg-warning-subtle',
    textClass: 'text-warning',
  },
  failed: {
    label: 'Ошибка',
    bgClass: 'bg-error-subtle',
    textClass: 'text-error',
  },
  new: { label: 'Новый', bgClass: 'bg-gray-100', textClass: 'text-gray-700' },
};

function usePaging() {
  const search = useSearchParams();
  const pageIndex = parseInt((search.get('pageIndex') ?? '1') as string) || 1;
  const pageSize = parseInt((search.get('pageSize') ?? '10') as string) || 10;
  const order = (search.get('order') as 'asc' | 'desc' | '') || '';
  const sortKey = search.get('sortKey') || '';
  return { pageIndex, pageSize, order, sortKey };
}

export default function OrdersListTable({ orders }: { orders: Order[] }) {
  const router = useRouter();
  const { onAppendQueryParams } = useAppendQueryParams();
  const { pageIndex, pageSize } = usePaging();

  const [deleteConfirmationOpen, setDeleteConfirmationOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [orderToDelete, setOrderToDelete] = useState<string | null>(null);

  const handlePaginationChange = (page: number) => {
    onAppendQueryParams({ pageIndex: String(page) });
  };

  const handleSelectChange = (value: number) => {
    onAppendQueryParams({ pageSize: String(value), pageIndex: '1' });
  };

  const handleSort = (sort: OnSortParam) => {
    onAppendQueryParams({ order: sort.order, sortKey: String(sort.key) });
  };

  const onView = (row: Order) => router.push(`/orders/${row.id}`);
  const onEdit = (row: Order) => router.push(`/orders/${row.id}/edit`);

  const onDelete = (row: Order) => {
    setOrderToDelete(row.id);
    setDeleteConfirmationOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!orderToDelete) return;
    try {
      setDeleting(true);
      await ordersService.remove(orderToDelete);
      toast.push(
        <Notification type="success" duration={2000}>
          Заказ удалён
        </Notification>,
        { placement: 'top-center' }
      );
      setDeleteConfirmationOpen(false);
      router.refresh();
    } catch (e: any) {
      toast.push(
        <Notification type="danger" duration={2500}>
          {e?.message ?? 'Не удалось удалить заказ'}
        </Notification>,
        { placement: 'top-center' }
      );
    } finally {
      setDeleting(false);
    }
  };

  const columns: ColumnDef<Order>[] = useMemo(
    () => [
      {
        header: 'Заказ',
        accessorKey: 'id',
        cell: (props: CellContext<Order, unknown>) => (
          <span
            className="cursor-pointer font-bold heading-text hover:text-primary"
            onClick={() => onView(props.row.original)}
          >
            #{props.row.original.id.slice(0, 8)}
          </span>
        ),
      },
      {
        header: 'Дата',
        accessorKey: 'createdAt',
        cell: (props: CellContext<Order, unknown>) => (
          <span className="font-semibold">
            {props.row.original.createdAt
              ? dayjs(props.row.original.createdAt).format('DD/MM/YYYY')
              : ''}
          </span>
        ),
      },
      {
        header: 'Клиент',
        accessorKey: 'customer.name',
        cell: (props: CellContext<Order, unknown>) => (
          <span className="font-semibold">
            {props.row.original.customer?.name ?? props.row.original.customerId}
          </span>
        ),
      },
      {
        header: 'Статус',
        accessorKey: 'status',
        cell: (props: CellContext<Order, unknown>) => {
          const status = props.row.original.status ?? 'new';
          const meta = orderStatusColor[status] ?? {
            label: status,
            bgClass: 'bg-gray-100',
            textClass: 'text-gray-700',
          };
          return (
            <Tag className={meta.bgClass}>
              <span className={`capitalize font-semibold ${meta.textClass}`}>
                {meta.label}
              </span>
            </Tag>
          );
        },
      },
      {
        header: 'Сумма',
        accessorKey: 'total',
        cell: (props: CellContext<Order, unknown>) => (
          <NumericFormat
            className="heading-text font-bold"
            displayType="text"
            value={(
              Math.round((props.row.original.total ?? 0) * 100) / 100
            ).toFixed(2)}
            prefix={'$'}
            thousandSeparator
          />
        ),
      },
      {
        header: 'Метод оплаты',
        accessorKey: 'paymentMethod',
        cell: (props: CellContext<Order, unknown>) => (
          <span className="font-semibold">
            {typeof props.row.original.paymentMethod === 'string'
              ? props.row.original.paymentMethod
              : (props.row.original.paymentMethod?.name ?? 'Не указан')}
          </span>
        ),
      },
      {
        header: '',
        id: 'action',
        cell: (props: CellContext<Order, unknown>) => (
          <div className="flex justify-end text-lg gap-1">
            <Tooltip wrapperClass="flex" title="Просмотр">
              <span
                className="cursor-pointer p-2"
                onClick={() => onView(props.row.original)}
              >
                <TbEye />
              </span>
            </Tooltip>
            <Tooltip wrapperClass="flex" title="Редактировать">
              <span
                className="cursor-pointer p-2"
                onClick={() => onEdit(props.row.original)}
              >
                <TbPencil />
              </span>
            </Tooltip>
            <Tooltip wrapperClass="flex" title="Удалить">
              <span
                className="cursor-pointer p-2 hover:text-red-500"
                onClick={() => onDelete(props.row.original)}
              >
                <TbTrash />
              </span>
            </Tooltip>
          </div>
        ),
      },
    ],
    []
  );

  // Клиентская пагинация (пока бэкенд без пагинации)
  const total = orders.length;
  const start = (pageIndex - 1) * pageSize;
  const pageData = orders.slice(start, start + pageSize);

  return (
    <>
      <DataTable<Order>
        columns={columns}
        data={pageData}
        noData={orders.length === 0}
        loading={false}
        pagingData={{ total, pageIndex, pageSize }}
        onPaginationChange={handlePaginationChange}
        onSelectChange={handleSelectChange}
        onSort={handleSort}
      />
      <ConfirmDialog
        isOpen={deleteConfirmationOpen}
        type="danger"
        title="Удалить заказ"
        onClose={() => setDeleteConfirmationOpen(false)}
        onRequestClose={() => setDeleteConfirmationOpen(false)}
        onCancel={() => setDeleteConfirmationOpen(false)}
        onConfirm={handleDeleteConfirm}
        confirmButtonProps={{ loading: deleting }}
      >
        <p>Вы уверены, что хотите удалить этот заказ? Действие необратимо.</p>
      </ConfirmDialog>
    </>
  );
}
