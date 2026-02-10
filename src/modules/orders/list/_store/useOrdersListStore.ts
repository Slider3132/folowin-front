'use client';

import dayjs from 'dayjs';
import { create } from 'zustand';

export type OrdersListFilter = {
  date: [Date, Date];
  status: string; // TODO: align with backend statuses
  paymentMethod: string[];
  query?: string;
};

export type OrdersListState = {
  filter: OrdersListFilter;
  initialLoading: boolean;
};

export type OrdersListActions = {
  setFilter: (payload: Partial<OrdersListFilter>) => void;
  setInitialLoading: (payload: boolean) => void;
  reset: () => void;
};

const initialFilter: OrdersListFilter = {
  date: [dayjs().subtract(1, 'week').toDate(), new Date()],
  status: 'all',
  paymentMethod: [],
  query: '',
};

const initialState: OrdersListState = {
  filter: initialFilter,
  initialLoading: true,
};

export const useOrdersListStore = create<OrdersListState & OrdersListActions>(
  (set) => ({
    ...initialState,
    setFilter: (payload) =>
      set((state) => ({ filter: { ...state.filter, ...payload } })),
    setInitialLoading: (payload) => set(() => ({ initialLoading: payload })),
    reset: () => set(() => ({ ...initialState })),
  })
);
