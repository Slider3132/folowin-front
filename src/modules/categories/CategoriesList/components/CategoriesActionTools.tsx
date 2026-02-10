'use client';

import { Button } from '$components/ui';
import { TbPlus } from 'react-icons/tb';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';

const CategoriesActionTools = () => {
  const router = useRouter();
  const t = useTranslations('categories.list');

  return (
    <div className="flex flex-col md:flex-row gap-3">
      <Button
        variant="solid"
        size="sm"
        icon={<TbPlus className="text-xl" />}
        onClick={() => router.push('/categories/new')}
      />
    </div>
  );
};

export default CategoriesActionTools;
