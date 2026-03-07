import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Minus, Plus, ArrowLeft, Trash2, CheckCircle, Phone, MapPin, X } from 'lucide-react';
import { PaymentMethod } from '../types';

interface Props {
  onBack: () => void;
}

export const CustomerCart: React.FC<Props> = ({ onBack }) => {
  const { cart, updateCartQuantity, removeFromCart, placeOrder } = useStore();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PaymentMethod.CARD);
  const [orderComplete, setOrderComplete] = useState(false);

  // Parcel Details Modal State
  const [showParcelModal, setShowParcelModal] = useState(false);
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  const tableNumber = sessionStorage.getItem('cafe_customer_table');

  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  // Validation
  const isPhoneValid = /^\d{10}$/.test(phone);
  const isAddressValid = address.trim().length > 0;
  const isFormValid = isPhoneValid && isAddressValid;

  const handleStartOrder = async () => {
    if (tableNumber) {
      try {
        await placeOrder(paymentMethod, 'Dine-in Guest', undefined, undefined, tableNumber);
        setOrderComplete(true);
        setTimeout(() => {
          setOrderComplete(false);
          onBack();
        }, 3000);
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
      await placeOrder(paymentMethod, 'Customer', phone, address);
      setShowParcelModal(false);
      setOrderComplete(true);
      setTimeout(() => {
        setOrderComplete(false);
        onBack();
      }, 3000);
    } catch (error) {
      alert("Failed to place order! If you are the admin, please check your Firebase Firestore Security Rules.");
    }
  };

  if (orderComplete) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-6">
        <CheckCircle className="w-20 h-20 text-green-500 mb-6" />
        <h2 className="text-2xl font-serif font-bold text-white mb-2">Order Received!</h2>
        <p className="text-cafe-muted">Redirecting you to menu...</p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-cafe-800 rounded-full transition-colors text-white">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h2 className="text-2xl font-serif font-bold text-white">My Cart</h2>
        </div>
        {tableNumber && (
          <span className="bg-cafe-accent text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
            Table {tableNumber}
          </span>
        )}
      </div>

      <div className="flex-1 overflow-y-auto space-y-4">
        {cart.length === 0 ? (
          <div className="text-center text-cafe-muted mt-20">
            Your cart is empty. <br /> Go add some delicious items!
          </div>
        ) : (
          cart.map(item => (
            <div key={item.id} className="bg-cafe-800 p-4 rounded-xl border border-cafe-700 flex gap-4">
              <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg bg-cafe-900" />
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-white">{item.name}</h3>
                  <p className="text-cafe-accent text-sm">₹{item.price.toFixed(2)}</p>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-3 bg-cafe-900 rounded-lg p-1">
                    <button onClick={() => updateCartQuantity(item.id, -1)} className="p-1 text-white hover:text-cafe-accent">
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-sm font-bold text-white w-4 text-center">{item.quantity}</span>
                    <button onClick={() => updateCartQuantity(item.id, 1)} className="p-1 text-white hover:text-cafe-accent">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} className="text-cafe-muted hover:text-red-400">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {cart.length > 0 && (
        <div className="mt-6 pt-6 border-t border-cafe-700 bg-cafe-900 sticky bottom-0">
          <div className="flex justify-between items-center text-xl font-bold text-white mb-6">
            <span>Total</span>
            <span>₹{total.toFixed(2)}</span>
          </div>

          <div className="mb-6">
            <label className="text-sm text-cafe-muted block mb-2">Payment Method</label>
            <div className="grid grid-cols-3 gap-2">
              {[PaymentMethod.CARD, PaymentMethod.CASH, PaymentMethod.UPI].map(method => (
                <button
                  key={method}
                  onClick={() => setPaymentMethod(method)}
                  className={`text-sm py-2 rounded border transition-colors font-medium ${paymentMethod === method ? 'bg-white text-cafe-900 border-white' : 'border-cafe-700 text-cafe-muted bg-transparent'}`}
                >
                  {method}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleStartOrder}
            className="w-full bg-cafe-accent text-white py-4 rounded-xl font-bold text-lg hover:bg-cafe-accentHover transition-colors shadow-lg shadow-amber-900/20"
          >
            Place Order
          </button>
        </div>
      )}

      {/* Parcel Details Modal (Shared logic, could be componentized) */}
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