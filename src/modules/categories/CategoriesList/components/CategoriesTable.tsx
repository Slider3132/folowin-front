'use client';

import { ConfirmDialog, TreeTable } from '$components/shared';
import type { OnSortParam } from '$components/shared/DataTable';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useCategoryTree, useDeleteCategory, useUpdateCategory } from '../../hooks/useCategories';
import { useCategoryColumns } from '../../hooks/useCategoryColumns';
import { useCategoryStore } from '../../store/categoryStore';
import type { Category, CategoryQueryParams } from '../../types';

const CategoriesTable = () => { 
  const router = useRouter();
  const t = useTranslations('categories.list');
  const tMessages = useTranslations('categories.messages');

  const page = useCategoryStore((state) => state.page);
  const pageSize = useCategoryStore((state) => state.limit);
  const search = useCategoryStore((state) => state.search);
  const sortBy = useCategoryStore((state) => state.sortBy);
  const sortOrder = useCategoryStore((state) => state.order);
  
  const setPage = useCategoryStore((state) => state.setPage);
  const setPageSize = useCategoryStore((state) => state.setLimit);
  const setSort = useCategoryStore((state) => state.setSort);
  const expanded = useCategoryStore((state) => state.expanded);
  const setExpanded = useCategoryStore((state) => state.setExpanded);

  const [deleteId, setDeleteId] = useState<string | null>(null);

  const queryParams: CategoryQueryParams = {
    page,
    limit: pageSize,
    search: search || undefined,
    sortBy: sortBy || undefined,
    order: sortOrder || undefined,
  };

  const { data, isLoading } = useCategoryTree(queryParams);
  const { mutate: deleteCategory, isPending: isDeleting } = useDeleteCategory();
  const { mutate: updateCategory } = useUpdateCategory();

  const handleEdit = useCallback(
    (category: Category) => {
      router.push(`/categories/${category.id}`);
    },
    [router],
  );

  const handleDelete = useCallback((category: Category) => {
    setDeleteId(category.id);
  }, []);

  const handleConfirmDelete = useCallback(() => {
    if (deleteId) {
      deleteCategory(deleteId, {
        onSuccess: () => setDeleteId(null),
      });
    }
  }, [deleteId, deleteCategory]);

  const handleCancel = useCallback(() => {
    setDeleteId(null);
  }, []);

  const handleStatusChange = useCallback((id: string, isActive: boolean) => {
    updateCategory({ id, data: { isActive } });
  }, [updateCategory]);

  const columns = useCategoryColumns({
    t,
    onEdit: handleEdit,
    onDelete: handleDelete,
    onStatusChange: handleStatusChange,
  });

  const handlePaginationChange = useCallback((newPage: number) => {
    setPage(newPage);
  }, [setPage]);

  const handleSelectChange = useCallback((value: number) => {
    setPageSize(value);
  }, [setPageSize]);

  const handleSort = useCallback((sort: OnSortParam) => {
    const key = sort.key as 'name' | 'createdAt' | 'updatedAt' | 'order' | '';
    if (key) {
        setSort(key, sort.order === 'asc' ? 'ASC' : 'DESC');
    }
  }, [setSort]);

  const prevSearchRef = useRef(search);
  const preSearchExpandedRef = useRef(expanded);

  useEffect(() => {
    if (!prevSearchRef.current && search) {
      preSearchExpandedRef.current = expanded;
      // When searching, we want to expand everything to show matches.
      // Since it's server-side filtering, "everything" is exactly what we want.
      setExpanded(true);
    } 
    else if (prevSearchRef.current && !search) {
      // Revert to original state when search is cleared
      setExpanded(preSearchExpandedRef.current);
    }
    
    prevSearchRef.current = search;
  }, [search, setExpanded]);

  return (
    <>
      <div className="h-full">
        <TreeTable
          getRowId={(row: Category) => row.id}
          overflow={false}
          columns={columns}
          data={data?.data || []}
          loading={isLoading}
          noData={!data || data.data.length === 0}
          noDataText={t('empty')}
          pagingData={{
            total: data?.meta?.itemCount || 0,
            pageIndex: page,
            pageSize: pageSize,
          }}
          onPaginationChange={handlePaginationChange}
          onSelectChange={handleSelectChange}
          onSort={handleSort}
          expanded={expanded}
          onExpandedChange={setExpanded}
        />
      </div>
      <ConfirmDialog
        isOpen={!!deleteId}
        type="danger"
        title={tMessages('deleteConfirm')}
        onClose={handleCancel}
        onRequestClose={handleCancel}
        onCancel={handleCancel}
        onConfirm={handleConfirmDelete}
        confirmButtonProps={{ loading: isDeleting }}
      >
        <p>{tMessages('deleteConfirm')}</p>
      </ConfirmDialog>
    </>
  );
};

export default CategoriesTable;
