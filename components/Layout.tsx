import React from 'react';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';
import { Coffee, ShoppingBag, LayoutDashboard, LogOut, Menu, ChefHat, History, User, Clock, QrCode, Settings, Store } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  view: 'customer' | 'admin';
  setView: (view: 'customer' | 'admin') => void;
  activePage: string;
  setActivePage: (page: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, view, setView, activePage, setActivePage }) => {
  const { cart } = useStore();
  const { isSuperAdmin, isCafeOwner, logout } = useAuth();

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-cafe-900 text-cafe-light font-sans flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden bg-cafe-800 p-4 flex justify-between items-center border-b border-cafe-700 sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <Coffee className="text-cafe-accent" />
          <span className="font-serif font-bold text-xl">Lumière</span>
        </div>
        <div className="flex gap-4">
          {view === 'customer' && (
            <button onClick={() => setActivePage('cart')} className="relative">
              <ShoppingBag className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-cafe-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          )}
          <button onClick={() => setView(view === 'customer' ? 'admin' : 'customer')}>
            {view === 'customer' ? <User className="w-6 h-6" /> : <LogOut className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Sidebar Navigation (Desktop) */}
      <aside className="hidden md:flex flex-col w-64 bg-cafe-800 border-r border-cafe-700 h-screen sticky top-0">
        <div className="p-6 flex items-center gap-3 border-b border-cafe-700">
          <div className="bg-cafe-accent p-2 rounded-lg">
            <Coffee className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="font-serif font-bold text-xl tracking-wide">Lumière</h1>
            <p className="text-xs text-cafe-muted uppercase tracking-wider">Est. 2024</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {view === 'customer' ? (
            <>
              <NavItem
                icon={<Menu />}
                label="Menu"
                active={activePage === 'menu'}
                onClick={() => setActivePage('menu')}
              />
              <NavItem
                icon={<ShoppingBag />}
                label={`Cart (${cartCount})`}
                active={activePage === 'cart'}
                onClick={() => setActivePage('cart')}
              />
              <NavItem
                icon={<Clock />}
                label="My Orders"
                active={activePage === 'my-orders'}
                onClick={() => setActivePage('my-orders')}
              />
            </>
          ) : (
            <>
              <div className="px-4 py-2 text-xs font-bold text-cafe-muted uppercase tracking-wider">
                {isSuperAdmin ? 'Platform Admin' : 'Cafe Management'}
              </div>
              <NavItem
                icon={<LayoutDashboard />}
                label={isSuperAdmin ? "Platform Overview" : "Dashboard"}
                active={activePage === 'dashboard'}
                onClick={() => setActivePage('dashboard')}
              />
              {isSuperAdmin && (
                <NavItem
                  icon={<Store />}
                  label="Cafes"
                  active={activePage === 'cafes'}
                  onClick={() => setActivePage('cafes')}
                />
              )}
              {isCafeOwner && (
                <>
                  <NavItem
                    icon={<History />}
                    label="Orders"
                    active={activePage === 'orders'}
                    onClick={() => setActivePage('orders')}
                  />
                  <NavItem
                    icon={<ChefHat />}
                    label="Menu Management"
                    active={activePage === 'admin-menu'}
                    onClick={() => setActivePage('admin-menu')}
                  />
                  <NavItem
                    icon={<QrCode />}
                    label="Table & QR"
                    active={activePage === 'admin-tables'}
                    onClick={() => setActivePage('admin-tables')}
                  />
                  <NavItem
                    icon={<ShoppingBag />}
                    label="POS (Walk-in)"
                    active={activePage === 'pos'}
                    onClick={() => setActivePage('pos')}
                  />
                  <NavItem
                    icon={<Settings />}
                    label="Settings"
                    active={activePage === 'settings'}
                    onClick={() => setActivePage('settings')}
                  />
                </>
              )}
            </>
          )}
        </nav>

        <div className="p-4 border-t border-cafe-700">
          {view === 'customer' ? (
            <button
              onClick={() => setView('admin')}
              className="flex items-center gap-3 w-full px-4 py-3 text-sm text-cafe-muted hover:text-white transition-colors"
            >
              <User className="w-4 h-4" />
              <span>Staff Login</span>
            </button>
          ) : (
            <button
              onClick={() => { logout(); setView('customer'); }}
              className="flex items-center gap-3 w-full px-4 py-3 text-sm text-red-400 hover:text-red-300 transition-colors bg-red-900/10 rounded-lg"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto h-screen relative bg-cafe-900">
        <div className="max-w-7xl mx-auto p-4 md:p-8 pb-24 md:pb-8">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Nav (Customer Only) */}
      {view === 'customer' && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-cafe-800 border-t border-cafe-700 p-4 flex justify-around z-50">
          <button onClick={() => setActivePage('menu')} className={`flex flex-col items-center ${activePage === 'menu' ? 'text-cafe-accent' : 'text-cafe-muted'}`}>
            <Menu className="w-6 h-6" />
            <span className="text-xs mt-1">Menu</span>
          </button>
          <button onClick={() => setActivePage('cart')} className={`flex flex-col items-center relative ${activePage === 'cart' ? 'text-cafe-accent' : 'text-cafe-muted'}`}>
            <ShoppingBag className="w-6 h-6" />
            <span className="text-xs mt-1">Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 right-2 bg-cafe-accent text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <button onClick={() => setActivePage('my-orders')} className={`flex flex-col items-center ${activePage === 'my-orders' ? 'text-cafe-accent' : 'text-cafe-muted'}`}>
            <Clock className="w-6 h-6" />
            <span className="text-xs mt-1">My Orders</span>
          </button>
        </div>
      )}
    </div>
  );
};

interface NavItemProps {
  icon: React.ReactElement;
  label: string;
  active: boolean;
  onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-all duration-200 ${active
      ? 'bg-cafe-accent text-white shadow-lg shadow-amber-900/20'
      : 'text-cafe-muted hover:bg-cafe-700 hover:text-white'
      }`}
  >
    {React.cloneElement(icon as React.ReactElement<any>, { size: 20 })}
    <span className="font-medium">{label}</span>
  </button>
);
