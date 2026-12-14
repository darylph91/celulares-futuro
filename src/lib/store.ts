import type { Product, User, Order, CartItem } from '@/types';

function getCurrentISOString(): string {
  if (typeof window === 'undefined') {
    // During prerendering/SSR, return a fixed date
    return '2024-01-15T10:00:00Z';
  }
  return new Date().toISOString();
}

const STORAGE_KEYS = {
  PRODUCTS: 'celulares_products',
  USERS: 'celulares_users',
  ORDERS: 'celulares_orders',
  CART: 'celulares_cart',
  AUTH_TOKEN: 'celulares_auth',
} as const;

const sampleProducts: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max',
    description: 'El smartphone más avanzado de Apple con chip A17 Pro, cámara principal de 48MP, pantalla Super Retina XDR de 6.7" y cuerpo de titanio.',
    price: 1299999,
    originalPrice: 1399999,
    category: 'celulares',
    images: [
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&auto=format&fit=crop',
    ],
    specifications: {
      'Pantalla': '6.7" Super Retina XDR',
      'Procesador': 'A17 Pro',
      'Cámara': '48MP + 12MP + 12MP',
      'Batería': 'Hasta 29 horas de video',
      'Almacenamiento': '256GB / 512GB / 1TB',
      'Material': 'Titanio grado aeroespacial',
    },
    stock: 15,
    featured: true,
    tags: ['nuevo', 'premium', 'apple'],
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '2',
    name: 'Samsung Galaxy S24 Ultra',
    description: 'Potencia y versatilidad con Galaxy AI, S Pen integrado, cámara de 200MP y pantalla Dynamic AMOLED 2X de 6.8".',
    price: 1199999,
    originalPrice: 1299999,
    category: 'celulares',
    images: [
      'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&auto=format&fit=crop',
    ],
    specifications: {
      'Pantalla': '6.8" Dynamic AMOLED 2X',
      'Procesador': 'Snapdragon 8 Gen 3',
      'Cámara': '200MP + 50MP + 12MP + 10MP',
      'Batería': '5000 mAh',
      'Almacenamiento': '256GB / 512GB / 1TB',
      'S Pen': 'Integrado',
    },
    stock: 20,
    featured: true,
    tags: ['nuevo', 'premium', 'samsung', 'ai'],
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '3',
    name: 'Google Pixel 8 Pro',
    description: 'La mejor experiencia de Android puro con IA integrada, cámara de 50MP y 7 años de actualizaciones.',
    price: 899999,
    category: 'celulares',
    images: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop',
    ],
    specifications: {
      'Pantalla': '6.7" Super Actua LTPO',
      'Procesador': 'Google Tensor G3',
      'Cámara': '50MP + 48MP + 48MP',
      'Batería': '5050 mAh',
      'Almacenamiento': '128GB / 256GB / 512GB',
      'Actualizaciones': '7 años OS + seguridad',
    },
    stock: 12,
    featured: true,
    tags: ['google', 'ai', 'camera'],
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '4',
    name: 'Xiaomi 14 Ultra',
    description: 'Fotografía profesional en tu bolsillo con sistema óptico Leica, sensor de 1" y apertura variable.',
    price: 999999,
    category: 'celulares',
    images: [
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&auto=format&fit=crop',
    ],
    specifications: {
      'Pantalla': '6.73" LTPO AMOLED 144Hz',
      'Procesador': 'Snapdragon 8 Gen 3',
      'Cámara': '50MP (1") + 50MP + 50MP + 50MP',
      'Batería': '5300 mAh + 90W cable + 80W wireless',
      'Almacenamiento': '512GB / 1TB',
      'Óptica': 'Leica Summilux',
    },
    stock: 8,
    featured: false,
    tags: ['xiaomi', 'camera', 'leica'],
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '5',
    name: 'AirPods Pro 2da Gen (USB-C)',
    description: 'Cancelación de ruido activa 2x mejor, audio espacial personalizado y estuche con carga MagSafe/USB-C.',
    price: 249999,
    category: 'accesorios',
    images: [
      'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=800&auto=format&fit=crop',
    ],
    specifications: {
      'Cancelación': 'Activa 2x mejor',
      'Audio': 'Espacial con seguimiento cabeza',
      'Batería': '6h (30h con estuche)',
      'Carga': 'USB-C / MagSafe / Qi2',
      'Resistencia': 'IP54',
      'Chip': 'H2',
    },
    stock: 30,
    featured: true,
    tags: ['apple', 'audio', 'nuevo'],
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '6',
    name: 'Samsung Galaxy Watch 6 Classic',
    description: 'Reloj inteligente premium con bisel giratorio, sensor de salud avanzado y Wear OS 4.',
    price: 399999,
    category: 'accesorios',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop',
    ],
    specifications: {
      'Pantalla': '1.47" Super AMOLED',
      'Procesador': 'Exynos W930',
      'Batería': '425 mAh (hasta 40h)',
      'Sensores': 'BioActive (HR, ECG, BIA, Temp)',
      'Resistencia': '5ATM + IP68 / MIL-STD-810H',
      'Conectividad': 'LTE / Bluetooth / WiFi',
    },
    stock: 18,
    featured: true,
    tags: ['samsung', 'wearable', 'salud'],
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '7',
    name: 'Cargador GaN 100W 4 Puertos',
    description: 'Carga ultrarrápida para laptop, teléfono y accesorios simultáneamente. Tecnología GaN de 3ra generación.',
    price: 59999,
    category: 'accesorios',
    images: [
      'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&auto=format&fit=crop',
    ],
    specifications: {
      'Potencia': '100W máx (PD 3.0 / QC 4+)',
      'Puertos': '2x USB-C + 2x USB-A',
      'Tecnología': 'GaN III',
      'Tamaño': '65 x 65 x 33 mm',
      'Protección': 'Sobretensión, sobrecorriente, temperatura',
      'Certificaciones': 'CE, FCC, RoHS',
    },
    stock: 50,
    featured: false,
    tags: ['cargador', 'gan', 'rapido'],
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '8',
    name: 'Funda MagSafe Transparente',
    description: 'Protección militar con imanes MagSafe perfectos, anti-amarilleo y agarre mejorado.',
    price: 29999,
    originalPrice: 39999,
    category: 'accesorios',
    images: [
      'https://images.unsplash.com/photo-1601593346740-925612772716?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1601593346740-925612772716?w=800&auto=format&fit=crop',
    ],
    specifications: {
      'Material': 'TPU + PC anti-amarilleo',
      'Protección': 'Militar (MIL-STD-810G)',
      'MagSafe': 'Imanes N52 alineados',
      'Compatibilidad': 'iPhone 12/13/14/15 series',
      'Agarre': 'Textura micro-puntos',
      'Garantía': 'Vida útil',
    },
    stock: 100,
    featured: false,
    tags: ['funda', 'magsafe', 'oferta'],
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '9',
    name: 'Protección de Pantalla Privacidad 2.5D',
    description: 'Vidrio templado 9H con filtro de privacidad lateral 30°, oleofóbico y fácil instalación.',
    price: 19999,
    category: 'accesorios',
    images: [
      'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=800&auto=format&fit=crop',
    ],
    specifications: {
      'Dureza': '9H',
      'Privacidad': '30° lateral',
      'Transparencia': '95% (frontal)',
      'Tratamiento': 'Oleofóbico + Anti-huellas',
      'Instalación': 'Kit alineador incluido',
      'Compatibilidad': 'Modelos principales iPhone/Samsung',
    },
    stock: 200,
    featured: false,
    tags: ['protector', 'privacidad', 'vidrio'],
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '10',
    name: 'Reparación Pantalla iPhone (Original)',
    description: 'Cambio de pantalla con repuestos originales Apple, garantía 90 días, realizado por técnicos certificados.',
    price: 189999,
    category: 'servicios',
    images: [
      'https://images.unsplash.com/photo-1585789810166-3b03d5c39e0e?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1585789810166-3b03d5c39e0e?w=800&auto=format&fit=crop',
    ],
    specifications: {
      'Repuesto': 'Original Apple',
      'Garantía': '90 días',
      'Tiempo': '1-2 horas',
      'Técnico': 'Certificado Apple',
      'Diagnóstico': 'Gratis previo',
      'Modelos': 'iPhone 11 en adelante',
    },
    stock: 999,
    featured: true,
    tags: ['reparacion', 'pantalla', 'original', 'garantia'],
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '11',
    name: 'Cambio Batería Samsung (Original)',
    description: 'Sustitución de batería con repuesto original Samsung, calibración incluida, garantía 6 meses.',
    price: 89999,
    category: 'servicios',
    images: [
      'https://images.unsplash.com/photo-1585789810166-3b03d5c39e0e?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1585789810166-3b03d5c39e0e?w=800&auto=format&fit=crop',
    ],
    specifications: {
      'Repuesto': 'Original Samsung',
      'Garantía': '6 meses',
      'Tiempo': '45-60 min',
      'Incluye': 'Calibración + Prueba estrés',
      'Técnico': 'Certificado Samsung',
      'Modelos': 'Galaxy S20 en adelante',
    },
    stock: 999,
    featured: false,
    tags: ['reparacion', 'bateria', 'samsung'],
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '12',
    name: 'Limpieza Profunda + Mantenimiento',
    description: 'Limpieza ultrasónica, pasta térmica, revisión conectores, testeo completo y reporte de estado.',
    price: 39999,
    category: 'servicios',
    images: [
      'https://images.unsplash.com/photo-1585789810166-3b03d5c39e0e?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1585789810166-3b03d5c39e0e?w=800&auto=format&fit=crop',
    ],
    specifications: {
      'Incluye': 'Ultrasónica + Pasta térmica + Test completo',
      'Tiempo': '2-3 horas',
      'Reporte': 'Estado componente por componente',
      'Garantía': '30 días en trabajo',
      'Ideal': 'Mantenimiento preventivo anual',
      'Dispositivos': 'Celulares, tablets, laptops',
    },
    stock: 999,
    featured: false,
    tags: ['mantenimiento', 'limpieza', 'preventivo'],
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
];

const sampleUsers: User[] = [
  {
    id: 'admin-1',
    email: 'admin@celularesfuturo.com',
    name: 'Administrador',
    role: 'admin',
    createdAt: '2024-01-01T00:00:00Z',
  },
];

function getFromStorage<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function getFromStorageTyped<T>(key: string, defaultValue: T): T {
  return getFromStorage(key, defaultValue);
}

function setToStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('Error saving to localStorage:', e);
  }
}

export function initializeStore(): void {
  if (typeof window === 'undefined') return;
  if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
    setToStorage(STORAGE_KEYS.PRODUCTS, sampleProducts);
  }
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    setToStorage(STORAGE_KEYS.USERS, sampleUsers);
  }
  if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
    setToStorage(STORAGE_KEYS.ORDERS, []);
  }
}

export const productStore = {
  getAll: (): Product[] => getFromStorage(STORAGE_KEYS.PRODUCTS, sampleProducts),
  getById: (id: string): Product | undefined => 
    getFromStorage(STORAGE_KEYS.PRODUCTS, sampleProducts).find(p => p.id === id),
  getByCategory: (category: Product['category']): Product[] => 
    getFromStorage(STORAGE_KEYS.PRODUCTS, sampleProducts).filter(p => p.category === category),
  getFeatured: (): Product[] => 
    getFromStorage(STORAGE_KEYS.PRODUCTS, sampleProducts).filter(p => p.featured),
  search: (query: string): Product[] => {
    const products = getFromStorage(STORAGE_KEYS.PRODUCTS, sampleProducts);
    const q = query.toLowerCase();
    return products.filter(p => 
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q))
    );
  },
  create: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Product => {
    const products = getFromStorage(STORAGE_KEYS.PRODUCTS, sampleProducts);
    const newProduct: Product = {
      ...product,
      id: crypto.randomUUID(),
      createdAt: getCurrentISOString(),
      updatedAt: getCurrentISOString(),
    };
    setToStorage(STORAGE_KEYS.PRODUCTS, [...products, newProduct]);
    return newProduct;
  },
  update: (id: string, updates: Partial<Product>): Product | undefined => {
    const products = getFromStorage(STORAGE_KEYS.PRODUCTS, sampleProducts);
    const index = products.findIndex(p => p.id === id);
    if (index === -1) return undefined;
    const updated = { ...products[index], ...updates, updatedAt: getCurrentISOString() };
    products[index] = updated;
    setToStorage(STORAGE_KEYS.PRODUCTS, products);
    return updated;
  },
  delete: (id: string): boolean => {
    const products = getFromStorage(STORAGE_KEYS.PRODUCTS, sampleProducts);
    const filtered = products.filter(p => p.id !== id);
    if (filtered.length === products.length) return false;
    setToStorage(STORAGE_KEYS.PRODUCTS, filtered);
    return true;
  },
};

export const userStore = {
  getAll: (): User[] => getFromStorage(STORAGE_KEYS.USERS, sampleUsers),
  getByEmail: (email: string): User | undefined => 
    getFromStorage(STORAGE_KEYS.USERS, sampleUsers).find(u => u.email === email),
  getById: (id: string): User | undefined => 
    getFromStorage(STORAGE_KEYS.USERS, sampleUsers).find(u => u.id === id),
  create: (user: Omit<User, 'id' | 'createdAt'>): User => {
    const users = getFromStorage(STORAGE_KEYS.USERS, sampleUsers);
    const newUser: User = {
      ...user,
      id: crypto.randomUUID(),
      createdAt: getCurrentISOString(),
    };
    setToStorage(STORAGE_KEYS.USERS, [...users, newUser]);
    return newUser;
  },
};

export const orderStore = {
  getAll: (): Order[] => getFromStorage(STORAGE_KEYS.ORDERS, [] as Order[]),
  getByUserId: (userId: string): Order[] => 
    getFromStorage(STORAGE_KEYS.ORDERS, [] as Order[]).filter(o => o.userId === userId),
  getById: (id: string): Order | undefined => 
    getFromStorage(STORAGE_KEYS.ORDERS, [] as Order[]).find(o => o.id === id),
  create: (order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Order => {
    const orders = getFromStorage(STORAGE_KEYS.ORDERS, [] as Order[]);
    const newOrder: Order = {
      ...order,
      id: crypto.randomUUID(),
      createdAt: getCurrentISOString(),
      updatedAt: getCurrentISOString(),
    };
    setToStorage(STORAGE_KEYS.ORDERS, [...orders, newOrder]);
    return newOrder;
  },
  updateStatus: (id: string, status: Order['status']): Order | undefined => {
    const orders = getFromStorage(STORAGE_KEYS.ORDERS, [] as Order[]);
    const index = orders.findIndex(o => o.id === id);
    if (index === -1) return undefined;
    orders[index] = { ...orders[index], status, updatedAt: getCurrentISOString() };
    setToStorage(STORAGE_KEYS.ORDERS, orders);
    return orders[index];
  },
};

export const cartStore = {
  get: (): CartItem[] => getFromStorage(STORAGE_KEYS.CART, [] as CartItem[]),
  set: (items: CartItem[]): void => setToStorage(STORAGE_KEYS.CART, items),
  add: (product: Product, quantity = 1): CartItem[] => {
    const cart = getFromStorage(STORAGE_KEYS.CART, [] as CartItem[]);
    const existing = cart.find(item => item.product.id === product.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({ product, quantity });
    }
    setToStorage(STORAGE_KEYS.CART, cart);
    return cart;
  },
  remove: (productId: string): CartItem[] => {
    const cart = getFromStorage(STORAGE_KEYS.CART, [] as CartItem[]).filter(item => item.product.id !== productId);
    setToStorage(STORAGE_KEYS.CART, cart);
    return cart;
  },
  updateQuantity: (productId: string, quantity: number): CartItem[] => {
    const cart = getFromStorage(STORAGE_KEYS.CART, [] as CartItem[]);
    const item = cart.find(i => i.product.id === productId);
    if (item) {
      if (quantity <= 0) {
        return cartStore.remove(productId);
      }
      item.quantity = quantity;
      setToStorage(STORAGE_KEYS.CART, cart);
    }
    return cart;
  },
  clear: (): void => setToStorage(STORAGE_KEYS.CART, [] as CartItem[]),
};

export const authStore = {
  getToken: (): string | null => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  },
  setToken: (token: string): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
  },
  clearToken: (): void => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
  },
  getCurrentUser: (): User | null => {
    const token = authStore.getToken();
    if (!token) return null;
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return userStore.getById(payload.userId) || null;
    } catch {
      return null;
    }
  },
  login: (email: string, password: string): { user: User; token: string } | null => {
    const user = userStore.getByEmail(email);
    if (!user || password !== 'admin123') return null;
    const token = btoa(JSON.stringify({ userId: user.id, exp: Date.now() + 86400000 }));
    authStore.setToken(token);
    return { user, token };
  },
  logout: (): void => authStore.clearToken(),
};