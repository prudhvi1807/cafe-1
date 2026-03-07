export enum Role {
  SUPER_ADMIN = 'SUPER_ADMIN',
  CAFE_OWNER = 'CAFE_OWNER',
  CUSTOMER = 'CUSTOMER',
  PENDING = 'PENDING'
}

export enum Category {
  BIRYANI = 'Biryani',
  ROLLS = 'Rolls',
  VEG_STARTERS = 'Veg Starters',
  NON_VEG_STARTERS = 'Non-Veg Starters',
  VEG_FAST_FOOD = 'Veg Fast Food',
  NON_VEG_FAST_FOOD = 'Non-Veg Fast Food',
  BREAD_OMELETTS = 'Bread Omeletts',
  PARATAS = 'Paratas'
}

export enum OrderStatus {
  PENDING = 'pending',
  PREPARING = 'preparing',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}

export enum PaymentMethod {
  CASH = 'Cash',
  UPI = 'UPI',
  CARD = 'Card'
}

export interface User {
  id: string; // Firebase UID
  name: string;
  email: string;
  phone?: string;
  profileCompleted?: boolean;
  role: Role;
  cafeId?: string; // Null if SUPER_ADMIN or PENDING
}

export interface Cafe {
  id: string;
  name: string;
  ownerId: string;
  address: string;
  createdAt: number;
  status: 'pending' | 'live' | 'suspended';
  subscriptionPlan: 'basic' | 'pro' | 'enterprise';
}

export interface CafeFeatures {
  id: string;
  cafeId: string;
  menuManagement: boolean;
  orderManagement: boolean;
  posSystem: boolean;
  qrMenu: boolean;
  analytics: boolean;
  revenueDashboard: boolean;
}

export interface Table {
  id: string;
  cafeId: string;
  number: string;
}

export interface MenuItem {
  id: string;
  cafeId: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  available: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Order {
  id: string;
  cafeId: string;
  items: CartItem[];
  totalAmount: number;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  tableNumber?: string; // For dine-in
  customerName?: string; // Optional for walk-ins
  customerPhone?: string; // Contact number
  deliveryAddress?: string; // Delivery address for parcels
  createdAt: any; // Firebase Timestamp or serverTimestamp()
  isPaid: boolean;
}

export interface AnalyticsData {
  todayEarnings: number;
  totalEarnings: number;
  todayOrdersCount: number;
  totalOrdersCount: number;
  popularItems: { name: string; count: number }[];
}