'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Package, User, CreditCard, Settings, LogOut, Bell, Shield, Heart, ArrowLeft, Edit, Plus, Lock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { useAuth } from '@/context/AuthContext';
import { orderStore, authStore } from '@/lib/store';
import { formatPrice, formatDate } from '@/lib/utils';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const accountTabs = [
  { id: 'orders', label: 'Mis pedidos', icon: Package },
  { id: 'profile', label: 'Perfil', icon: User },
  { id: 'addresses', label: 'Direcciones', icon: Settings },
  { id: 'wishlist', label: 'Favoritos', icon: Heart },
  { id: 'security', label: 'Seguridad', icon: Shield },
];

export default function AccountPage() {
  const router = useRouter();
  const { user, logout, isLoading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState('orders');
  const [orders, setOrders] = useState<any[]>([]);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({ name: '', email: '', phone: '' });

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      router.push('/login?callbackUrl=/cuenta');
      return;
    }
    loadOrders();
    setProfileForm({ name: user.name, email: user.email, phone: '' });
  }, [user, authLoading, router]);

  const loadOrders = () => {
    if (user) {
      const userOrders = orderStore.getByUserId(user.id);
      if (typeof window !== 'undefined') {
        setOrders(userOrders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
      } else {
        setOrders(userOrders);
      }
    }
  };

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would call an API
    alert('Perfil actualizado (demo)');
    setEditingProfile(false);
  };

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

  if (authLoading || !user) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <div className="animate-pulse text-gray-600 dark:text-gray-400">Cargando...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-8">
      <div className="container-custom">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/" className="p-2 rounded-xl text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Mi cuenta</h1>
            <p className="text-gray-600 dark:text-gray-400">Gestiona tu perfil, pedidos y preferencias</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <Card variant="glass" padding="lg" className="sticky top-24">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-600 to-blue-600 flex items-center justify-center text-white font-bold text-2xl">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">{user.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
                  <Badge variant={user.role === 'admin' ? 'premium' : 'default'} size="sm" className="mt-1">
                    {user.role === 'admin' ? 'Administrador' : 'Cliente'}
                  </Badge>
                </div>
              </div>

              <nav className="space-y-1" aria-label="Navegación de cuenta">
                {accountTabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors',
                      activeTab === tab.id
                        ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800/50'
                    )}
                  >
                    <tab.icon className="w-5 h-5" />
                    {tab.label}
                  </button>
                ))}
              </nav>

              <div className="mt-6 pt-6 border-t border-gray-200/50 dark:border-gray-700/50">
                <Button variant="outline" className="w-full" onClick={() => setShowLogoutConfirm(true)}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Cerrar sesión
                </Button>
              </div>
            </Card>
          </aside>

          <main className="lg:col-span-3 space-y-6">
            {activeTab === 'orders' && (
              <Card variant="glass" padding="lg">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">Mis pedidos</h2>
                  <Link href="/productos">
                    <Button variant="outline" size="sm">
                      Seguir comprando
                    </Button>
                  </Link>
                </div>

                {orders.length === 0 ? (
                  <div className="text-center py-12">
                    <Package className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No tienes pedidos aún</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">Cuando realices una compra, aparecerá aquí</p>
                    <Link href="/productos">
                      <Button>Explorar productos</Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map(order => (
                      <div key={order.id} className="border border-gray-200/50 dark:border-gray-700/50 rounded-xl p-4 hover:border-indigo-500/30 transition-colors">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                          <div className="flex items-center gap-4">
                            <div className="font-mono text-sm text-gray-600 dark:text-gray-400">
                              Pedido #{order.id.slice(0, 8).toUpperCase()}
                            </div>
                            <Badge variant={statusColors[order.status] as any} size="sm">
                              {statusLabels[order.status]}
                            </Badge>
                            <Badge variant="default" size="sm">
                              {order.paymentMethod.charAt(0).toUpperCase() + order.paymentMethod.slice(1)}
                            </Badge>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-gray-900 dark:text-white">{formatPrice(order.total)}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{formatDate(order.createdAt)}</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-4">
                          {order.items.slice(0, 3).map((item: any, i: number) => (
                            <Link key={i} href={`/producto/${item.product.id}`} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-colors">
                              <img src={item.product.images[0]} alt={item.product.name} className="w-12 h-12 rounded-lg object-cover" />
                              <div className="min-w-0">
                                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{item.product.name}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Cantidad: {item.quantity} · {formatPrice(item.product.price * item.quantity)}</p>
                              </div>
                            </Link>
                          ))}
                          {order.items.length > 3 && (
                            <span className="text-sm text-gray-500 dark:text-gray-400 self-center">
                              +{order.items.length - 3} productos más
                            </span>
                          )}
                        </div>
                        <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-gray-200/50 dark:border-gray-700/50">
                          <Button variant="ghost" size="sm" asChild>
                            <Link href={`/pedido/${order.id}`}>Ver detalles</Link>
                          </Button>
                          {order.status === 'delivered' && (
                            <Button variant="outline" size="sm">Comprar de nuevo</Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            )}

            {activeTab === 'profile' && (
              <Card variant="glass" padding="lg">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Información personal</h2>
                
                {editingProfile ? (
                  <form onSubmit={handleProfileUpdate} className="space-y-4 max-w-md">
                    <Input
                      label="Nombre completo"
                      value={profileForm.name}
                      onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                      required
                    />
                    <Input
                      label="Email"
                      type="email"
                      value={profileForm.email}
                      onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                      required
                    />
                    <Input
                      label="Teléfono"
                      type="tel"
                      value={profileForm.phone}
                      onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                      placeholder="+56 9 1234 5678"
                    />
                    <div className="flex justify-end gap-3 pt-4">
                      <Button type="button" variant="outline" onClick={() => setEditingProfile(false)}>
                        Cancelar
                      </Button>
                      <Button type="submit">Guardar cambios</Button>
                    </div>
                  </form>
                ) : (
                  <div className="space-y-4 max-w-md">
                    <div className="p-4 bg-white/50 dark:bg-gray-800/50 rounded-xl border border-gray-200/50 dark:border-gray-700/50">
                      <p className="text-sm text-gray-500 dark:text-gray-400">Nombre completo</p>
                      <p className="font-medium text-gray-900 dark:text-white">{user.name}</p>
                    </div>
                    <div className="p-4 bg-white/50 dark:bg-gray-800/50 rounded-xl border border-gray-200/50 dark:border-gray-700/50">
                      <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
                      <p className="font-medium text-gray-900 dark:text-white">{user.email}</p>
                    </div>
                    <div className="p-4 bg-white/50 dark:bg-gray-800/50 rounded-xl border border-gray-200/50 dark:border-gray-700/50">
                      <p className="text-sm text-gray-500 dark:text-gray-400">Miembro desde</p>
                      <p className="font-medium text-gray-900 dark:text-white">{formatDate(user.createdAt)}</p>
                    </div>
                    <Button variant="outline" onClick={() => setEditingProfile(true)}>
                      <Edit className="w-4 h-4 mr-2" />
                      Editar perfil
                    </Button>
                  </div>
                )}
              </Card>
            )}

            {activeTab === 'addresses' && (
              <Card variant="glass" padding="lg">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">Direcciones guardadas</h2>
                  <Button size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Agregar dirección
                  </Button>
                </div>
                <div className="text-center py-12">
                  <Settings className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No hay direcciones guardadas</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">Agrega una dirección para compras más rápidas</p>
                  <Button>Agenda tu primera dirección</Button>
                </div>
              </Card>
            )}

            {activeTab === 'wishlist' && (
              <Card variant="glass" padding="lg">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Mis favoritos</h2>
                <div className="text-center py-12">
                  <Heart className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No tienes favoritos aún</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">Guarda productos que te gusten para encontrarlos fácilmente</p>
                  <Link href="/productos">
                    <Button>Explorar productos</Button>
                  </Link>
                </div>
              </Card>
            )}

            {activeTab === 'security' && (
              <Card variant="glass" padding="lg">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Seguridad</h2>
                <div className="space-y-6 max-w-md">
                  <div className="p-4 bg-white/50 dark:bg-gray-800/50 rounded-xl border border-gray-200/50 dark:border-gray-700/50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                          <Lock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900 dark:text-white">Cambiar contraseña</h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">Actualiza tu contraseña regularmente</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">Cambiar</Button>
                    </div>
                  </div>
                  <div className="p-4 bg-white/50 dark:bg-gray-800/50 rounded-xl border border-gray-200/50 dark:border-gray-700/50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                          <Shield className="w-5 h-5 text-green-600 dark:text-green-400" />
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900 dark:text-white">Autenticación de dos factores</h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">Añade una capa extra de seguridad</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">Activar</Button>
                    </div>
                  </div>
                  <div className="p-4 bg-white/50 dark:bg-gray-800/50 rounded-xl border border-gray-200/50 dark:border-gray-700/50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                          <Bell className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900 dark:text-white">Notificaciones de seguridad</h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">Recibe alertas de actividad sospechosa</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">Configurar</Button>
                    </div>
                  </div>
                </div>
              </Card>
            )}
          </main>
        </div>
      </div>

      <Modal
        isOpen={showLogoutConfirm}
        onClose={() => setShowLogoutConfirm(false)}
        title="¿Cerrar sesión?"
        size="sm"
      >
        <p className="text-gray-600 dark:text-gray-400 mb-6">¿Estás seguro de que quieres cerrar sesión?</p>
        <div className="flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setShowLogoutConfirm(false)}>Cancelar</Button>
          <Button variant="destructive" onClick={() => { logout(); setShowLogoutConfirm(false); }}>Cerrar sesión</Button>
        </div>
      </Modal>
    </div>
  );
}