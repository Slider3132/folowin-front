// Пример серверного компонента с данными

interface DashboardStatsProps {
  userId?: string;
}

// ✅ Серверный компонент - fetchит данные на сервере
export default async function DashboardStats({ userId }: DashboardStatsProps) {
  // Эмуляция задержки API
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // Реальный fetch данных
  try {
    const stats = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/dashboard/stats`,
      {
        headers: {
          Authorization: `Bearer ${process.env.SERVER_API_TOKEN}`,
        },
        next: { revalidate: 300 }, // ISR: обновление каждые 5 минут
      }
    ).then((res) => res.json());

    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold">Total Users</h3>
          <p className="text-3xl font-bold text-blue-600">{stats.totalUsers}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold">Revenue</h3>
          <p className="text-3xl font-bold text-green-600">${stats.revenue}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold">Orders</h3>
          <p className="text-3xl font-bold text-purple-600">{stats.orders}</p>
        </div>
      </div>
    );
  } catch (error) {
    return (
      <div className="bg-red-50 p-4 rounded-lg">
        <p className="text-red-600">Failed to load dashboard stats</p>
      </div>
    );
  }
}
