import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { MenuItem, Order, CartItem, OrderStatus, PaymentMethod, AnalyticsData, Table, CafeFeatures, Cafe, Role } from '../types';
import { useAuth } from './AuthContext';
import { db } from '../lib/firebase';
import { collection, doc, onSnapshot, setDoc, updateDoc, deleteDoc, query, where, serverTimestamp } from 'firebase/firestore';

interface StoreContextType {
  menu: MenuItem[];
  orders: Order[];
  cart: CartItem[];
  tables: Table[];
  cafes: Cafe[];
  cafeFeatures: CafeFeatures[];
  activeCafeId: string | null;
  setActiveCafeId: (id: string | null) => void;
  myOrderIds: string[]; // IDs of orders placed by this client

  // PENDING User Actions
  requestCafeAccess: () => Promise<void>;

  // Cafe operations (Super Admin)
  addCafe: (cafe: Cafe) => Promise<void>;
  updateCafe: (cafe: Cafe) => Promise<void>;
  deleteCafe: (id: string) => Promise<void>;
  updateCafeFeatures: (features: CafeFeatures) => Promise<void>;
  approveCafeRequest: (cafeId: string, ownerId: string) => Promise<void>;

  // Menu Actions
  addMenuItem: (item: MenuItem) => Promise<void>;
  updateMenuItem: (item: MenuItem) => Promise<void>;
  deleteMenuItem: (id: string) => Promise<void>;

  // Cart Actions
  addToCart: (item: MenuItem) => void;
  removeFromCart: (itemId: string) => void;
  updateCartQuantity: (itemId: string, delta: number) => void;
  clearCart: () => void;

  // Table Actions
  addTable: (table: Table) => Promise<void>;
  removeTable: (id: string) => Promise<void>;

  // Order Actions
  placeOrder: (paymentMethod: PaymentMethod, customerName?: string, customerPhone?: string, deliveryAddress?: string, tableNumber?: string) => Promise<Order | null>;
  updateOrderStatus: (orderId: string, status: OrderStatus) => Promise<void>;

  // Analytics
  analytics: AnalyticsData;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser, isSuperAdmin, isCafeOwner } = useAuth();
  const [activeCafeId, setActiveCafeId] = useState<string | null>(null);

  // Firestore Data State
  const [cafes, setCafes] = useState<Cafe[]>([]);
  const [cafeFeatures, setCafeFeatures] = useState<CafeFeatures[]>([]);
  const [menuAll, setMenuAll] = useState<MenuItem[]>([]);
  const [ordersAll, setOrdersAll] = useState<Order[]>([]);
  const [tablesAll, setTablesAll] = useState<Table[]>([]);

  // Local Storage Data State (Customer Side)
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('thrivex_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [myOrderIds, setMyOrderIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('thrivex_my_order_ids');
    return saved ? JSON.parse(saved) : [];
  });

  // When auth changes, set the active cafe. Super Admin can choose later.
  useEffect(() => {
    if (isCafeOwner && currentUser?.cafeId) {
      setActiveCafeId(currentUser.cafeId);
    } else if (isSuperAdmin) {
      setActiveCafeId(null); // Super Admin views all by default or selects one
    }
  }, [currentUser, isCafeOwner, isSuperAdmin]);

  // Read URL cafeId for customers
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlCafeId = params.get('cafeId');
    if (urlCafeId && !isSuperAdmin && !isCafeOwner && !currentUser) {
      setActiveCafeId(urlCafeId);
    }
  }, [isSuperAdmin, isCafeOwner, currentUser]);

  // Save Cart and My Orders to localStorage
  useEffect(() => localStorage.setItem('thrivex_cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('thrivex_my_order_ids', JSON.stringify(myOrderIds)), [myOrderIds]);

  // --- Real-time Firestore Subscriptions ---

  // 1. Cafes & Features (SuperAdmin sees all, CafeOwner sees theirs)
  useEffect(() => {
    if (!currentUser) return;

    let qCafes: any;
    let qFeatures: any;

    if (isSuperAdmin) {
      qCafes = collection(db, 'cafes');
      qFeatures = collection(db, 'cafeFeatures');
    } else if (isCafeOwner && currentUser.cafeId) {
      qCafes = query(collection(db, 'cafes'), where('id', '==', currentUser.cafeId));
      qFeatures = query(collection(db, 'cafeFeatures'), where('cafeId', '==', currentUser.cafeId));
    } else {
      return; // Pending users or customers don't need these streams
    }

    const unsubCafes = onSnapshot(qCafes, (snapshot: any) => {
      setCafes(snapshot.docs.map((doc: any) => doc.data() as Cafe));
    });

    const unsubFeatures = onSnapshot(qFeatures, (snapshot: any) => {
      setCafeFeatures(snapshot.docs.map((doc: any) => doc.data() as CafeFeatures));
    });

    return () => {
      unsubCafes();
      unsubFeatures();
    };
  }, [currentUser, isSuperAdmin, isCafeOwner]);

  // 2. Menu, Orders, Tables (Scoped by activeCafeId unless SuperAdmin)
  useEffect(() => {
    let qMenu: any = collection(db, 'menuItems');
    let qOrders: any = collection(db, 'orders');
    let qTables: any = collection(db, 'tables');

    // If not super admin, we MUST have an activeCafeId to query safely, else pull nothing
    if (!isSuperAdmin) {
      if (!activeCafeId) {
        setMenuAll([]); setOrdersAll([]); setTablesAll([]);
        return;
      }
      qMenu = query(qMenu, where('cafeId', '==', activeCafeId));
      qOrders = query(qOrders, where('cafeId', '==', activeCafeId));
      qTables = query(qTables, where('cafeId', '==', activeCafeId));
    }

    const unsubMenu = onSnapshot(qMenu, (snapshot: any) => setMenuAll(snapshot.docs.map((d: any) => d.data() as MenuItem)));
    const unsubOrders = onSnapshot(qOrders, (snapshot: any) => setOrdersAll(snapshot.docs.map((d: any) => d.data() as Order)));
    const unsubTables = onSnapshot(qTables, (snapshot: any) => setTablesAll(snapshot.docs.map((d: any) => d.data() as Table)));

    return () => {
      unsubMenu();
      unsubOrders();
      unsubTables();
    };
  }, [isSuperAdmin, activeCafeId]);

  // --- Scoped Data Memos ---
  const menu = useMemo(() => {
    if (isSuperAdmin && !activeCafeId) return menuAll;
    return menuAll.filter(m => m.cafeId === activeCafeId);
  }, [menuAll, activeCafeId, isSuperAdmin]);

  const orders = useMemo(() => {
    const list = (isSuperAdmin && !activeCafeId) ? ordersAll : ordersAll.filter(o => o.cafeId === activeCafeId);
    return list.sort((a, b) => {
      const timeA = a.createdAt?.toMillis?.() || a.createdAt || 0;
      const timeB = b.createdAt?.toMillis?.() || b.createdAt || 0;
      return timeB - timeA;
    });
  }, [ordersAll, activeCafeId, isSuperAdmin]);

  const tables = useMemo(() => {
    if (isSuperAdmin && !activeCafeId) return tablesAll;
    return tablesAll.filter(t => t.cafeId === activeCafeId);
  }, [tablesAll, activeCafeId, isSuperAdmin]);

  // --- ACTIONS ---

  const requestCafeAccess = async () => {
    if (!currentUser || currentUser.role !== Role.PENDING) return;
    const cafeId = `cafe-${Date.now()}`;

    const newCafe: Cafe = {
      id: cafeId,
      name: `${currentUser.name}'s Cafe`,
      ownerId: currentUser.id,
      address: 'Pending Location',
      createdAt: Date.now(),
      status: 'pending',
      subscriptionPlan: 'basic'
    };

    await setDoc(doc(db, 'cafes', cafeId), newCafe);
    await updateDoc(doc(db, 'users', currentUser.id), { cafeId });
  };

  const approveCafeRequest = async (cafeId: string, ownerId: string) => {
    // 1. Update Cafe Status
    await updateDoc(doc(db, 'cafes', cafeId), { status: 'live' });

    // 2. Update User Role
    await updateDoc(doc(db, 'users', ownerId), { role: Role.CAFE_OWNER });

    // 3. Generate default features if they don't exist
    const featureId = `f-${Date.now()}`;
    await setDoc(doc(db, 'cafeFeatures', featureId), {
      id: featureId,
      cafeId: cafeId,
      menuManagement: true,
      orderManagement: true,
      posSystem: true,
      qrMenu: true,
      analytics: true,
      revenueDashboard: true
    });
  };

  const addCafe = async (cafe: Cafe) => {
    await setDoc(doc(db, 'cafes', cafe.id), cafe);
    // Create default features
    const featureId = `f-${Date.now()}`;
    await setDoc(doc(db, 'cafeFeatures', featureId), {
      id: featureId,
      cafeId: cafe.id,
      menuManagement: true,
      orderManagement: true,
      posSystem: true,
      qrMenu: true,
      analytics: true,
      revenueDashboard: true
    });
  };

  const updateCafe = async (updated: Cafe) => await updateDoc(doc(db, 'cafes', updated.id), updated as any);

  const deleteCafe = async (id: string) => {
    await deleteDoc(doc(db, 'cafes', id));
    // Ideally delete features, menu, etc. as well using Cloud Functions or batch writes
  };

  const updateCafeFeatures = async (updated: CafeFeatures) => await updateDoc(doc(db, 'cafeFeatures', updated.id), updated as any);

  // Menu Logic
  const addMenuItem = async (item: MenuItem) => await setDoc(doc(db, 'menuItems', item.id), item);
  const updateMenuItem = async (updatedItem: MenuItem) => await updateDoc(doc(db, 'menuItems', updatedItem.id), updatedItem as any);
  const deleteMenuItem = async (id: string) => await deleteDoc(doc(db, 'menuItems', id));

  // Table Logic
  const addTable = async (table: Table) => await setDoc(doc(db, 'tables', table.id), table);
  const removeTable = async (id: string) => await deleteDoc(doc(db, 'tables', id));

  // Order Logic
  const placeOrder = async (paymentMethod: PaymentMethod, customerName?: string, customerPhone?: string, deliveryAddress?: string, tableNumber?: string) => {
    if (cart.length === 0 || !activeCafeId) return null;

    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const orderId = `ORD-${Date.now().toString().slice(-4)}`;

    const newOrder: any = {
      id: orderId,
      cafeId: activeCafeId,
      items: [...cart],
      totalAmount,
      status: OrderStatus.PENDING,
      paymentMethod,
      customerName: customerName || 'Guest',
      createdAt: serverTimestamp(),
      isPaid: false
    };

    if (customerPhone) newOrder.customerPhone = customerPhone;
    if (deliveryAddress) newOrder.deliveryAddress = deliveryAddress;
    if (tableNumber) newOrder.tableNumber = tableNumber;

    try {
      await setDoc(doc(db, 'orders', orderId), newOrder as Order);
      setMyOrderIds(prev => [orderId, ...prev]);
      clearCart();
      return newOrder;
    } catch (error) {
      console.error("Firebase write error (Permissions likely denied):", error);
      throw error;
    }
  };

  const updateOrderStatus = async (orderId: string, status: OrderStatus) => {
    const order = ordersAll.find(o => o.id === orderId);
    if (!order) return;

    await updateDoc(doc(db, 'orders', orderId), {
      status,
      isPaid: status === OrderStatus.COMPLETED ? true : order.isPaid
    });
  };

  // Cart Logic (Local)
  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };
  const updateCartQuantity = (itemId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === itemId) {
        return { ...item, quantity: Math.max(0, item.quantity + delta) };
      }
      return item;
    }).filter(i => i.quantity > 0));
  };
  const removeFromCart = (itemId: string) => setCart(prev => prev.filter(i => i.id !== itemId));
  const clearCart = () => setCart([]);

  // Analytics
  const analytics = useMemo(() => {
    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();

    const getTime = (t: any) => t?.toMillis?.() || t || Date.now();

    const validOrders = orders.filter(o => o.status !== OrderStatus.CANCELLED);
    const completedOrders = orders.filter(o => o.status === OrderStatus.COMPLETED);

    const todayOrders = validOrders.filter(o => getTime(o.createdAt) >= startOfDay);
    const todayCompleted = completedOrders.filter(o => getTime(o.createdAt) >= startOfDay);

    const todayEarnings = todayCompleted.reduce((sum, o) => sum + o.totalAmount, 0);
    const totalEarnings = completedOrders.reduce((sum, o) => sum + o.totalAmount, 0);

    const itemCounts: Record<string, number> = {};
    validOrders.forEach(o => {
      o.items.forEach(i => {
        itemCounts[i.name] = (itemCounts[i.name] || 0) + i.quantity;
      });
    });

    const popularItems = Object.entries(itemCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    return {
      todayEarnings,
      totalEarnings,
      todayOrdersCount: todayOrders.length,
      totalOrdersCount: orders.length,
      popularItems
    };
  }, [orders]);

  return (
    <StoreContext.Provider value={{
      menu, orders, cart, tables, cafes, cafeFeatures, activeCafeId, setActiveCafeId, myOrderIds,
      requestCafeAccess, approveCafeRequest,
      addMenuItem, updateMenuItem, deleteMenuItem,
      addToCart, removeFromCart, updateCartQuantity, clearCart,
      addTable, removeTable,
      placeOrder, updateOrderStatus,
      addCafe, updateCafe, deleteCafe, updateCafeFeatures,
      analytics
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};