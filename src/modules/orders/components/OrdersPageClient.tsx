'use client';

import { AdaptiveCard, Container } from '$components/shared';
import { API } from '@/configs/api.endpoints.config';
import { OrdersListTools } from '@/modules/orders/list/components';
import OrdersListTable from '@/modules/orders/list/components/OrdersListTable';

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/http';
import { Order } from '$types';

export default function OrdersPageClient() {
  const { data: orders = [], isLoading } = useQuery({
    queryKey: ['orders'],
    queryFn: async () => {
      try {
        return await apiClient.get<Order[]>(API.ORDER.BASE);
      } catch (error) {
        console.error('Failed to load orders:', error);
        return [];
      }
    },
  });

  return (
    <Container>
      <AdaptiveCard>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
            <h1 className="text-2xl font-bold">Заказы</h1>
          </div>
          <OrdersListTools />
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
            </div>
          ) : (
            <OrdersListTable orders={orders} />
          )}
        </div>
      </AdaptiveCard>
    </Container>
  );
}
