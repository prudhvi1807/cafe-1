import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { OrderStatus, PaymentMethod } from '../types';
import { Clock, CheckCircle, XCircle, Coffee, Phone, MapPin } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export const AdminOrders: React.FC = () => {
  const { orders, updateOrderStatus } = useStore();
  const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus>('all');
  const [paymentFilter, setPaymentFilter] = useState<'all' | PaymentMethod>('all');

  const filteredOrders = orders.filter(o =>
    (statusFilter === 'all' || o.status === statusFilter) &&
    (paymentFilter === 'all' || o.paymentMethod === paymentFilter)
  );

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.PENDING: return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
      case OrderStatus.PREPARING: return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
      case OrderStatus.COMPLETED: return 'text-green-500 bg-green-500/10 border-green-500/20';
      case OrderStatus.CANCELLED: return 'text-red-500 bg-red-500/10 border-red-500/20';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-3xl font-serif font-bold text-white">Orders</h2>

        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          {/* Status Filter */}
          <div className="flex gap-1 bg-cafe-800 p-1 rounded-lg border border-cafe-700 overflow-x-auto w-full sm:w-auto no-scrollbar">
            {['all', OrderStatus.PENDING, OrderStatus.PREPARING, OrderStatus.COMPLETED].map(s => (
              <button
                key={s}
                onClick={() => setStatusFilter(s as any)}
                className={`px-3 py-1.5 text-xs font-medium rounded capitalize whitespace-nowrap transition-all ${statusFilter === s ? 'bg-cafe-accent text-white shadow' : 'text-cafe-muted hover:text-white'
                  }`}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Payment Filter */}
          <div className="flex gap-1 bg-cafe-800 p-1 rounded-lg border border-cafe-700 overflow-x-auto w-full sm:w-auto no-scrollbar">
            {['all', PaymentMethod.CASH, PaymentMethod.CARD, PaymentMethod.UPI].map(p => (
              <button
                key={p}
                onClick={() => setPaymentFilter(p as any)}
                className={`px-3 py-1.5 text-xs font-medium rounded capitalize whitespace-nowrap transition-all ${paymentFilter === p ? 'bg-blue-600 text-white shadow' : 'text-cafe-muted hover:text-white'
                  }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredOrders.length === 0 && (
          <div className="text-center py-20 text-cafe-muted bg-cafe-800 rounded-xl border border-cafe-700">
            <Clock className="w-12 h-12 mx-auto mb-3 opacity-20" />
            <p>No orders found matching these filters.</p>
          </div>
        )}

        {filteredOrders.map(order => (
          <div key={order.id} className="bg-cafe-800 rounded-xl border border-cafe-700 p-6 flex flex-col md:flex-row gap-6 hover:border-cafe-600 transition-colors shadow-lg animate-fade-in">
            {/* Header Info */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <span className="font-mono text-cafe-accent font-bold text-lg">{order.id}</span>
                <span className="text-cafe-muted text-sm">• {formatDistanceToNow(order.createdAt?.toDate?.() || new Date(order.createdAt || Date.now()), { addSuffix: true })}</span>
                <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase border ${getStatusColor(order.status)}`}>
                  {order.status}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300 mb-4">
                <span className="font-medium">{order.customerName}</span>
                {order.tableNumber && (
                  <>
                    <span className="w-1 h-1 bg-gray-500 rounded-full"></span>
                    <span className="font-bold text-cafe-accent">Table {order.tableNumber}</span>
                  </>
                )}
                <span className="w-1 h-1 bg-gray-500 rounded-full"></span>
                <span className="uppercase text-xs tracking-wider font-bold text-blue-400">{order.paymentMethod}</span>
              </div>

              {/* Delivery Details Section */}
              {(order.deliveryAddress || order.customerPhone) && (
                <div className="mb-4 bg-cafe-900/50 p-3 rounded-lg border border-cafe-700/50">
                  <p className="text-xs font-bold text-cafe-muted uppercase tracking-wider mb-2">Delivery Details</p>
                  <div className="flex flex-col gap-1.5">
                    {order.customerPhone && (
                      <div className="flex items-center gap-2 text-sm text-gray-300">
                        <Phone className="w-3.5 h-3.5 text-cafe-accent" />
                        <span>{order.customerPhone}</span>
                      </div>
                    )}
                    {order.deliveryAddress && (
                      <div className="flex items-start gap-2 text-sm text-gray-300">
                        <MapPin className="w-3.5 h-3.5 text-cafe-accent mt-0.5" />
                        <span className="break-words">{order.deliveryAddress}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Items */}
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

            {/* Actions & Total */}
            <div className="flex flex-row md:flex-col justify-between items-end md:w-48 border-t md:border-t-0 md:border-l border-cafe-700 pt-4 md:pt-0 md:pl-6">
              <div className="text-right">
                <p className="text-xs text-cafe-muted uppercase tracking-wider mb-1">Total</p>
                <p className="text-2xl font-serif font-bold text-white">₹{order.totalAmount.toFixed(2)}</p>
              </div>

              <div className="flex gap-2 mt-4">
                {order.status === OrderStatus.PENDING && (
                  <>
                    <button
                      onClick={() => updateOrderStatus(order.id, OrderStatus.CANCELLED)}
                      className="p-2 rounded bg-cafe-700 text-red-400 hover:bg-red-900/30 transition-colors"
                      title="Cancel"
                    >
                      <XCircle className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => updateOrderStatus(order.id, OrderStatus.PREPARING)}
                      className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-500 font-medium text-sm transition-colors flex items-center gap-2"
                    >
                      <Coffee className="w-4 h-4" /> Prepare
                    </button>
                  </>
                )}
                {order.status === OrderStatus.PREPARING && (
                  <button
                    onClick={() => updateOrderStatus(order.id, OrderStatus.COMPLETED)}
                    className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-500 font-medium text-sm transition-colors flex items-center gap-2 w-full justify-center"
                  >
                    <CheckCircle className="w-4 h-4" /> Complete
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};