'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { AdaptiveCard, Container } from '$components/shared';
import CategoriesActionTools from './components/CategoriesActionTools';
import CategoriesSearch from './components/CategoriesSearch';
import CategoriesTable from './components/CategoriesTable';
import { useCategoryStore } from '../store/categoryStore';
import { useDebounceValue } from '$hooks';
import useTheme from '$hooks/useTheme';

const CategoriesListPage = () => {
  const t = useTranslations('categories.list');
  const search = useCategoryStore((state) => state.search);
  const setSearch = useCategoryStore((state) => state.setSearch);
  
  const [searchValue, setSearchValue] = useState(search);
  const debouncedSearch = useDebounceValue(searchValue, 500);
  
  const sideNavCollapse = useTheme((state) => state.layout.sideNavCollapse);

  // Sync debounced search with Store
  useEffect(() => {
    // Only update if different to avoid loops
    if (debouncedSearch !== search) {
      setSearch(debouncedSearch);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, setSearch]);

  // Sync local input with Store (e.g. on navigation or reset)
  useEffect(() => {
    setSearchValue(search);
  }, [search]);
console.log(sideNavCollapse)
  if (!sideNavCollapse) {
    return (
      <div className="w-full px-4 h-[calc(100vh-120px)]">
        <AdaptiveCard className="h-full" bodyClass="h-full flex flex-col p-4 gap-4">
          <div className="flex flex-col gap-4 shrink-0">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="order-1">{t('title')}</h3>
              <div className="order-3 md:order-2 w-full md:w-auto md:flex-1 md:px-8 flex justify-center md:justify-start">
                 <div className="w-full">
                   <CategoriesSearch value={searchValue} onInputChange={setSearchValue} />
                 </div>
              </div>
              <div className="order-2 md:order-3 shrink-0">
                <CategoriesActionTools />
              </div>
            </div>
          </div>
          <div className="flex-1 min-h-0">
              <CategoriesTable />
          </div>
        </AdaptiveCard>
      </div>
    );
  }

  return (
    <Container className="h-[calc(100vh-120px)]">
      <AdaptiveCard className="h-full" bodyClass="h-full flex flex-col p-4 gap-4">
        <div className="flex flex-col gap-4 shrink-0">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="order-1">{t('title')}</h3>
            <div className="order-3 md:order-2 w-full md:w-auto md:flex-1 md:px-8 flex justify-center md:justify-start">
               <div className="w-full">
                 <CategoriesSearch value={searchValue} onInputChange={setSearchValue} />
               </div>
            </div>
            <div className="order-2 md:order-3 shrink-0">
              <CategoriesActionTools />
            </div>
          </div>
        </div>
        <div className="flex-1 min-h-0">
            <CategoriesTable />
        </div>
      </AdaptiveCard>
    </Container>
  );
};

export default CategoriesListPage;
