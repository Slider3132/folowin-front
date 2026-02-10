import Link from 'next/link';
import { TbChevronRight } from 'react-icons/tb';
import classNames from 'classnames';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

const Breadcrumb = ({ items, className }: BreadcrumbProps) => {
  return (
    <nav className={classNames('flex items-center text-sm text-gray-500 mb-4', className)}>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        
        return (
          <div key={index} className="flex items-center">
            {index > 0 && <TbChevronRight className="mx-2 text-gray-400" />}
            {item.href && !isLast ? (
              <Link href={item.href} className="hover:text-primary-600 transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className={classNames({ 'font-semibold text-gray-900 dark:text-gray-100': isLast })}>
                {item.label}
              </span>
            )}
          </div>
        );
      })}
    </nav>
  );
};

export default Breadcrumb;
