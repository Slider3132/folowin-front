import { Tag } from '$components/ui';
import { useTranslations } from 'next-intl';

interface StatusBadgeProps {
  isActive: boolean;
  className?: string;
}

const StatusBadge = ({ isActive, className }: StatusBadgeProps) => {
  const t = useTranslations('categories.list.status');

  return (
    <div className={className}>
      <Tag
        className={
          isActive
            ? 'bg-emerald-100 dark:bg-emerald-500/20 border-emerald-200 dark:border-emerald-500/20 text-emerald-600 dark:text-emerald-400'
            : 'bg-gray-100 dark:bg-gray-500/20 border-gray-200 dark:border-gray-500/20 text-gray-600 dark:text-gray-400'
        }
      >
        <span className="capitalize font-semibold text-xs">
          {isActive ? t('active') : t('inactive')}
        </span>
      </Tag>
    </div>
  );
};

export default StatusBadge;
