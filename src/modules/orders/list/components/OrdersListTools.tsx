'use client';

import { DebouceInput } from '$components/shared';
import { Button } from '$components/ui';
import useAppendQueryParams from '$hooks/useAppendQueryParams';
import { OrdersListFilterDrawer } from '@modules/orders/list/components';
import Link from 'next/link';
import type { ChangeEvent } from 'react';
import { TbSearch } from 'react-icons/tb';

export const OrdersListTools = () => {
  const { onAppendQueryParams } = useAppendQueryParams();

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    onAppendQueryParams({ query: event.target.value });
  };

  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
      <DebouceInput
        placeholder="Search"
        suffix={<TbSearch className="text-lg" />}
        onChange={handleInputChange}
      />
      <div className="flex items-center gap-2">
        <OrdersListFilterDrawer />
        <Link href="/orders/new">
          <Button variant="solid" size="sm">
            Создать заказ
          </Button>
        </Link>
      </div>
    </div>
  );
};
