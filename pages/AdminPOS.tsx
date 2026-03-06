import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { MenuGrid } from '../components/MenuGrid';
import { PaymentMethod } from '../types';
import { Minus, Plus, Trash2, Calculator, Utensils } from 'lucide-react';

export const AdminPOS: React.FC = () => {
  const { menu, cart, tables, addToCart, removeFromCart, updateCartQuantity, placeOrder, clearCart } = useStore();
  const [customerName, setCustomerName] = useState('');
  const [selectedTable, setSelectedTable] = useState('');

  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handleCharge = (method: PaymentMethod) => {
    if (cart.length === 0) return;
    // Walk-ins might not have a table, or they might select a table
    placeOrder(method, customerName || 'Walk-in Guest', undefined, undefined, selectedTable || undefined);
    setCustomerName('');
    setSelectedTable('');
    alert(`Order placed successfully! Amount: ₹${total.toFixed(2)} via ${method}`);
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col lg:flex-row gap-6">
      {/* Left: Menu Grid */}
      <div className="flex-1 overflow-y-auto pr-2">
        <h2 className="text-2xl font-serif font-bold text-white mb-4">New Order (Walk-in)</h2>
        <MenuGrid items={menu} onAdd={addToCart} isAdminView={true} />
      </div>

      {/* Right: POS Cart */}
      <div className="w-full lg:w-96 bg-cafe-800 rounded-xl border border-cafe-700 flex flex-col h-full overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-cafe-700 bg-cafe-800 space-y-3">
          <input
            type="text"
            placeholder="Customer Name (Optional)"
            className="w-full bg-cafe-900 border border-cafe-700 rounded-lg p-2.5 text-white focus:border-cafe-accent outline-none"
            value={customerName}
            onChange={e => setCustomerName(e.target.value)}
          />
          <div className="relative">
            <Utensils className="absolute left-3 top-2.5 text-cafe-muted w-5 h-5 pointer-events-none" />
            <select
              value={selectedTable}
              onChange={(e) => setSelectedTable(e.target.value)}
              className="w-full bg-cafe-900 border border-cafe-700 rounded-lg py-2.5 pl-10 pr-4 text-white focus:border-cafe-accent outline-none appearance-none"
            >
              <option value="">Select Table (Walk-in/Takeaway)</option>
              {tables.map(t => (
                <option key={t.id} value={t.number}>Table {t.number}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-cafe-muted opacity-50">
              <Calculator className="w-12 h-12 mb-2" />
              <p>Register Empty</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex justify-between items-center bg-cafe-900 p-3 rounded-lg border border-cafe-700">
                <div className="flex-1">
                  <div className="text-white font-medium">{item.name}</div>
                  <div className="text-cafe-accent text-sm">₹{item.price.toFixed(2)}</div>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => updateCartQuantity(item.id, -1)} className="p-1 hover:bg-cafe-700 rounded text-white"><Minus className="w-4 h-4" /></button>
                  <span className="text-white font-bold w-4 text-center">{item.quantity}</span>
                  <button onClick={() => updateCartQuantity(item.id, 1)} className="p-1 hover:bg-cafe-700 rounded text-white"><Plus className="w-4 h-4" /></button>
                  <button onClick={() => removeFromCart(item.id)} className="ml-2 text-cafe-muted hover:text-red-400"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-4 bg-cafe-800 border-t border-cafe-700">
          <div className="flex justify-between items-center mb-4">
            <span className="text-cafe-muted">Subtotal</span>
            <span className="text-2xl font-bold text-white">₹{total.toFixed(2)}</span>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-3">
            <button
              onClick={() => handleCharge(PaymentMethod.CASH)}
              disabled={cart.length === 0}
              className="py-3 bg-green-600 hover:bg-green-500 text-white rounded-lg font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cash
            </button>
            <button
              onClick={() => handleCharge(PaymentMethod.CARD)}
              disabled={cart.length === 0}
              className="py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Card / UPI
            </button>
          </div>

          {cart.length > 0 && (
            <button onClick={clearCart} className="w-full py-2 text-cafe-muted hover:text-red-400 text-sm">
              Cancel / Clear Order
            </button>
          )}
        </div>
      </div>
    </div>
  );
};