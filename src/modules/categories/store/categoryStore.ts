import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { CategoryViewType, CategoryQueryParams } from '../types';
import type { ExpandedState, Updater } from '@tanstack/react-table';

interface CategoriesState {
    page: number;
    limit: number;
    search: string;
    sortBy: CategoryQueryParams['sortBy'];
    order: 'ASC' | 'DESC';
    expanded: ExpandedState;
}

interface CategoriesActions {
    setPage: (page: number) => void;
    setLimit: (limit: number) => void;
    setSearch: (search: string) => void;
    setSort: (sortBy: CategoryQueryParams['sortBy'], order: 'ASC' | 'DESC') => void;
    setExpanded: (updaterOrValue: Updater<ExpandedState>) => void;
    setParams: (params: Partial<CategoriesState>) => void;
    reset: () => void;
}

const DEFAULT_STATE: CategoriesState = {
    page: 1,
    limit: 10,
    search: '',
    sortBy: 'order',
    order: 'ASC',
    expanded: {},
};

export const useCategoryStore = create<CategoriesState & CategoriesActions>()(
    persist(
        (set) => ({
            ...DEFAULT_STATE,

            setPage: (page) => set({ page }),
            setLimit: (limit) => set({ limit, page: 1 }),
            setSearch: (search) => set({ search, page: 1 }),
            setSort: (sortBy, order) => set({ sortBy, order }),
            setExpanded: (updaterOrValue) => set((state) => ({
                expanded: typeof updaterOrValue === 'function' ? updaterOrValue(state.expanded) : updaterOrValue
            })),
            setParams: (params) => set((state) => ({ ...state, ...params })),
            reset: () => set(DEFAULT_STATE),
        }),
        {
            name: 'categories-page-state',
            storage: createJSONStorage(() => sessionStorage), 
            skipHydration: true,
        }
    )
);
