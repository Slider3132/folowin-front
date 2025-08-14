import { Suspense } from 'react';
import DashboardStats from './_components/DashboardStats';
import DashboardStatsSkeleton from './_components/DashboardStatsSkeleton';

// ✅ Серверный компонент страницы
const DashboardPage = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      {/* ✅ Streaming: Stats загружаются асинхронно */}
      <Suspense fallback={<DashboardStatsSkeleton />}>
        <DashboardStats />
      </Suspense>

      {/* ✅ Можете добавить больше секций */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Suspense
          fallback={
            <div className="h-64 bg-gray-100 animate-pulse rounded-lg" />
          }
        >
          {/* Другие async компоненты */}
        </Suspense>
      </div>
    </div>
  );
};

export default DashboardPage;
