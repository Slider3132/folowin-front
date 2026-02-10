'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';

import { useCategoryTree, useDeleteCategory } from '../../hooks/useCategories';
import { ConfirmDialog } from '$components/shared';
import { useTranslations } from 'next-intl';
import type { Category } from '../../types';
import TreeTable from '$components/shared/TreeTable';
import { useCategoryState } from '../../hooks/useCategoryState';
import { useCategoryColumns } from '../../hooks/useCategoryColumns';
import { CategoryViewType } from '../../types';

const CategoriesTreeView = () => {
  const router = useRouter();
  const t = useTranslations('categories.list');
  const tMessages = useTranslations('categories.messages');

  const {
     page,
     pageSize,
     search,
     sortBy,
     sortOrder,
     setPage,
     setPageSize,
     setSort,
   } = useCategoryState();

  const [deleteId, setDeleteId] = useState<string | null>(null);

  const queryParams = useMemo(() => ({
    page: page,
    limit: pageSize,
    search: search || undefined,
    sortBy: sortBy as any,
    order: sortOrder || 'ASC',
  }), [search, sortBy, sortOrder, page, pageSize]);

  const { data: treeData, isLoading } = useCategoryTree(queryParams);
  const { mutate: deleteCategory, isPending: isDeleting } = useDeleteCategory();

  const handleEdit = (category: Category) => {
    router.push(`/categories/${category.id}`);
  };

  const handleDelete = (category: Category) => {
    setDeleteId(category.id);
  };

  const handleConfirmDelete = () => {
    if (deleteId) {
      deleteCategory(deleteId, {
        onSuccess: () => setDeleteId(null),
      });
    }
  };

  const handleCancelDelete = () => {
    setDeleteId(null);
  };

  const rootCategories = treeData?.data || [];
  const totalItems = treeData?.meta?.itemCount || 0;

  const columns = useCategoryColumns({
    view: CategoryViewType.TREE,
    t,
    onEdit: handleEdit,
    onDelete: handleDelete,
  });

  return (
    <>
      <TreeTable
        columns={columns}
        data={rootCategories}
        loading={isLoading}
        pagingData={{
            total: totalItems,
            pageIndex: page,
            pageSize: pageSize
        }}
        onPaginationChange={setPage}
        onSort={(sort) => {
            if (sort.key) {
               setSort(sort.key as string, sort.order === 'asc' ? 'ASC' : 'DESC');
            }
        }}
        pageSizes={[10, 25, 50, 100]}
        onSelectChange={(val) => {
            setPageSize(val);
        }}
      />

       <ConfirmDialog
        isOpen={!!deleteId}
        type="danger"
        title={tMessages('deleteConfirm')}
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

export default CategoriesTreeView;
