import React, { useState, useEffect } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Layout } from './components/Layout';
import { CustomerHome } from './pages/CustomerHome';
import { CustomerCart } from './pages/CustomerCart';
import { CustomerOrders } from './pages/CustomerOrders';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AdminLogin } from './pages/AdminLogin';
import { AdminDashboard } from './pages/AdminDashboard';
import { AdminOrders } from './pages/AdminOrders';
import { AdminMenu } from './pages/AdminMenu';
import { AdminPOS } from './pages/AdminPOS';
import { AdminTables } from './pages/AdminTables';
import { SuperAdminDashboard } from './pages/SuperAdminDashboard';
import { SuperAdminCafes } from './pages/SuperAdminCafes';
import { LandingPage } from './pages/LandingPage';
import { PendingAccess } from './pages/PendingAccess';

const AppContent: React.FC = () => {
  const { currentUser, isSuperAdmin, isCafeOwner, isPending, isLoading } = useAuth();
  const { cafeFeatures, activeCafeId } = useStore();
  const isAdmin = isSuperAdmin || isCafeOwner;
  const [view, setView] = useState<'customer' | 'admin'>('customer');
  const [activePage, setActivePage] = useState('menu');

  // Parse table number and cafeId from URL on load
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tableParam = params.get('table');
    const cafeParam = params.get('cafeId');

    if (tableParam) {
      sessionStorage.setItem('cafe_customer_table', tableParam);
    }

    if (cafeParam) {
      sessionStorage.setItem('cafeId', cafeParam);
      // Force reload to apply the new activeCafeId in StoreContext if coming from a different link
      if (localStorage.getItem('activeCafeId') !== cafeParam && !isAdmin) {
        localStorage.setItem('activeCafeId', cafeParam);
        window.location.reload();
      }
    }
  }, [isAdmin]);

  useEffect(() => {
    if (view === 'admin' && isAdmin && (activePage === 'menu' || activePage === 'cart' || activePage === 'my-orders')) {
      setActivePage('dashboard');
    }
  }, [view, isAdmin, activePage]);

  // Handle Loading
  if (isLoading) {
    return <div className="min-h-screen bg-cafe-900 flex flex-col items-center justify-center text-cafe-muted"><div className="w-8 h-8 border-4 border-cafe-accent border-t-transparent rounded-full animate-spin mb-4"></div>Loading platform...</div>;
  }

  // Handle Unauthenticated Visitors
  if (!currentUser && !activeCafeId && view !== 'admin') {
    return <LandingPage />;
  }

  // Handle Pending Users
  if (currentUser && isPending) {
    return <PendingAccess />;
  }

  // Handle Admin Auth Gate
  if (view === 'admin' && !isAdmin) {
    return (
      <div className="relative">
        <button
          onClick={() => setView('customer')}
          className="absolute top-4 left-4 text-white hover:text-cafe-accent z-50 underline"
        >
          &larr; Back to Customer View
        </button>
        <AdminLogin />
      </div>
    );
  }

  // Admin Routing
  if (view === 'admin' && isAdmin) {
    const activeFeatures = cafeFeatures.find(f => f.cafeId === currentUser?.cafeId);
    return (
      <Layout view="admin" setView={setView} activePage={activePage} setActivePage={setActivePage}>
        {isSuperAdmin && activePage === 'dashboard' && <SuperAdminDashboard />}
        {isSuperAdmin && activePage === 'cafes' && <SuperAdminCafes />}

        {isCafeOwner && activePage === 'dashboard' && <AdminDashboard />}
        {isCafeOwner && activePage === 'orders' && activeFeatures?.orderManagement && <AdminOrders />}
        {isCafeOwner && activePage === 'admin-menu' && activeFeatures?.menuManagement && <AdminMenu />}
        {isCafeOwner && activePage === 'admin-tables' && activeFeatures?.qrMenu && <AdminTables />}
        {isCafeOwner && activePage === 'pos' && activeFeatures?.posSystem && <AdminPOS />}

        {/* Fallback for disabled features */}
        {isCafeOwner && (activePage === 'orders' && !activeFeatures?.orderManagement ||
          activePage === 'admin-menu' && !activeFeatures?.menuManagement ||
          activePage === 'admin-tables' && !activeFeatures?.qrMenu ||
          activePage === 'pos' && !activeFeatures?.posSystem) && (
            <div className="flex flex-col items-center justify-center py-20 bg-cafe-800 rounded-xl border border-cafe-700">
              <p className="text-xl font-bold text-red-400 mb-2">Feature Disabled</p>
              <p className="text-cafe-muted">This module is not active for your current subscription plan. Please contact the platform admin.</p>
            </div>
          )}
      </Layout>
    );
  }

  // Customer Routing
  if (activePage === 'cart' && window.innerWidth < 768) {
    // Mobile Cart View is full page
    return (
      <div className="bg-cafe-900 min-h-screen p-4 text-white">
        <CustomerCart onBack={() => setActivePage('menu')} />
      </div>
    );
  }

  return (
    <Layout view="customer" setView={setView} activePage={activePage} setActivePage={setActivePage}>
      {activePage === 'menu' && <CustomerHome />}
      {activePage === 'cart' && <CustomerHome />} {/* On Desktop, Cart is integrated into Home. On Mobile, it's handled above */}
      {activePage === 'my-orders' && <CustomerOrders />}
    </Layout>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <StoreProvider>
        <AppContent />
      </StoreProvider>
    </AuthProvider>
  );
}