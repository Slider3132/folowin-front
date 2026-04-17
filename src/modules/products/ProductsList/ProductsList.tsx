'use client';

import { AdaptiveCard, ConfirmDialog, Container, TreeTable } from '$components/shared';
import type { OnSortParam } from '$components/shared/DataTable';
import { Button, Input } from '$components/ui';
import Select from '$components/ui/Select';
import useTheme from '$hooks/useTheme';
import { useCategories } from '@/modules/categories/hooks/useCategories';
import useDebounceValue from '@/shared/hooks/useDebounceValue';
import { AvailabilityStatus, Product, ProductStatus, ProductVariant } from '@/types/products';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { TbPlus, TbSearch } from 'react-icons/tb';
import { useProductColumns } from '../hooks/useProductColumns';
import { useDeleteProduct, useProducts, useUpdateProduct } from '../hooks/useProducts';
import { useProductStore } from '../store/productStore';

export const ProductsList = () => {
  const router = useRouter();
  const t = useTranslations('products.list');
  const tMessages = useTranslations('products.messages');

  // Store state
  const page = useProductStore((state) => state.page);
  const pageSize = useProductStore((state) => state.limit);
  const search = useProductStore((state) => state.search);
  const status = useProductStore((state) => state.status);
  const availability = useProductStore((state) => state.availability);
  const categoryId = useProductStore((state) => state.categoryId);
  const sortBy = useProductStore((state) => state.sortBy);
  const sortOrder = useProductStore((state) => state.order);
  const expanded = useProductStore((state) => state.expanded);

  // Store actions
  const setPage = useProductStore((state) => state.setPage);
  const setPageSize = useProductStore((state) => state.setLimit);
  const setSearch = useProductStore((state) => state.setSearch);
  const setFilter = useProductStore((state) => state.setFilter);
  const setSort = useProductStore((state) => state.setSort);
  const setExpanded = useProductStore((state) => state.setExpanded);
  
  const sideNavCollapse = useTheme((state) => state.layout.sideNavCollapse);

  // Local state for search input to allow debouncing
  const [searchTerm, setSearchTerm] = useState(search);
  const debouncedSearch = useDebounceValue(searchTerm, 500);

  // Sync debounced search with store
  useEffect(() => {
    // Only update if changed to avoid loops
    if (debouncedSearch !== search) {
      setSearch(debouncedSearch);
    }
  }, [debouncedSearch, search, setSearch]);

  // Fetch categories for filter
  const { data: categoriesData } = useCategories({ limit: 100, page: 1 });
  const categoriesOptions = categoriesData?.data?.map(c => ({ label: c.name, value: c.id })) || [];

  const statusOptions = [
    { label: t('status.ALL'), value: '' }, // Need to handle empty string as 'All'
    ...Object.values(ProductStatus).map(s => ({ label: t(`status.${s}`), value: s }))
  ];

  const availabilityOptions = [
    { label: t('availability.ALL'), value: '' },
    ...Object.values(AvailabilityStatus).map(s => ({ label: t(`availability.${s}`), value: s }))
  ];

  // Data fetching
  const { data: productsData, isLoading } = useProducts({
    page,
    limit: pageSize,
    search: search || undefined,
    status: status || undefined,
    availability: availability || undefined,
    categoryId: categoryId || undefined,
  });

  const products = productsData?.data || [];
  const total = productsData?.total || 0;

  // Mutations
  const { mutate: deleteProduct, isPending: isDeleting } = useDeleteProduct();
  const { mutate: updateProduct } = useUpdateProduct();

  // Actions handlers
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleEdit = useCallback(
    (product: Product) => {
      router.push(`/products/${product.id}`);
    },
    [router]
  );

  const handleDelete = useCallback((product: Product) => {
    setDeleteId(product.id);
  }, []);

  const handleConfirmDelete = useCallback(() => {
    if (deleteId) {
      deleteProduct(deleteId, {
        onSuccess: () => setDeleteId(null),
      });
    }
  }, [deleteId, deleteProduct]);

  const handleCancelDelete = useCallback(() => {
    setDeleteId(null);
  }, []);

  // Columns
  const columns = useProductColumns({
    t,
    onEdit: handleEdit,
    onDelete: handleDelete,
  });

  // Table handlers
  const handlePaginationChange = useCallback((newPage: number) => {
    setPage(newPage);
  }, [setPage]);

  const handleSelectChange = useCallback((value: number) => {
    setPageSize(value);
  }, [setPageSize]);

  const handleSort = useCallback((sort: OnSortParam) => {
    const key = sort.key as string;
    if (key) {
        setSort(key, sort.order === 'asc' ? 'ASC' : 'DESC');
    }
  }, [setSort]);
  
  const content = (
    <AdaptiveCard className="h-full" bodyClass="h-full flex flex-col p-4 gap-4">
      <div className="flex flex-col gap-4 shrink-0">
        <div className="flex items-center justify-between">
          <h3 className="shrink-0">{t('title')}</h3>
          <Button 
            className="shrink-0"
            variant="solid"
            size="sm"
            icon={<TbPlus className="text-xl" />} 
            onClick={() => router.push('/products/new')}
          />
        </div>
        <div>
            <Input
                className="w-full"
                size="sm"
                placeholder={t('searchPlaceholder')}
                suffix={<TbSearch className="text-lg" />}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
        <div className="flex flex-wrap gap-4 justify-end">
              <div className="min-w-[150px]">
                  <Select<{ label: string; value: string }>
                      size="sm"
                      placeholder={t('status.title')}
                      options={statusOptions}
                      value={statusOptions.find(o => o.value === status)}
                      onChange={(option: { value: string } | null) => {
                          setFilter('status', option?.value || '');
                      }}
                      isClearable
                  />
              </div>
              <div className="min-w-[150px]">
                  <Select<{ label: string; value: string }>
                      size="sm"
                      placeholder={t('availability.title')}
                      options={availabilityOptions}
                      value={availabilityOptions.find(o => o.value === availability)}
                      onChange={(option: { value: string } | null) => {
                          setFilter('availability', option?.value || '');
                      }}
                      isClearable
                  />
              </div>
              <div className="min-w-[150px]">
                  <Select<{ label: string; value: string }>
                      size="sm"
                      placeholder={t('category.title')}
                      options={categoriesOptions}
                      value={categoriesOptions.find(o => o.value === categoryId)}
                      onChange={(option: { value: string } | null) => {
                           setFilter('categoryId', option?.value || '');
                      }}
                      isClearable
                  />
              </div>
        </div>
      </div>
      <div className="flex-1 min-h-0">
          <TreeTable
            getRowId={(row: Product | ProductVariant) => row.id}
            columns={columns}
            data={products}
            loading={isLoading}
            noData={!products.length}
            pagingData={{
              total,
              pageIndex: page,
              pageSize: pageSize,
            }}
            onPaginationChange={handlePaginationChange}
            onSelectChange={handleSelectChange}
            onSort={handleSort}
            expanded={expanded}
            onExpandedChange={setExpanded}
            getSubRows={(row: Product | ProductVariant) => (row as Product).variants}
          />
      </div>
    </AdaptiveCard>
  );

  return (
    <>
      {sideNavCollapse ? (
        <Container className="h-[calc(100vh-120px)]">
            {content}
        </Container>
      ) : (
        <div className="w-full px-4 h-[calc(100vh-120px)]">
            {content}
        </div>
      )}

      <ConfirmDialog
        isOpen={!!deleteId}
        type="danger"
        title={t('actions.delete')} 
        onClose={handleCancelDelete}
        onRequestClose={handleCancelDelete}
        onCancel={handleCancelDelete}
        onConfirm={handleConfirmDelete}
        confirmButtonProps={{ loading: isDeleting }}
      >
        <p>{tMessages('deleteConfirm')}</p>
      </ConfirmDialog>
    </>
  );
};
