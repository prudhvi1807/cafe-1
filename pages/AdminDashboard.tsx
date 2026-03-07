import React from 'react';
import { useStore } from '../context/StoreContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { DollarSign, ShoppingBag, TrendingUp, Users } from 'lucide-react';
import { OrderStatus } from '../types';

export const AdminDashboard: React.FC = () => {
  const { analytics, orders, tables } = useStore();

  const pendingOrdersCount = orders.filter(o => o.status === OrderStatus.PENDING || o.status === OrderStatus.PREPARING).length;

  // Prepare data for chart (Last 7 days)
  const chartData = React.useMemo(() => {
    const data = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dayStart = date.setHours(0, 0, 0, 0);
      const dayEnd = date.setHours(23, 59, 59, 999);

      const dayOrders = orders.filter(o => {
        const t = o.createdAt?.toMillis?.() || o.createdAt || Date.now();
        return t >= dayStart && t <= dayEnd && o.status === OrderStatus.COMPLETED;
      });
      const amount = dayOrders.reduce((sum, o) => sum + o.totalAmount, 0);

      data.push({
        name: new Date(dayStart).toLocaleDateString('en-US', { weekday: 'short' }),
        amount: amount
      });
    }
    return data;
  }, [orders]);

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-serif font-bold text-white">Dashboard</h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Today's Earnings"
          value={`₹${analytics.todayEarnings.toFixed(2)}`}
          icon={<DollarSign className="text-green-400" />}
          trend="+12% from yesterday"
        />
        <StatCard
          title="Total Orders (Today)"
          value={analytics.todayOrdersCount.toString()}
          icon={<ShoppingBag className="text-blue-400" />}
          trend="Busy day"
        />
        <StatCard
          title="Active Tables"
          value={tables.length.toString()}
          icon={<Users className="text-cafe-accent" />}
          trend="Currently managed tables"
        />
        <StatCard
          title="Pending Orders"
          value={pendingOrdersCount.toString()}
          icon={<ShoppingBag className="text-orange-400" />}
          trend="Needs attention"
        />
      </div>

      {/* Charts & Popular Items */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="lg:col-span-2 bg-cafe-800 p-6 rounded-xl border border-cafe-700 shadow-xl">
          <h3 className="text-lg font-bold text-white mb-6">Revenue Overview (Last 7 Days)</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#3f3f46" vertical={false} />
                <XAxis dataKey="name" stroke="#a1a1aa" tick={{ fontSize: 12 }} />
                <YAxis stroke="#a1a1aa" tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#27272a', border: '1px solid #3f3f46', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ color: '#d97706' }}
                />
                <Bar dataKey="amount" fill="#d97706" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Popular Items */}
        <div className="bg-cafe-800 p-6 rounded-xl border border-cafe-700 shadow-xl">
          <h3 className="text-lg font-bold text-white mb-4">Top Selling Items</h3>
          <div className="space-y-4">
            {analytics.popularItems.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between pb-3 border-b border-cafe-700 last:border-0">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-cafe-700 text-xs font-bold flex items-center justify-center text-white">
                    {idx + 1}
                  </span>
                  <span className="text-gray-300">{item.name}</span>
                </div>
                <span className="font-bold text-cafe-accent">{item.count} sold</span>
              </div>
            ))}
            {analytics.popularItems.length === 0 && (
              <p className="text-cafe-muted text-sm">No sales data yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, trend }: any) => (
  <div className="bg-cafe-800 p-5 rounded-xl border border-cafe-700 hover:border-cafe-600 transition-colors shadow-lg">
    <div className="flex justify-between items-start mb-2">
      <h3 className="text-cafe-muted text-sm font-medium">{title}</h3>
      <div className="p-2 bg-cafe-900 rounded-lg">{icon}</div>
    </div>
    <div className="text-2xl font-bold text-white mb-1">{value}</div>
    <div className="text-xs text-cafe-muted">{trend}</div>
  </div>
);