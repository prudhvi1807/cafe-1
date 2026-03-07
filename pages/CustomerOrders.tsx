import React from 'react';
import { useStore } from '../context/StoreContext';
import { OrderStatus } from '../types';
import { Clock, ShoppingBag } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export const CustomerOrders: React.FC = () => {
  const { orders, myOrderIds } = useStore();

  // Filter orders to only show ones that belong to this customer
  const myOrders = orders.filter(order => myOrderIds.includes(order.id));

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.PENDING: return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
      case OrderStatus.PREPARING: return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
      case OrderStatus.COMPLETED: return 'text-green-500 bg-green-500/10 border-green-500/20';
      case OrderStatus.CANCELLED: return 'text-red-500 bg-red-500/10 border-red-500/20';
    }
  };

  const getStatusText = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.PENDING: return 'Received';
      case OrderStatus.PREPARING: return 'Preparing';
      case OrderStatus.COMPLETED: return 'Ready / Served';
      case OrderStatus.CANCELLED: return 'Cancelled';
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-serif font-bold text-white">My Orders</h2>

      <div className="grid grid-cols-1 gap-4">
        {myOrders.length === 0 && (
          <div className="text-center py-20 text-cafe-muted bg-cafe-800 rounded-xl border border-cafe-700">
            <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-20" />
            <p>You haven't placed any orders yet.</p>
          </div>
        )}

        {myOrders.map(order => (
          <div key={order.id} className="bg-cafe-800 rounded-xl border border-cafe-700 p-6 flex flex-col gap-4 shadow-lg">
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="font-mono text-white font-bold text-lg">{order.id}</span>
                  <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase border ${getStatusColor(order.status)}`}>
                    {getStatusText(order.status)}
                  </span>
                </div>
                <div className="text-cafe-muted text-sm flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {formatDistanceToNow(order.createdAt?.toDate?.() || new Date(order.createdAt || Date.now()), { addSuffix: true })}
                </div>
              </div>
              <div className="text-right">
                <span className="text-xl font-bold text-cafe-accent">₹{order.totalAmount.toFixed(2)}</span>
              </div>
            </div>

            <div className="border-t border-cafe-700 pt-3">
              <div className="space-y-1">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-sm">
                    <span className="text-gray-300">
                      <span className="text-cafe-accent font-bold mr-2">{item.quantity}x</span>
                      {item.name}
                    </span>
                    <span className="text-cafe-muted">₹{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-between items-center text-xs text-cafe-muted mt-1">
              <span>Payment: {order.paymentMethod}</span>
              <span>{order.items.reduce((acc, i) => acc + i.quantity, 0)} items</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};