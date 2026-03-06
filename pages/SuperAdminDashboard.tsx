import React, { useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { Store, IndianRupee, MapPin, CheckCircle, Clock } from 'lucide-react';
import { OrderStatus } from '../types';
import { formatDistanceToNow } from 'date-fns';

export const SuperAdminDashboard: React.FC = () => {
    const { cafes, orders } = useStore();

    const platformAnalytics = useMemo(() => {
        const validOrders = orders.filter(o => o.status !== OrderStatus.CANCELLED);
        const completedOrders = orders.filter(o => o.status === OrderStatus.COMPLETED);

        const totalRevenue = completedOrders.reduce((sum, o) => sum + o.totalAmount, 0);
        const activeCafes = cafes.filter(c => c.status === 'live');

        return {
            totalCafes: cafes.length,
            activeCafesCount: activeCafes.length,
            totalOrders: orders.length,
            completedOrdersCount: completedOrders.length,
            totalRevenue: totalRevenue
        };
    }, [cafes, orders]);

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h2 className="text-3xl font-serif font-bold text-white mb-2">Platform Overview</h2>
                <p className="text-cafe-muted">Welcome, Super Admin. Here is the global status of your restaurant SaaS platform.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                <StatCard title="Total Cafes" value={platformAnalytics.totalCafes} icon={<Store />} color="blue" />
                <StatCard title="Active Tenants" value={platformAnalytics.activeCafesCount} icon={<CheckCircle />} color="green" />
                <StatCard title="Total Platform Revenue" value={`₹${platformAnalytics.totalRevenue.toFixed(2)}`} icon={<IndianRupee />} color="amber" />
                <StatCard title="Total Orders Handled" value={platformAnalytics.totalOrders} icon={<Clock />} color="purple" />
            </div>

            <div className="mt-12 bg-cafe-800 rounded-xl border border-cafe-700 p-6">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <MapPin className="text-cafe-accent w-5 h-5" /> Registered Tenants
                </h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-cafe-700 text-cafe-muted text-sm uppercase tracking-wider">
                                <th className="pb-3 font-medium">Cafe Name</th>
                                <th className="pb-3 font-medium">Status</th>
                                <th className="pb-3 font-medium">Plan</th>
                                <th className="pb-3 font-medium">Joined</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-cafe-700/50">
                            {cafes.map(cafe => (
                                <tr key={cafe.id} className="text-white">
                                    <td className="py-4 font-medium">{cafe.name}</td>
                                    <td className="py-4">
                                        <span className={`px-2 py-1 text-xs rounded font-bold uppercase ${cafe.status === 'live' ? 'bg-green-500/20 text-green-400' : cafe.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'}`}>
                                            {cafe.status}
                                        </span>
                                    </td>
                                    <td className="py-4 font-mono text-xs uppercase tracking-wider text-blue-400">{cafe.subscriptionPlan}</td>
                                    <td className="py-4 text-cafe-muted text-sm">{formatDistanceToNow(cafe.createdAt, { addSuffix: true })}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {cafes.length === 0 && (
                        <div className="text-center py-8 text-cafe-muted">No cafes registered yet.</div>
                    )}
                </div>
            </div>
        </div>
    );
};

interface StatCardProps {
    title: string;
    value: string | number;
    icon: React.ReactNode;
    color: 'blue' | 'green' | 'amber' | 'purple';
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color }) => {
    const colorStyles = {
        blue: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
        green: 'text-green-500 bg-green-500/10 border-green-500/20',
        amber: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
        purple: 'text-purple-500 bg-purple-500/10 border-purple-500/20',
    };

    return (
        <div className={`p-6 rounded-xl border flex items-center gap-4 ${colorStyles[color]} relative overflow-hidden group hover:-translate-y-1 transition-transform`}>
            <div className="bg-cafe-800/50 p-3 rounded-lg z-10">
                {React.cloneElement(icon as React.ReactElement<any>, { className: 'w-6 h-6' })}
            </div>
            <div className="z-10">
                <p className="text-sm font-bold uppercase tracking-wider opacity-80 mb-1">{title}</p>
                <p className="text-3xl font-serif font-bold text-white tracking-tight">{value}</p>
            </div>
            <div className="absolute -right-8 -bottom-8 opacity-10 group-hover:scale-150 transition-transform duration-500">
                {React.cloneElement(icon as React.ReactElement<any>, { className: 'w-32 h-32' })}
            </div>
        </div>
    );
};
