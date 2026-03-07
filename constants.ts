import { Category, MenuItem, Order, OrderStatus, PaymentMethod } from './types';

export const INITIAL_MENU: MenuItem[] = [
  // --- BIRYANI ---
  {
    id: 'b1',
    cafeId: 'cafe-1',
    name: 'Chicken Biryani (Regular)',
    description: 'Aromatic basmati rice cooked with tender chicken and spices.',
    price: 120,
    category: Category.BIRYANI,
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&q=80&w=400',
    available: true
  },
  {
    id: 'b2',
    cafeId: 'cafe-1',
    name: 'Chicken Biryani (Grand)',
    description: 'Large portion of our signature Chicken Biryani.',
    price: 230,
    category: Category.BIRYANI,
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&q=80&w=400',
    available: true
  },

  // --- ROLLS ---
  {
    id: 'r1',
    cafeId: 'cafe-1',
    name: 'Tandoori Chicken Sandwich (Regular)',
    description: 'Spicy tandoori chicken stuffing in a grilled sandwich.',
    price: 90,
    category: Category.ROLLS,
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=400',
    available: true
  },
  {
    id: 'r2',
    cafeId: 'cafe-1',
    name: 'Tandoori Chicken Sandwich (Grand)',
    description: 'Extra large tandoori chicken sandwich loaded with fillings.',
    price: 170,
    category: Category.ROLLS,
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=400',
    available: true
  },
  {
    id: 'r3',
    cafeId: 'cafe-1',
    name: 'Chicken Kheema Roll',
    description: 'Minced chicken cooked with spices rolled in a paratha.',
    price: 99,
    category: Category.ROLLS,
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&q=80&w=400',
    available: true
  },

  // --- VEG STARTERS ---
  {
    id: 'vs1',
    cafeId: 'cafe-1',
    name: 'Veg Manchurian (Wet)',
    description: 'Vegetable balls in spicy, tangy Manchurian sauce.',
    price: 100,
    category: Category.VEG_STARTERS,
    image: 'https://images.unsplash.com/photo-1625398407796-b3f7928d9040?auto=format&fit=crop&q=80&w=400',
    available: true
  },
  {
    id: 'vs2',
    cafeId: 'cafe-1',
    name: 'Veg Manchurian (Dry)',
    description: 'Crispy vegetable balls tossed with ginger and garlic.',
    price: 100,
    category: Category.VEG_STARTERS,
    image: 'https://images.unsplash.com/photo-1625398407796-b3f7928d9040?auto=format&fit=crop&q=80&w=400',
    available: true
  },
  {
    id: 'vs3',
    cafeId: 'cafe-1',
    name: 'French Fries',
    description: 'Classic salted crispy potato fries.',
    price: 90,
    category: Category.VEG_STARTERS,
    image: 'https://images.unsplash.com/photo-1541592106381-b31e9674c96b?auto=format&fit=crop&q=80&w=400',
    available: true
  },
  {
    id: 'vs4',
    cafeId: 'cafe-1',
    name: 'Pheri Pheri Fries',
    description: 'Fries tossed in spicy Peri Peri seasoning.',
    price: 100,
    category: Category.VEG_STARTERS,
    image: 'https://images.unsplash.com/photo-1541592106381-b31e9674c96b?auto=format&fit=crop&q=80&w=400',
    available: true
  },
  {
    id: 'vs5',
    cafeId: 'cafe-1',
    name: 'Chilli Paneer',
    description: 'Cottage cheese cubes tossed in spicy chilli sauce.',
    price: 150,
    category: Category.VEG_STARTERS,
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&q=80&w=400',
    available: true
  },

  // --- NON-VEG STARTERS ---
  {
    id: 'nvs1',
    cafeId: 'cafe-1',
    name: 'Chicken Manchurian (Dry)',
    description: 'Crispy chicken chunks in Manchurian spices.',
    price: 120,
    category: Category.NON_VEG_STARTERS,
    image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&q=80&w=400',
    available: true
  },
  {
    id: 'nvs2',
    cafeId: 'cafe-1',
    name: 'Chicken Manchurian (Wet)',
    description: 'Chicken in gravy Manchurian style.',
    price: 120,
    category: Category.NON_VEG_STARTERS,
    image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&q=80&w=400',
    available: true
  },
  {
    id: 'nvs3',
    cafeId: 'cafe-1',
    name: 'Chilli Chicken',
    description: 'Boneless chicken tossed with green chillies and soy sauce.',
    price: 130,
    category: Category.NON_VEG_STARTERS,
    image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&q=80&w=400',
    available: true
  },
  {
    id: 'nvs4',
    cafeId: 'cafe-1',
    name: 'Chicken Lollipop',
    description: 'Deep fried chicken drummettes.',
    price: 140,
    category: Category.NON_VEG_STARTERS,
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=400',
    available: true
  },
  {
    id: 'nvs5',
    cafeId: 'cafe-1',
    name: 'Chicken 65',
    description: 'Spicy, deep-fried chicken dish.',
    price: 150,
    category: Category.NON_VEG_STARTERS,
    image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&q=80&w=400',
    available: true
  },

  // --- VEG FAST FOOD ---
  {
    id: 'vff1',
    cafeId: 'cafe-1',
    name: 'Veg Fried Rice (Half)',
    description: 'Stir fried rice with vegetables (Half Portion).',
    price: 60,
    category: Category.VEG_FAST_FOOD,
    image: 'https://images.unsplash.com/photo-1603133872878-684f10842619?auto=format&fit=crop&q=80&w=400',
    available: true
  },
  {
    id: 'vff2',
    cafeId: 'cafe-1',
    name: 'Veg Fried Rice (Full)',
    description: 'Stir fried rice with vegetables (Full Portion).',
    price: 100,
    category: Category.VEG_FAST_FOOD,
    image: 'https://images.unsplash.com/photo-1603133872878-684f10842619?auto=format&fit=crop&q=80&w=400',
    available: true
  },
  {
    id: 'vff3',
    cafeId: 'cafe-1',
    name: 'Schezwan Fried Rice (Full)',
    description: 'Spicy schezwan fried rice.',
    price: 140,
    category: Category.VEG_FAST_FOOD,
    image: 'https://images.unsplash.com/photo-1603133872878-684f10842619?auto=format&fit=crop&q=80&w=400',
    available: true
  },
  {
    id: 'vff4',
    cafeId: 'cafe-1',
    name: 'Veg Hakka Noodles (Full)',
    description: 'Classic Hakka noodles with veggies.',
    price: 110,
    category: Category.VEG_FAST_FOOD,
    image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&q=80&w=400',
    available: true
  },

  // --- NON-VEG FAST FOOD ---
  {
    id: 'nvff1',
    cafeId: 'cafe-1',
    name: 'Chicken Fried Rice (Full)',
    description: 'Fried rice loaded with chicken chunks.',
    price: 140,
    category: Category.NON_VEG_FAST_FOOD,
    image: 'https://images.unsplash.com/photo-1603133872878-684f10842619?auto=format&fit=crop&q=80&w=400',
    available: true
  },
  {
    id: 'nvff2',
    cafeId: 'cafe-1',
    name: 'Schezwan Chicken Noodles (Full)',
    description: 'Spicy noodles with chicken.',
    price: 160,
    category: Category.NON_VEG_FAST_FOOD,
    image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&q=80&w=400',
    available: true
  },
  {
    id: 'nvff3',
    cafeId: 'cafe-1',
    name: 'Egg Fried Rice (Full)',
    description: 'Fried rice with scrambled eggs.',
    price: 110,
    category: Category.NON_VEG_FAST_FOOD,
    image: 'https://images.unsplash.com/photo-1603133872878-684f10842619?auto=format&fit=crop&q=80&w=400',
    available: true
  },

  // --- BREAD OMELETTS ---
  {
    id: 'bo1',
    cafeId: 'cafe-1',
    name: 'Plain Bread Omelett',
    description: 'Simple and classic bread omelette.',
    price: 50,
    category: Category.BREAD_OMELETTS,
    image: 'https://images.unsplash.com/photo-1587486913049-53fc88980fa1?auto=format&fit=crop&q=80&w=400',
    available: true
  },
  {
    id: 'bo2',
    cafeId: 'cafe-1',
    name: 'Chicken Cheese Omelett',
    description: 'Omelette stuffed with chicken and cheese.',
    price: 85,
    category: Category.BREAD_OMELETTS,
    image: 'https://images.unsplash.com/photo-1587486913049-53fc88980fa1?auto=format&fit=crop&q=80&w=400',
    available: true
  },

  // --- PARATAS ---
  {
    id: 'p1',
    cafeId: 'cafe-1',
    name: 'Aloo Parata',
    description: 'Stuffed potato paratha served with curd.',
    price: 50,
    category: Category.PARATAS,
    image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&q=80&w=400',
    available: true
  },
  {
    id: 'p2',
    cafeId: 'cafe-1',
    name: 'Chicken Parata',
    description: 'Paratha stuffed with spiced chicken.',
    price: 70,
    category: Category.PARATAS,
    image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&q=80&w=400',
    available: true
  },
  {
    id: 'p3',
    cafeId: 'cafe-1',
    name: 'Egg Burji',
    description: 'Scrambled eggs with onions and spices.',
    price: 30,
    category: Category.PARATAS,
    image: 'https://images.unsplash.com/photo-1566312608541-66fc1063a586?auto=format&fit=crop&q=80&w=400',
    available: true
  }
];

// Helper to generate some dummy past orders for the analytics to look good
const generatePastOrders = (): Order[] => {
  const now = Date.now();
  const day = 86400000;
  return [
    {
      id: 'ORD-1001',
      cafeId: 'cafe-1',
      items: [{ ...INITIAL_MENU[0], quantity: 2 }, { ...INITIAL_MENU[5], quantity: 1 }],
      totalAmount: 370,
      status: OrderStatus.COMPLETED,
      paymentMethod: PaymentMethod.UPI,
      createdAt: now - (day * 0.1), // Today
      isPaid: true
    },
    {
      id: 'ORD-1002',
      cafeId: 'cafe-1',
      items: [{ ...INITIAL_MENU[2], quantity: 1 }, { ...INITIAL_MENU[15], quantity: 1 }],
      totalAmount: 175,
      status: OrderStatus.COMPLETED,
      paymentMethod: PaymentMethod.CASH,
      createdAt: now - (day * 2), // 2 days ago
      isPaid: true
    },
    {
      id: 'ORD-1003',
      cafeId: 'cafe-1',
      items: [{ ...INITIAL_MENU[8], quantity: 2 }],
      totalAmount: 300,
      status: OrderStatus.CANCELLED,
      paymentMethod: PaymentMethod.CARD,
      createdAt: now - (day * 0.5), // Today
      isPaid: false
    }
  ];
};

export const INITIAL_ORDERS: Order[] = generatePastOrders();
