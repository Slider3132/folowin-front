import type { ExpandedState } from '@tanstack/react-table';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface ProductsState {
    page: number;
    limit: number;
    search: string;
    status: string;
    availability: string;
    categoryId: string;
    sortBy: string;
    order: 'ASC' | 'DESC';
    expanded: ExpandedState;
}

interface ProductsActions {
    setPage: (page: number) => void;
    setLimit: (limit: number) => void;
    setSearch: (search: string) => void;
    setFilter: (key: 'status' | 'availability' | 'categoryId', value: string) => void;
    setSort: (sortBy: string, order: 'ASC' | 'DESC') => void;
    setExpanded: (expanded: ExpandedState | ((prev: ExpandedState) => ExpandedState)) => void;
    reset: () => void;
}

const DEFAULT_STATE: ProductsState = {
    page: 1,
    limit: 10,
    search: '',
    status: '',
    availability: '',
    categoryId: '',
    sortBy: 'createdAt',
    order: 'DESC',
    expanded: {},
};

export const useProductStore = create<ProductsState & ProductsActions>()(
    persist(
        (set) => ({
            ...DEFAULT_STATE,

            setPage: (page) => set({ page }),
            setLimit: (limit) => set({ limit, page: 1 }),
            setSearch: (search) => set({ search, page: 1 }),
            setFilter: (key, value) => set({ [key]: value, page: 1 }),
            setSort: (sortBy, order) => set({ sortBy, order }),
            setExpanded: (updaterOrValue) => set((state) => ({
                expanded: typeof updaterOrValue === 'function' 
                    ? (updaterOrValue as (prev: ExpandedState) => ExpandedState)(state.expanded) 
                    : updaterOrValue
            })),
            reset: () => set(DEFAULT_STATE),
        }),
        {
            name: 'products-page-state',
            storage: createJSONStorage(() => sessionStorage), 
            skipHydration: true,
        }
    )
);
