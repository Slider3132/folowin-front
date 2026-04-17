import { Button, Tag, Tooltip } from '$components/ui';
import type { Product, ProductVariant } from '@/types/products';
import { ColumnDef } from '@tanstack/react-table';
import { useMemo } from 'react';
import { TbCopy, TbEdit, TbTrash } from 'react-icons/tb';
import { useProductStore } from '../store/productStore';

// Helper for highlighting text
const HighlightedText = ({ text, search }: { text: string; search: string }) => {
  if (!search || !text) return <span>{text}</span>;
  
  const parts = text.split(new RegExp(`(${search})`, 'gi'));
  return (
    <span>
      {parts.map((part, i) => 
        part.toLowerCase() === search.toLowerCase() ? (
          <mark key={i} className="bg-yellow-200 dark:bg-yellow-800 rounded px-0.5 text-inherit">{part}</mark>
        ) : (
          part
        )
      )}
    </span>
  );
};

// Type guard
function isProduct(item: Product | ProductVariant): item is Product {
  return 'variants' in item;
}

interface UseProductColumnsProps {
  t: (key: string, values?: any) => string;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export const useProductColumns = ({
  t,
  onEdit,
  onDelete,
}: UseProductColumnsProps) => {
  const search = useProductStore((state) => state.search);

  return useMemo<ColumnDef<Product | ProductVariant>[]>(() => [
    {
      id: 'thumbnail',
      header: t('columns.thumbnail'),
      size: 60,
      cell: ({ row }) => {
        if (!isProduct(row.original)) return null;
        const imageUrl = row.original.media?.[0]?.url;
        return (
          <div className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-700 overflow-hidden flex items-center justify-center">
            {imageUrl ? (
              <img 
                src={imageUrl} 
                alt={row.original.name} 
                className="w-full h-full object-cover"
              />
            ) : (
                <span className="text-xs text-gray-400">No img</span>
            )}
          </div>
        );
      },
    },
    {
      id: 'name',
      accessorKey: 'name',
      header: t('columns.name'),
      cell: ({ row }) => (
        <div className="flex flex-col gap-1">
          <div className="font-medium text-gray-900 dark:text-gray-100">
            <HighlightedText text={row.original.name} search={search} />
          </div>
          {row.original.sku && (
            <div className="flex items-center gap-1 text-xs text-gray-500 group cursor-pointer" 
                 onClick={() => {
                   navigator.clipboard.writeText(row.original.sku || '');
                   // Optional: Toast notification here
                 }}
                 title={t('actions.copySku')}
            >
              <span>SKU: <HighlightedText text={row.original.sku} search={search} /></span>
              <TbCopy className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          )}
        </div>
      ),
    },
    {
      id: 'category',
      header: t('columns.category'),
      cell: ({ row }) =>
        isProduct(row.original) && row.original.category?.name ? (
          <Tag className="bg-blue-100 dark:bg-blue-500/20 border-blue-200 dark:border-blue-500/20 text-blue-600 dark:text-blue-400">
            {row.original.category.name}
          </Tag>
        ) : (
          !isProduct(row.original) ? null : <span className="text-gray-400">—</span>
        ),
    },
    {
      id: 'price',
      header: t('columns.price'),
      cell: ({ row }) => {
        if (!isProduct(row.original)) {
             return (
              <div className="font-medium">
                {row.original.price.toLocaleString('uk-UA')} ₴
              </div>
             )
        }
        const firstVariant = row.original.variants?.[0];
        // Display range if multiple variants have different prices, or just starting from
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
      header: t('columns.stock'),
      cell: ({ row }) => {
        let stock = 0;
        let unit = '';
        
        if (!isProduct(row.original)) {
             stock = row.original.stock || 0;
             unit = row.original.unit || '';
        } else {
             stock = row.original.variants?.reduce(
              (sum, v) => sum + (v.stock || 0),
              0
            ) || 0;
            unit = row.original.variants?.[0]?.unit || '';
        }

        let colorClass = 'bg-gray-100 text-gray-600';
        if (stock === 0) colorClass = 'bg-red-100 text-red-600';
        else if (stock < 10) colorClass = 'bg-orange-100 text-orange-600';
        else colorClass = 'bg-green-100 text-green-600';

        return (
             <div className="flex items-center gap-2">
                <div className={`px-2 py-0.5 rounded text-xs font-semibold ${colorClass}`}>
                    {stock} {unit}
                </div>
                {/* Optional Progress Bar can go here */}
             </div>
        )
      },
    },
    {
      id: 'status',
      accessorKey: 'status',
      header: t('columns.status'),
      cell: ({ row }) => {
        if (!isProduct(row.original)) return null;
        
        const statusColors: Record<string, string> = {
          DRAFT: 'bg-gray-100 text-gray-600',
          ACTIVE: 'bg-green-100 text-green-600',
          ARCHIVED: 'bg-red-100 text-red-600',
          HIDDEN: 'bg-yellow-100 text-yellow-600',
        };

        return (
          <Tag className={statusColors[row.original.status] || 'bg-gray-100'}>
             {t(`status.${row.original.status}`)}
          </Tag>
        );
      },
    },
    {
      id: 'availability',
      accessorKey: 'availability',
      header: t('columns.availability'),
      cell: ({ row }) => {
        if (!isProduct(row.original)) return null;

        const availabilityColors: Record<string, string> = {
            IN_STOCK: 'bg-green-100 text-green-600',
            OUT_OF_STOCK: 'bg-red-100 text-red-600',
            PRE_ORDER: 'bg-blue-100 text-blue-600',
            ON_DEMAND: 'bg-purple-100 text-purple-600',
        };

        return (
            <Tag className={availabilityColors[row.original.availability] || 'bg-gray-100'}>
                {t(`availability.${row.original.availability}`)}
            </Tag>
        )
      }
    },
    {
      id: 'actions',
      header: t('columns.actions'),
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          {isProduct(row.original) && (
             <>
              <Tooltip title={t('actions.edit')}>
                <Button
                  size="sm"
                  variant="plain"
                  icon={<TbEdit />}
                  onClick={() => onEdit(row.original as Product)}
                />
              </Tooltip>
              <Tooltip title={t('actions.delete')}>
                <Button
                  size="sm"
                  variant="plain"
                  className="text-red-600 hover:text-red-700"
                  icon={<TbTrash />}
                  onClick={() => onDelete(row.original as Product)}
                />
              </Tooltip>
             </>
          )}
        </div>
      ),
    },
  ], [t, search, onEdit, onDelete]);
};
