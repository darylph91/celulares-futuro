'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Search, Filter, ChevronDown, ChevronUp, Edit, Trash2, Eye, LayoutDashboard, Box, ShoppingBag, Settings, Users, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Dropdown';
import { Modal } from '@/components/ui/Modal';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { productStore, orderStore, userStore } from '@/lib/store';
import { useAuth } from '@/context/AuthContext';
import type { Product, ProductCategory } from '@/types';
import { formatPrice, formatDate } from '@/lib/utils';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const categories: { value: ProductCategory; label: string }[] = [
  { value: 'celulares', label: 'Celulares' },
  { value: 'accesorios', label: 'Accesorios' },
  { value: 'servicios', label: 'Servicios' },
];

const initialFormState = {
  name: '',
  description: '',
  price: 0,
  originalPrice: '',
  category: 'celulares' as ProductCategory,
  images: [''],
  specifications: {} as Record<string, string>,
  stock: 0,
  featured: false,
  tags: '',
};

export default function AdminDashboard() {
  const router = useRouter();
  const { user, isAdmin, isLoading: authLoading } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'users'>('products');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<ProductCategory | 'all'>('all');
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState(initialFormState);
  const [specsKeys, setSpecsKeys] = useState<string[]>(['']);
  const [specsValues, setSpecsValues] = useState<string[]>(['']);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imageInputs, setImageInputs] = useState<string[]>(['']);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  useEffect(() => {
    if (authLoading) return;
    if (!isAdmin) {
      router.push('/');
      return;
    }
    loadData();
  }, [isAdmin, authLoading, router]);

  const loadData = () => {
    setProducts(productStore.getAll());
    if (typeof window !== 'undefined') {
      setOrders(orderStore.getAll().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    } else {
      setOrders(orderStore.getAll());
    }
    setUsers(userStore.getAll());
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const specs: Record<string, string> = {};
    specsKeys.forEach((key, i) => {
      if (key.trim() && specsValues[i]?.trim()) {
        specs[key.trim()] = specsValues[i].trim();
      }
    });

    const images = imageInputs.filter(img => img.trim());

    const productData = {
      name: formData.name,
      description: formData.description,
      price: formData.price,
      originalPrice: formData.originalPrice ? Number(formData.originalPrice) : undefined,
      category: formData.category,
      images,
      specifications: Object.keys(specs).length > 0 ? specs : undefined,
      stock: formData.stock,
      featured: formData.featured,
      tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
    };

    if (editingProduct) {
      productStore.update(editingProduct.id, productData);
    } else {
      productStore.create(productData);
    }

    resetForm();
    loadData();
    setIsSubmitting(false);
  };

  const resetForm = () => {
    setFormData(initialFormState);
    setSpecsKeys(['']);
    setSpecsValues(['']);
    setImageInputs(['']);
    setEditingProduct(null);
    setShowForm(false);
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      originalPrice: product.originalPrice?.toString() || '',
      category: product.category,
      images: product.images,
      specifications: product.specifications || {},
      stock: product.stock,
      featured: product.featured,
      tags: product.tags.join(', '),
    });
    setSpecsKeys(Object.keys(product.specifications || {}).length > 0 ? Object.keys(product.specifications || {}) : ['']);
    setSpecsValues(Object.values(product.specifications || {}).length > 0 ? Object.values(product.specifications || {}) : ['']);
    setImageInputs(product.images.length > 0 ? product.images : ['']);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    productStore.delete(id);
    loadData();
    setDeleteConfirm(null);
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || p.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const stats = {
    totalProducts: products.length,
    totalOrders: orders.length,
    totalUsers: users.length,
    totalRevenue: orders.reduce((sum, o) => sum + o.total, 0),
    pendingOrders: orders.filter(o => o.status === 'pending').length,
    lowStock: products.filter(p => p.stock > 0 && p.stock <= 5).length,
  };

  if (authLoading || !isAdmin) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <div className="animate-pulse text-gray-600 dark:text-gray-400">Cargando panel de administración...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="container-custom py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Panel de Administración</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">Gestiona productos, pedidos y usuarios</p>
          </div>
          <Link href="/">
            <Button variant="outline">
              <LayoutDashboard className="w-4 h-4 mr-2" />
              Ver tienda
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Productos" value={stats.totalProducts} icon={Box} color="indigo" />
          <StatCard title="Pedidos" value={stats.totalOrders} icon={ShoppingBag} color="blue" subtitle={`${stats.pendingOrders} pendientes`} />
          <StatCard title="Usuarios" value={stats.totalUsers} icon={Users} color="green" />
          <StatCard title="Ingresos" value={formatPrice(stats.totalRevenue)} icon={Settings} color="amber" subtitle={`${stats.lowStock} productos stock bajo`} />
        </div>

        <div className="bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 overflow-hidden">
          <div className="border-b border-gray-200/50 dark:border-gray-700/50">
            <nav className="flex gap-4 px-6" aria-label="Pestañas de administración">
              {[
                { id: 'products', label: 'Productos', icon: Box },
                { id: 'orders', label: 'Pedidos', icon: ShoppingBag },
                { id: 'users', label: 'Usuarios', icon: Users },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={cn(
                    'flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-t-xl transition-colors border-b-2 -mb-px',
                    activeTab === tab.id
                      ? 'text-indigo-600 dark:text-indigo-400 border-indigo-500'
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                  )}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'products' && (
              <ProductsTab
                products={filteredProducts}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                categoryFilter={categoryFilter}
                setCategoryFilter={setCategoryFilter}
                onAdd={() => { resetForm(); setShowForm(true); }}
                onEdit={handleEdit}
                onDelete={setDeleteConfirm}
              />
            )}
            {activeTab === 'orders' && (
              <OrdersTab orders={orders} />
            )}
            {activeTab === 'users' && (
              <UsersTab users={users} />
            )}
          </div>
        </div>
      </div>

      <ProductFormModal
        isOpen={showForm}
        onClose={resetForm}
        formData={formData}
        setFormData={setFormData}
        specsKeys={specsKeys}
        setSpecsKeys={setSpecsKeys}
        specsValues={specsValues}
        setSpecsValues={setSpecsValues}
        imageInputs={imageInputs}
        setImageInputs={setImageInputs}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        editingProduct={editingProduct}
      />

      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="¿Eliminar producto?"
        size="sm"
      >
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Esta acción no se puede deshacer. El producto se eliminará permanentemente.
        </p>
        <div className="flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setDeleteConfirm(null)}>Cancelar</Button>
          <Button variant="destructive" onClick={() => handleDelete(deleteConfirm!)}>Eliminar</Button>
        </div>
      </Modal>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, color, subtitle }: { 
  title: string; 
  value: string | number; 
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  subtitle?: string;
}) {
  const colors = {
    indigo: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400',
    blue: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
    green: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
    amber: 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400',
  };

  return (
    <Card variant="glass" padding="lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
          {subtitle && <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{subtitle}</p>}
        </div>
        <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', colors[color as keyof typeof colors])}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </Card>
  );
}

function ProductsTab({ products, searchQuery, setSearchQuery, categoryFilter, setCategoryFilter, onAdd, onEdit, onDelete }: { 
  products: Product[]; 
  searchQuery: string; 
  setSearchQuery: (q: string) => void; 
  categoryFilter: ProductCategory | 'all'; 
  setCategoryFilter: (c: ProductCategory | 'all') => void; 
  onAdd: () => void; 
  onEdit: (p: Product) => void; 
  onDelete: (id: string) => void; 
}) {
  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar productos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <Select
          options={[
            { value: 'all', label: 'Todas' },
            { value: 'celulares', label: 'Celulares' },
            { value: 'accesorios', label: 'Accesorios' },
            { value: 'servicios', label: 'Servicios' },
          ]}
          value={categoryFilter}
          onChange={(value) => setCategoryFilter(value as ProductCategory | 'all')}
          placeholder="Categoría"
          className="w-full sm:w-48"
        />
        <Button onClick={onAdd} className="whitespace-nowrap">
          <Plus className="w-4 h-4 mr-2" />
          Nuevo producto
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full" role="table">
          <thead>
            <tr className="border-b border-gray-200/50 dark:border-gray-700/50">
              <th className="text-left p-3 font-medium text-gray-600 dark:text-gray-400">Producto</th>
              <th className="text-left p-3 font-medium text-gray-600 dark:text-gray-400 hidden md:table-cell">Categoría</th>
              <th className="text-left p-3 font-medium text-gray-600 dark:text-gray-400">Precio</th>
              <th className="text-left p-3 font-medium text-gray-600 dark:text-gray-400 hidden lg:table-cell">Stock</th>
              <th className="text-left p-3 font-medium text-gray-600 dark:text-gray-400">Estado</th>
              <th className="text-right p-3 font-medium text-gray-600 dark:text-gray-400">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id} className="border-b border-gray-200/30 dark:border-gray-700/30 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                <td className="p-3">
                  <div className="flex items-center gap-3">
                    <img src={product.images[0]} alt={product.name} className="w-12 h-12 rounded-xl object-cover" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{product.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">ID: {product.id.slice(0, 8)}</p>
                    </div>
                  </div>
                </td>
                <td className="p-3 hidden md:table-cell">
                  <Badge variant="default" size="sm">
                    {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
                  </Badge>
                </td>
                <td className="p-3 font-medium text-gray-900 dark:text-white">{formatPrice(product.price)}</td>
                <td className="p-3 hidden lg:table-cell">
                  <span className={cn(
                    'text-sm',
                    product.stock === 0 ? 'text-red-600' : product.stock <= 5 ? 'text-amber-600' : 'text-green-600'
                  )}>
                    {product.stock === 999 ? 'Ilimitado' : product.stock === 0 ? 'Sin stock' : product.stock}
                  </span>
                </td>
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    {product.featured && <Badge variant="premium" size="sm" dot>Premium</Badge>}
                    {product.originalPrice && product.originalPrice > product.price && (
                      <Badge variant="sale" size="sm">Oferta</Badge>
                    )}
                    {product.tags.includes('nuevo') && <Badge variant="new" size="sm">Nuevo</Badge>}
                  </div>
                </td>
                <td className="p-3 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="ghost" size="sm" onClick={() => onEdit(product)} aria-label={`Editar ${product.name}`}>
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => onDelete(product.id)} aria-label={`Eliminar ${product.name}`}>
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center py-12 text-gray-500 dark:text-gray-400">
                  No se encontraron productos
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function OrdersTab({ orders }: { orders: Array<{ id: string; shippingAddress: { fullName: string; email?: string }; items: any[]; total: number; status: string; paymentMethod: string; createdAt: string }> }) {
  const statusColors: Record<string, string> = {
    pending: 'warning',
    processing: 'info',
    shipped: 'default',
    delivered: 'success',
    cancelled: 'danger',
  };

  const statusLabels: Record<string, string> = {
    pending: 'Pendiente',
    processing: 'Procesando',
    shipped: 'Enviado',
    delivered: 'Entregado',
    cancelled: 'Cancelado',
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full" role="table">
        <thead>
          <tr className="border-b border-gray-200/50 dark:border-gray-700/50">
            <th className="text-left p-3 font-medium text-gray-600 dark:text-gray-400">Pedido</th>
            <th className="text-left p-3 font-medium text-gray-600 dark:text-gray-400">Cliente</th>
            <th className="text-left p-3 font-medium text-gray-600 dark:text-gray-400">Productos</th>
            <th className="text-left p-3 font-medium text-gray-600 dark:text-gray-400">Total</th>
            <th className="text-left p-3 font-medium text-gray-600 dark:text-gray-400">Estado</th>
            <th className="text-left p-3 font-medium text-gray-600 dark:text-gray-400">Fecha</th>
            <th className="text-right p-3 font-medium text-gray-600 dark:text-gray-400">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(order => (
            <tr key={order.id} className="border-b border-gray-200/30 dark:border-gray-700/30">
              <td className="p-3 font-mono text-sm text-gray-900 dark:text-white">{order.id.slice(0, 12)}...</td>
              <td className="p-3">
                <p className="font-medium text-gray-900 dark:text-white">{order.shippingAddress.fullName}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{order.shippingAddress.email || 'Invitado'}</p>
              </td>
              <td className="p-3 text-sm text-gray-600 dark:text-gray-400">{order.items.length} items</td>
              <td className="p-3 font-medium text-gray-900 dark:text-white">{formatPrice(order.total)}</td>
              <td className="p-3">
                <Badge variant={statusColors[order.status] as any} size="sm">
                  {statusLabels[order.status]}
                </Badge>
              </td>
              <td className="p-3 text-sm text-gray-600 dark:text-gray-400">{formatDate(order.createdAt)}</td>
              <td className="p-3 text-right">
                <Button variant="ghost" size="sm">
                  <Eye className="w-4 h-4" />
                </Button>
              </td>
            </tr>
          ))}
          {orders.length === 0 && (
            <tr>
              <td colSpan={7} className="text-center py-12 text-gray-500 dark:text-gray-400">
                No hay pedidos aún
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function UsersTab({ users }: { users: Array<{ id: string; name: string; email: string; role: 'admin' | 'customer'; createdAt: string }> }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full" role="table">
        <thead>
          <tr className="border-b border-gray-200/50 dark:border-gray-700/50">
            <th className="text-left p-3 font-medium text-gray-600 dark:text-gray-400">Usuario</th>
            <th className="text-left p-3 font-medium text-gray-600 dark:text-gray-400">Email</th>
            <th className="text-left p-3 font-medium text-gray-600 dark:text-gray-400">Rol</th>
            <th className="text-left p-3 font-medium text-gray-600 dark:text-gray-400">Registrado</th>
            <th className="text-right p-3 font-medium text-gray-600 dark:text-gray-400">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id} className="border-b border-gray-200/30 dark:border-gray-700/30">
              <td className="p-3 font-medium text-gray-900 dark:text-white">{user.name}</td>
              <td className="p-3 text-gray-600 dark:text-gray-400">{user.email}</td>
              <td className="p-3">
                <Badge variant={user.role === 'admin' ? 'premium' : 'default'} size="sm">
                  {user.role === 'admin' ? 'Administrador' : 'Cliente'}
                </Badge>
              </td>
              <td className="p-3 text-sm text-gray-600 dark:text-gray-400">{formatDate(user.createdAt)}</td>
              <td className="p-3 text-right">
                <Button variant="ghost" size="sm">
                  <Eye className="w-4 h-4" />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ProductFormModal({ 
  isOpen, 
  onClose, 
  formData, 
  setFormData, 
  specsKeys, 
  setSpecsKeys, 
  specsValues, 
  setSpecsValues,
  imageInputs,
  setImageInputs,
  onSubmit,
  isSubmitting,
  editingProduct,
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  formData: any; 
  setFormData: (data: any) => void; 
  specsKeys: string[]; 
  setSpecsKeys: (keys: string[]) => void; 
  specsValues: string[]; 
  setSpecsValues: (values: string[]) => void;
  imageInputs: string[];
  setImageInputs: (inputs: string[]) => void;
  onSubmit: (e: React.FormEvent) => void;
  isSubmitting: boolean;
  editingProduct: any;
}) {
  const addSpec = () => {
    setSpecsKeys([...specsKeys, '']);
    setSpecsValues([...specsValues, '']);
  };
  
  const removeSpec = (index: number) => {
    setSpecsKeys(specsKeys.filter((_, i) => i !== index));
    setSpecsValues(specsValues.filter((_, i) => i !== index));
  };

  const addImage = () => setImageInputs([...imageInputs, '']);
  const removeImage = (index: number) => setImageInputs(imageInputs.filter((_, i) => i !== index));
  const updateImage = (index: number, value: string) => setImageInputs(imageInputs.map((v, i) => i === index ? value : v));

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editingProduct ? 'Editar producto' : 'Nuevo producto'}
      size="full"
      showCloseButton
      closeOnOverlayClick={false}
    >
      <form onSubmit={onSubmit} className="space-y-6 max-h-[70vh] overflow-y-auto pr-4">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <Input
              label="Nombre del producto"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="iPhone 15 Pro Max"
              required
            />
            <Input
              label="Precio (CLP)"
              type="number"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
              placeholder="1299999"
              required
            />
            <Input
              label="Precio original (opcional)"
              type="number"
              value={formData.originalPrice}
              onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })}
              placeholder="1399999"
            />
            <Select
              label="Categoría"
              options={[
                { value: 'celulares', label: 'Celulares' },
                { value: 'accesorios', label: 'Accesorios' },
                { value: 'servicios', label: 'Servicios' },
              ]}
              value={formData.category}
              onChange={(value) => setFormData({ ...formData, category: value as any })}
              required
            />
            <Input
              label="Stock"
              type="number"
              value={formData.stock}
              onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
              placeholder="10"
              required
            />
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="featured"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                className="w-5 h-5 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
              />
              <label htmlFor="featured" className="text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer">
                Producto destacado (aparece en home)
              </label>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Descripción
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                placeholder="Descripción detallada del producto..."
                required
              />
            </div>
            <Input
              label="Tags (separados por comas)"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              placeholder="nuevo, premium, apple"
            />
          </div>
        </div>

        <div className="border-t border-gray-200/50 dark:border-gray-700/50 pt-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            Imágenes
          </h3>
          <div className="space-y-3" id="images-container">
            {imageInputs.map((image, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="url"
                  value={image}
                  onChange={(e) => updateImage(index, e.target.value)}
                  placeholder="https://ejemplo.com/imagen.jpg"
                  className="flex-1 px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                {imageInputs.length > 1 && (
                  <Button type="button" variant="ghost" size="sm" onClick={() => removeImage(index)} aria-label="Eliminar imagen">
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </Button>
                )}
              </div>
            ))}
            <Button type="button" variant="outline" onClick={addImage} className="w-full sm:w-auto">
              <Plus className="w-4 h-4 mr-2" />
              Agregar imagen
            </Button>
          </div>
        </div>

        <div className="border-t border-gray-200/50 dark:border-gray-700/50 pt-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
            Especificaciones técnicas
          </h3>
          <div className="space-y-3" id="specs-container">
            {specsKeys.map((key, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="text"
                  value={key}
                  onChange={(e) => {
                    const newKeys = [...specsKeys];
                    newKeys[index] = e.target.value;
                    setSpecsKeys(newKeys);
                  }}
                  placeholder="Ej: Pantalla, Procesador, Cámara"
                  className="flex-1 px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <input
                  type="text"
                  value={specsValues[index] || ''}
                  onChange={(e) => {
                    const newValues = [...specsValues];
                    newValues[index] = e.target.value;
                    setSpecsValues(newValues);
                  }}
                  placeholder='Ej: 6.7" Super Retina XDR'
                  className="flex-1 px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <Button type="button" variant="ghost" size="sm" onClick={() => removeSpec(index)} aria-label="Eliminar especificación">
                  <Trash2 className="w-4 h-4 text-red-600" />
                </Button>
              </div>
            ))}
            <Button type="button" variant="outline" onClick={addSpec} className="w-full sm:w-auto">
              <Plus className="w-4 h-4 mr-2" />
              Agregar especificación
            </Button>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-6 border-t border-gray-200/50 dark:border-gray-700/50">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" loading={isSubmitting}>
            {editingProduct ? 'Actualizar' : 'Crear'} producto
          </Button>
        </div>
      </form>
    </Modal>
  );
}