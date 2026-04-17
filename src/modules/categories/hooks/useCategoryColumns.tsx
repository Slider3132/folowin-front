import { useMemo, useCallback } from 'react';
import { Tag, Switcher } from '$components/ui';
import { TbFolder, TbFolderOpen } from 'react-icons/tb';
import type { ColumnDef } from '@tanstack/react-table';
import type { Category } from '../types';
import CategoryActions from '../CategoriesList/components/CategoryActions';
import { useCategoryStore } from '../store/categoryStore';

// Helper for highlighting text
const HighlightedText = ({ text, search }: { text: string; search: string }) => {
  if (!search) return <span>{text}</span>;
  
  const parts = text.split(new RegExp(`(${search})`, 'gi'));
  return (
    <span>
      {parts.map((part, i) => 
        part.toLowerCase() === search.toLowerCase() ? (
          <mark key={i} className="bg-yellow-200 dark:bg-yellow-800 rounded px-0.5">{part}</mark>
        ) : (
          part
        )
      )}
    </span>
  );
};

// Component for Tree Name Cell
const TreeNameCell = ({ row }: { row: any }) => {
  const category = row.original as Category;
  const search = useCategoryStore((state) => state.search);
  
  const icon = category.icon ? (
    <span className="text-xl">{category.icon}</span>
  ) : (
    row.getIsExpanded() ? <TbFolderOpen className="text-xl text-primary-600 dark:text-primary-400" /> : <TbFolder className="text-xl text-primary-600 dark:text-primary-400" />
  );

  return (
    <div className="flex items-center gap-2">
      {icon}
      <div className="flex flex-col min-w-0">
        <span className="font-semibold text-gray-900 dark:text-gray-100 truncate">
          <HighlightedText text={category.name} search={search} />
        </span>
        {category.description && (
          <span className="text-xs text-gray-500 truncate">
            <HighlightedText text={category.description} search={search} />
          </span>
        )}
      </div>
      {!category.isActive && (
        <Tag className="bg-gray-100 text-gray-500 border-gray-200 text-xs py-0.5 px-2">
          Inactive
        </Tag>
      )}
    </div>
  );
};

interface UseCategoryColumnsProps {
  t: (key: string, values?: any) => string;
  onEdit: (category: Category) => void;
  onDelete: (category: Category) => void;
  onStatusChange: (id: string, isActive: boolean) => void;
}

export const useCategoryColumns = ({
  t,
  onEdit,
  onDelete,
  onStatusChange,
}: UseCategoryColumnsProps) => {
  return useMemo<ColumnDef<Category>[]>(() => {
    return [
      {
        header: t('columns.name'),
        accessorKey: 'name',
        cell: (props) => <TreeNameCell row={props.row} />,
        size: 400,
      },
      {
        header: t('columns.slug'),
        accessorKey: 'slug',
        cell: ({ getValue }) => {
            const slug = getValue() as string;
            return (
              <code className="text-sm bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
                {slug}
              </code>
            );
        },
        size: 200,
      },
      {
        header: t('columns.products'),
        accessorKey: 'productsCount',
        cell: ({ getValue }) => {
          const count = getValue() as number | undefined;
          return (
            <div className="text-center">
               {count !== undefined && count !== null ? t('productsCount', { count }) : '—'}
            </div>
          );
        },
        size: 150,
      },
      {
        header: t('columns.status'),
        accessorKey: 'isActive',
        cell: ({ getValue, row }) => {
          const isActive = getValue() as boolean;
          return (
            <div className="flex justify-center">
              <Switcher 
                checked={isActive} 
                onChange={(checked) => onStatusChange(row.original.id, checked)} 
              />
            </div>
          );
        },
        size: 150,
      },
      {
        header: t('columns.actions'),
        id: 'actions',
        cell: ({ row }) => (
          <CategoryActions
            onEdit={() => onEdit(row.original)}
            onDelete={() => onDelete(row.original)}
          />
        ),
        size: 100,
      },
    ];
  }, [t, onEdit, onDelete, onStatusChange]);
};
