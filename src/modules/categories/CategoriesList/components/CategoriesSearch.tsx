'use client';

import { useState } from 'react';
import { Input } from '$components/ui';
import { TbSearch } from 'react-icons/tb';
import { useTranslations } from 'next-intl';
import type { ChangeEvent } from 'react';

interface CategoriesSearchProps {
  onInputChange?: (value: string) => void;
  value?: string;
}

const CategoriesSearch = ({ onInputChange, value }: CategoriesSearchProps) => {
  const t = useTranslations('categories.list');

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    onInputChange?.(newValue);
  };

  return (
    <Input
      className="w-full"
      size="sm"
      placeholder={t('searchPlaceholder')}
      suffix={<TbSearch className="text-lg" />}
      value={value}
      onChange={handleInputChange}
    />
  );
};

export default CategoriesSearch;
