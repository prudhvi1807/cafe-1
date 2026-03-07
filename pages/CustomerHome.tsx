import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { MenuGrid } from '../components/MenuGrid';
import { Category, PaymentMethod, Order } from '../types';
import { Minus, Plus, ArrowRight, CheckCircle, Phone, MapPin, X } from 'lucide-react';

export const CustomerHome: React.FC = () => {
  const { menu, addToCart, cart, updateCartQuantity, placeOrder } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [orderComplete, setOrderComplete] = useState(false);
  const [lastOrder, setLastOrder] = useState<Order | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PaymentMethod.CARD);

  const [showParcelModal, setShowParcelModal] = useState(false);
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  const tableNumber = sessionStorage.getItem('cafe_customer_table');

  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const categories = ['All', ...Object.values(Category)];

  const isPhoneValid = /^\d{10}$/.test(phone);
  const isAddressValid = address.trim().length > 0;
  const isFormValid = isPhoneValid && isAddressValid;

  const handleStartOrder = async () => {
    if (tableNumber) {
      try {
        // Direct dine-in order
        const order = await placeOrder(paymentMethod, 'Dine-in Guest', undefined, undefined, tableNumber);
        if (order) {
          setLastOrder(order);
          setOrderComplete(true);
        }
      } catch (error) {
        alert("Failed to place order! If you are the admin, please check your Firebase Firestore Security Rules.");
      }
    } else {
      setShowParcelModal(true);
    }
  };

  const handleConfirmOrder = async () => {
    if (!isFormValid) return;

    try {
      const order = await placeOrder(paymentMethod, 'Customer', phone, address);
      if (order) {
        setLastOrder(order);
        setOrderComplete(true);
        setShowParcelModal(false);
        setPhone('');
        setAddress('');
      }
    } catch (error) {
      alert("Failed to place order! If you are the admin, please check your Firebase Firestore Security Rules.");
    }
  };

  if (orderComplete && lastOrder) {
    return (
      <div className="h-full min-h-[70vh] flex flex-col items-center justify-center p-4 animate-fade-in">
        <div className="bg-cafe-800 p-8 rounded-3xl border border-cafe-700 shadow-2xl max-w-md w-full">
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
            <h2 className="text-3xl font-serif font-bold text-white mb-2">Order Confirmed!</h2>
            <p className="text-cafe-muted text-sm">Your order has been sent to the kitchen.</p>
          </div>

          <div className="bg-cafe-900/80 border-2 border-cafe-accent/30 p-6 rounded-2xl w-full mb-8 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-cafe-accent"></div>
            <p className="text-cafe-muted text-xs uppercase tracking-[0.2em] mb-2 font-bold">Order Reference ID</p>
            <p className="text-4xl font-mono font-bold text-cafe-accent tracking-tighter select-all">
              {lastOrder.id}
            </p>
          </div>

          <div className="bg-cafe-900/50 rounded-xl p-5 mb-8 border border-cafe-700">
            <h3 className="text-xs font-bold text-gray-500 mb-4 uppercase tracking-widest">Order Details</h3>
            <div className="space-y-3 mb-4">
              {lastOrder.items.map((item, idx) => (
                <div key={idx} className="flex justify-between text-sm">
                  <span className="text-gray-300">
                    <span className="text-cafe-accent font-bold mr-2">{item.quantity}×</span>
                    {item.name}
                  </span>
                  <span className="text-white">₹{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-cafe-700/50 pt-4 flex justify-between items-center">
              <span className="text-white font-medium">Total Paid</span>
              <span className="text-xl font-bold text-cafe-accent">₹{lastOrder.totalAmount.toFixed(2)}</span>
            </div>
            {lastOrder.tableNumber && (
              <div className="mt-4 pt-4 border-t border-cafe-700/50 flex justify-between items-center text-sm">
                <span className="text-gray-400 font-bold uppercase">Table No.</span>
                <span className="text-cafe-accent font-bold text-lg">{lastOrder.tableNumber}</span>
              </div>
            )}
            {lastOrder.deliveryAddress && (
              <div className="mt-4 pt-4 border-t border-cafe-700/50 text-xs text-cafe-muted">
                <p className="font-bold text-gray-400 mb-1">Delivering To:</p>
                <p className="leading-relaxed">{lastOrder.deliveryAddress}</p>
                <p className="mt-2 flex items-center gap-1"><Phone className="w-3 h-3" /> {lastOrder.customerPhone}</p>
              </div>
            )}
          </div>

          <button
            onClick={() => setOrderComplete(false)}
            className="w-full py-4 bg-cafe-accent text-white rounded-xl font-bold hover:bg-cafe-accentHover transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-amber-900/20"
          >
            Start New Order
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="relative rounded-2xl overflow-hidden h-64 md:h-80 bg-cafe-800">
        <img
          src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=1200"
          alt="Restaurant"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-cafe-900 via-transparent to-transparent flex flex-col justify-end p-6 md:p-10">
          <div className="flex items-center gap-4 mb-2">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white">Welcome to Lumière</h1>
            {tableNumber && (
              <span className="bg-cafe-accent text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                Table {tableNumber}
              </span>
            )}
          </div>
          <p className="text-lg text-gray-200">Authentic flavors & freshly made delights.</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1">
          <div className="flex gap-2 overflow-x-auto pb-4 mb-4 scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat as any)}
                className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-colors border ${selectedCategory === cat
                  ? 'bg-cafe-accent text-white border-cafe-accent'
                  : 'bg-transparent text-cafe-muted border-cafe-700 hover:border-cafe-muted'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <MenuGrid
            items={menu}
            onAdd={addToCart}
            filterCategory={selectedCategory}
          />
        </div>

        <div className="hidden lg:block w-96 sticky top-8 h-[calc(100vh-6rem)]">
          <div className="bg-cafe-800 rounded-xl border border-cafe-700 p-6 flex flex-col h-full">
            <h2 className="text-xl font-serif font-bold mb-4">Your Order</h2>

            <div className="flex-1 overflow-y-auto space-y-4 pr-2">
              {cart.length === 0 ? (
                <div className="text-center text-cafe-muted py-10">
                  Your cart is empty
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex justify-between items-center bg-cafe-900/50 p-3 rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-medium text-sm text-white">{item.name}</h4>
                      <p className="text-xs text-cafe-accent">₹{item.price.toFixed(2)}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateCartQuantity(item.id, -1)}
                        className="p-1 hover:text-red-400 transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.id, 1)}
                        className="p-1 hover:text-green-400 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="border-t border-cafe-700 pt-4 mt-4 space-y-4">
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>₹{cartTotal.toFixed(2)}</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {[PaymentMethod.CARD, PaymentMethod.CASH, PaymentMethod.UPI].map(method => (
                  <button
                    key={method}
                    onClick={() => setPaymentMethod(method)}
                    className={`text-xs py-2 px-1 rounded border transition-colors ${paymentMethod === method ? 'bg-white text-cafe-900 font-bold' : 'border-cafe-700 text-cafe-muted'}`}
                  >
                    {method}
                  </button>
                ))}
              </div>

              <button
                onClick={handleStartOrder}
                disabled={cart.length === 0}
                className="w-full py-3 bg-cafe-accent text-white rounded-lg font-bold hover:bg-cafe-accentHover transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                Place Order <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {showParcelModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-cafe-800 w-full max-w-md rounded-2xl border border-cafe-700 shadow-2xl animate-fade-in overflow-hidden">
            <div className="p-6 border-b border-cafe-700 flex justify-between items-center bg-cafe-800/50">
              <h3 className="text-xl font-bold font-serif text-white">Parcel Details</h3>
              <button onClick={() => setShowParcelModal(false)} className="text-cafe-muted hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-cafe-muted mb-1.5 ml-1">Phone Number (10 digits)</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3.5 text-cafe-muted w-5 h-5" />
                  <input
                    type="tel"
                    placeholder="9876543210"
                    className={`w-full bg-cafe-900 border ${!isPhoneValid && phone.length > 0 ? 'border-red-500' : 'border-cafe-700'} rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-cafe-accent transition-colors`}
                    value={phone}
                    onChange={e => {
                      const val = e.target.value.replace(/\D/g, '').slice(0, 10);
                      setPhone(val);
                    }}
                  />
                </div>
                {!isPhoneValid && phone.length > 0 && (
                  <p className="text-red-500 text-xs mt-1 ml-1">Must be exactly 10 digits</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-cafe-muted mb-1.5 ml-1">Delivery Address</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3.5 text-cafe-muted w-5 h-5" />
                  <textarea
                    placeholder="Enter full delivery address..."
                    rows={3}
                    className={`w-full bg-cafe-900 border ${!isAddressValid && address.length > 0 ? 'border-red-500' : 'border-cafe-700'} rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-cafe-accent transition-colors resize-none`}
                    value={address}
                    onChange={e => setAddress(e.target.value)}
                  />
                </div>
                {!isAddressValid && address.length > 0 && (
                  <p className="text-red-500 text-xs mt-1 ml-1">Address cannot be empty</p>
                )}
              </div>

              <div className="pt-2">
                <button
                  onClick={handleConfirmOrder}
                  disabled={!isFormValid}
                  className="w-full py-3.5 bg-cafe-accent text-white font-bold rounded-xl hover:bg-cafe-accentHover transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-amber-900/20"
                >
                  Confirm & Place Order
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};