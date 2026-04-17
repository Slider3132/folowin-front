import { Card } from '@/shared/components/ui';
import type { FormSectionBaseProps } from './types';

type TagsSectionProps = FormSectionBaseProps;

const defaultOptions = [
  { value: 'frequentShoppers', label: 'Frequent Shoppers' },
  { value: 'inactiveCustomers', label: 'Inactive' },
  { value: 'newCustomers', label: 'New' },
];

const TagsSection = ({ control }: TagsSectionProps) => {
  return (
    <Card>
      <h4 className="mb-2">Customer Tags</h4>
      <div className="mt-6"></div>
    </Card>
  );
};

export default TagsSection;
