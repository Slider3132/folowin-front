'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
  type ColumnDef,
  type SortingState,
  type ColumnFiltersState,
} from '@tanstack/react-table';
import { TbEdit, TbTrash, TbPlus, TbSearch } from 'react-icons/tb';
import { Button, Input, Tag, Card } from '$components/ui';
import { Loading } from '$components/shared';
import { useProducts, useDeleteProduct } from '../hooks/useProducts';
import type { Product } from '@/types/products';

export const ProductsList = () => {
  const router = useRouter();
  const { data: products, isLoading } = useProducts();
  const { mutate: deleteProduct } = useDeleteProduct();

  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [globalFilter, setGlobalFilter] = useState('');

  const columns = useMemo<ColumnDef<Product>[]>(
    () => [
      {
        id: 'name',
        accessorKey: 'name',
        header: 'Название',
        cell: ({ row }) => (
          <div>
            <div className="font-medium text-gray-900 dark:text-gray-100">
              {row.original.name}
            </div>
            {row.original.sku && (
              <div className="text-sm text-gray-500">
                SKU: {row.original.sku}
              </div>
            )}
          </div>
        ),
      },
      {
        id: 'category',
        accessorFn: (row) => row.category?.name,
        header: 'Категорія',
        cell: ({ row }) =>
          row.original.category?.name ? (
            <Tag className="bg-blue-100 dark:bg-blue-500/20 border-blue-200 dark:border-blue-500/20 text-blue-600 dark:text-blue-400">
              {row.original.category.name}
            </Tag>
          ) : (
            <span className="text-gray-400">—</span>
          ),
      },
      {
        id: 'variants',
        header: 'Варианты',
        cell: ({ row }) => (
          <div className="text-sm">
            {row.original.variants?.length || 0} вариант(ов)
          </div>
        ),
      },
      {
        id: 'price',
        header: 'Ціна',
        cell: ({ row }) => {
          const firstVariant = row.original.variants?.[0];
          return firstVariant ? (
            <div className="font-medium">
              {firstVariant.price.toLocaleString('uk-UA')} ₴
            </div>
          ) : (
            '-'
          );
        },
      },
      {
        id: 'stock',
        header: 'Остаток',
        cell: ({ row }) => {
          const totalStock = row.original.variants?.reduce(
            (sum, v) => sum + v.stock,
            0
          );
          return (
            <div
              className={`font-medium ${
                (totalStock || 0) > 0 ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {totalStock || 0}
            </div>
          );
        },
      },
      {
        id: 'status',
        accessorKey: 'isActive',
        header: 'Статус',
        cell: ({ row }) => (
          <Tag
            className={
              row.original.isActive
                ? 'bg-emerald-100 dark:bg-emerald-500/20 border-emerald-200 dark:border-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                : 'bg-gray-100 dark:bg-gray-500/20 border-gray-200 dark:border-gray-500/20 text-gray-600 dark:text-gray-400'
            }
          >
            <span className="capitalize font-semibold">
              {row.original.isActive ? 'Активний' : 'Неактивний'}
            </span>
          </Tag>
        ),
      },
      {
        id: 'actions',
        header: 'Действия',
        cell: ({ row }) => (
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="plain"
              icon={<TbEdit />}
              onClick={() => router.push(`/products/${row.original.id}`)}
            />
            <Button
              size="sm"
              variant="plain"
              className="text-red-600 hover:text-red-700"
              icon={<TbTrash />}
              onClick={() => {
                if (confirm('Вы уверены, что хотите удалить этот товар?')) {
                  deleteProduct(row.original.id);
                }
              }}
            />
          </div>
        ),
      },
    ],
    [router, deleteProduct]
  );

  const table = useReactTable({
    data: products || [],
    columns,
    state: {
      sorting,
      columnFilters,
      globalFilter,
    },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: {
        pageSize: 10,
      },
    },
  });

  if (isLoading) {
    return <Loading loading />;
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Товары
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Управление каталогом товаров
          </p>
        </div>
        <Button icon={<TbPlus />} onClick={() => router.push('/products/new')}>
          Добавить товар
        </Button>
      </div>

      {/* Search */}
      <Card>
        <div className="p-4">
          <Input
            size="sm"
            placeholder="Поиск по названию, SKU..."
            prefix={<TbSearch />}
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
          />
        </div>
      </Card>

      {/* Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              {table.getHeaderGroups().map((headerGroup) => (
                <tr
                  key={headerGroup.id}
                  className="border-b border-gray-200 dark:border-gray-700"
                >
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300"
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50"
                >
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-4 py-3">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 dark:border-gray-700">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Показано {table.getRowModel().rows.length} из{' '}
            {table.getPrePaginationRowModel().rows.length} записей
          </div>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="plain"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              Назад
            </Button>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Страница {table.getState().pagination.pageIndex + 1} из{' '}
              {table.getPageCount()}
            </span>
            <Button
              size="sm"
              variant="plain"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              Вперед
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};
