import { useQuery, useMutation, useQueryClient, keepPreviousData } from '@tanstack/react-query';
import { categoriesService } from '../services/categories.service';
import { mediaService } from '../services/media.service';
import type {
  Category,
  CategoryQueryParams,
  CreateCategoryRequest,
  UpdateCategoryRequest,
} from '../types';
import type { PaginatedResponse } from '@/types/common/pagination';


const categoryKeys = {
  all: ['categories'] as const,
  lists: () => [...categoryKeys.all, 'list'] as const,
  list: (params: CategoryQueryParams) => [...categoryKeys.lists(), params] as const,
  tree: () => [...categoryKeys.all, 'tree'] as const,
};

export const useCategoryTree = (params?: CategoryQueryParams) => {
  return useQuery({
    queryKey: [...categoryKeys.tree(), params],
    queryFn: async (): Promise<PaginatedResponse<Category>> => {
      const result = await categoriesService.getTreeCascade(params);
      return result;
    },
    placeholderData: keepPreviousData,
  });
};

export const useCategories = (params: CategoryQueryParams) => {
  return useQuery({
    queryKey: categoryKeys.list(params),
    queryFn: () => categoriesService.getList(params),
    placeholderData: keepPreviousData,
  });
};

export const useCategory = (id: string) => {
  return useQuery({
    queryKey: [...categoryKeys.all, id],
    queryFn: () => categoriesService.getById(id),
    enabled: !!id,
  });
};

export const useCreateCategory = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: CreateCategoryRequest) => categoriesService.create(data),
    onSuccess: () => {
      return queryClient.invalidateQueries({ queryKey: categoryKeys.all, refetchType: 'all' });
    },
  });
};

export const useUpdateCategory = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateCategoryRequest }) =>
      categoriesService.update(id, data),
    onSuccess: () => {
      return queryClient.invalidateQueries({ queryKey: categoryKeys.all, refetchType: 'all' });
    },
  });
};

export const useDeleteCategory = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id: string) => categoriesService.delete(id),
    onSuccess: () => {
      return queryClient.invalidateQueries({ queryKey: categoryKeys.all, refetchType: 'all' });
    },
  });
};

export const useUploadCategoryImage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ categoryId, file }: { categoryId: string; file: File }) =>
      mediaService.uploadCategoryImage(categoryId, file),
    onSuccess: () => {
      return queryClient.invalidateQueries({ queryKey: categoryKeys.all, refetchType: 'all' });
    },
  });
};
