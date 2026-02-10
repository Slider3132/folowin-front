import { Tooltip } from '$components/ui';
import { TbEdit, TbTrash } from 'react-icons/tb';
import { useTranslations } from 'next-intl';

interface CategoryActionsProps {
  onEdit: () => void;
  onDelete: () => void;
  className?: string;
}

const CategoryActions = ({ onEdit, onDelete, className }: CategoryActionsProps) => {
  const t = useTranslations('categories.list.actions');

  return (
    <div className={`flex items-center justify-end gap-3 ${className || ''}`}>
      <Tooltip title={t('edit')}>
        <div
          className="text-xl cursor-pointer select-none font-semibold text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
          role="button"
          onClick={(e) => {
            e.stopPropagation();
            onEdit();
          }}
        >
          <TbEdit />
        </div>
      </Tooltip>
      <Tooltip title={t('delete')}>
        <div
          className="text-xl cursor-pointer select-none font-semibold text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
          role="button"
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
        >
          <TbTrash />
        </div>
      </Tooltip>
    </div>
  );
};

export default CategoryActions;
