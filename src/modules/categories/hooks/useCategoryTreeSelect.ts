import { useCallback, useRef } from 'react';
import { categoriesService } from '../services/categories.service';
import type { Category } from '../types';
import type { TreeOptionData } from '$components/ui/AsyncTreeSelect';

export const useCategoryTreeSelect = (currentCategoryId?: string) => {
  // Simple in-memory cache for children to avoid re-fetching within session
  const childrenCache = useRef<Map<string, TreeOptionData[]>>(new Map());

  const loadRoots = useCallback(async (params: { page: number; search: string }) => {
    try {
      const res = await categoriesService.getList({
        search: params.search,
        page: params.page,
        limit: 20,
        // Fetch roots only when not searching; search returns flat list matching query
        parentId: params.search ? undefined : 'null', 
      });
      
      const options = res.data
        .filter((c: Category) => c.id !== currentCategoryId)
        .map((c: Category) => ({
          value: c.id,
          label: c.name,
          depth: 0,
          hasChildren: (c.children?.length || 0) > 0
        }));
      
      return {
        options,
        hasMore: params.page < res.meta.pageCount
      };
    } catch (e) {
      console.error("Failed to load root categories", e);
      return { options: [], hasMore: false };
    }
  }, [currentCategoryId]);

  const loadChildren = useCallback(async (parentId: string) => {
    if (childrenCache.current.has(parentId)) {
      return childrenCache.current.get(parentId)!;
    }

    try {
      const children = await categoriesService.getChildren(parentId);
      
      const options = children
        .filter((c: Category) => c.id !== currentCategoryId)
        .map((c: Category) => ({
          value: c.id,
          label: c.name,
          depth: 0, // Depth adjusted by component
          hasChildren: (c.children?.length || 0) > 0
        }));

      childrenCache.current.set(parentId, options);
      return options;
    } catch (e) {
      console.error(`Failed to load children for parent ${parentId}`, e);
      return [];
    }
  }, [currentCategoryId]);

  const loadCategoryPath = useCallback(async (categoryId: string) => {
    try {
      const response = await categoriesService.getCategoryPath(categoryId);
      return response.map((cat: Category, index: number) => ({
        value: cat.id,
        label: cat.name,
        depth: index,
        hasChildren: (cat.children?.length || 0) > 0
      }));
    } catch (e) {
      console.error('Failed to load category path:', e);
      return [];
    }
  }, []);

  return {
    loadRoots,
    loadChildren,
    loadCategoryPath
  };
};
