import OrdersPageClient from '@/modules/orders/components/OrdersPageClient';

// ✅ Простой серверный компонент без блокирующих запросов
export default function OrdersPage() {
  return <OrdersPageClient />;
}
