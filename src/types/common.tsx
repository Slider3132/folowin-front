import type { CSSProperties, ReactNode } from 'react';

export interface CommonProps {
  id?: string;
  className?: string;
  children?: ReactNode;
  style?: CSSProperties;
}

export type WithProps = CommonProps;

export declare namespace TypeAttributes {
  type Size = 'lg' | 'md' | 'sm' | 'xs';
  type Shape = 'round' | 'circle' | 'none';
  type Status = 'success' | 'warning' | 'danger' | 'info';
  type FormLayout = 'horizontal' | 'vertical' | 'inline';
  type ControlSize = 'lg' | 'md' | 'sm';
  type Direction = 'ltr' | 'rtl';
}

export type StepStatus = 'complete' | 'pending' | 'in-progress' | 'error';

export type FirstDayOfWeek = 'sunday' | 'monday';

export type NotificationPlacement =
  | 'top-start'
  | 'top-center'
  | 'top-end'
  | 'bottom-start'
  | 'bottom-center'
  | 'bottom-end';

export type TableQueries = {
  total?: number;
  pageIndex?: string;
  pageSize?: string;
  query?: string;
  order?: 'asc' | 'desc' | '';
  sortKey?: string | number;
};

export type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};
