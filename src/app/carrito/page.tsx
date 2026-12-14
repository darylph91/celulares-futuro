'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Trash2, Minus, Plus, ArrowLeft, Heart, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';
import { cn } from '@/lib/utils';

export default function CartPage() {
  const { items, getSubtotal, getTax, getShipping, getTotal, getTotalItems, updateQuantity, removeItem, clearCart } = useCart();
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [recentlyRemoved, setRecentlyRemoved] = useState<{ product: any; quantity: number } | null>(null);

  useEffect(() => {
    const handleStorageChange = () => {
      // Force re-render when cart changes in another tab
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleRemove = (productId: string) => {
    const item = items.find(i => i.product.id === productId);
    if (item) {
      setRecentlyRemoved({ product: item.product, quantity: item.quantity });
      removeItem(productId);
      setTimeout(() => setRecentlyRemoved(null), 5000);
    }
  };

  const subtotal = getSubtotal();
  const tax = getTax();
  const shipping = getShipping();
  const total = getTotal();
  const itemCount = getTotalItems();
  const freeShippingThreshold = 500000;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center py-16">
        <div className="container-custom text-center">
          <div className="w-24 h-24 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a2 2 0 00-2-2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2v-7" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Tu carrito está vacío</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
            Parece que aún no has agregado ningún producto. Explora nuestro catálogo y encuentra lo que necesitas.
          </p>
          <Link href="/productos">
            <Button size="lg">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Ir a comprar
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-8">
      <div className="container-custom">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Carrito de compras</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">{itemCount} producto{itemCount !== 1 ? 's' : ''} en tu carrito</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <CartItem key={item.product.id} item={item} onUpdateQuantity={updateQuantity} onRemove={handleRemove} />
            ))}
          </div>

          <div className="lg:col-span-1">
            <CartSummary
              subtotal={subtotal}
              tax={tax}
              shipping={shipping}
              total={total}
              itemCount={itemCount}
              remainingForFreeShipping={remainingForFreeShipping}
              freeShippingThreshold={freeShippingThreshold}
              onClear={() => setShowClearConfirm(true)}
            />
          </div>
        </div>

        {recentlyRemoved && (
          <div className="fixed bottom-6 right-6 z-50 animate-slide-up">
            <div className="bg-white/95 dark:bg-gray-950/95 backdrop-blur-xl rounded-xl border border-gray-200/50 dark:border-gray-700/50 shadow-2xl p-4 flex items-center gap-4 min-w-[300px] max-w-md">
              <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900 dark:text-white">
                  {recentlyRemoved.product.name} eliminado
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {recentlyRemoved.quantity} unidad{recentlyRemoved.quantity !== 1 ? 'es' : ''}
                </p>
              </div>
              <button
                onClick={() => setRecentlyRemoved(null)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        )}

        <Modal
          isOpen={showClearConfirm}
          onClose={() => setShowClearConfirm(false)}
          title="¿Vaciar carrito?"
          size="sm"
        >
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Se eliminarán todos los {itemCount} producto{itemCount !== 1 ? 's' : ''} de tu carrito. Esta acción no se puede deshacer.
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setShowClearConfirm(false)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={() => { clearCart(); setShowClearConfirm(false); }}>
              Vaciar carrito
            </Button>
          </div>
        </Modal>
      </div>
    </div>
  );
}

function CartItem({ item, onUpdateQuantity, onRemove }: { 
  item: { product: any; quantity: number };
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
}) {
  const { product, quantity } = item;
  const lineTotal = product.price * quantity;

  return (
    <Card variant="glass" className="flex flex-col sm:flex-row gap-4 p-4">
      <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden flex-shrink-0 bg-gray-100 dark:bg-gray-800">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover"
          sizes="128px"
        />
      </div>

      <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex-1 min-w-0">
          <Link href={`/producto/${product.id}`} className="group">
            <h3 className="font-medium text-gray-900 dark:text-white truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              {product.name}
            </h3>
          </Link>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            {formatPrice(product.price)} c/u
          </p>
          {product.originalPrice && (
            <p className="text-sm text-gray-400 line-through">
              {formatPrice(product.originalPrice)}
            </p>
          )}
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-white/50 dark:bg-gray-800/50 rounded-xl border border-gray-200/50 dark:border-gray-700/50">
            <button
              onClick={() => onUpdateQuantity(product.id, quantity - 1)}
              disabled={quantity <= 1}
              className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white disabled:opacity-50"
              aria-label="Disminuir"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-10 text-center font-medium text-gray-900 dark:text-white">{quantity}</span>
            <button
              onClick={() => onUpdateQuantity(product.id, quantity + 1)}
              disabled={quantity >= product.stock}
              className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white disabled:opacity-50"
              aria-label="Aumentar"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="text-right min-w-[100px]">
            <p className="font-bold text-gray-900 dark:text-white">{formatPrice(lineTotal)}</p>
            <button
              onClick={() => onRemove(product.id)}
              className="text-sm text-gray-500 hover:text-red-500 transition-colors mt-1 flex items-center gap-1"
              aria-label={`Eliminar ${product.name}`}
            >
              <Trash2 className="w-4 h-4" />
              <span className="hidden sm:inline">Eliminar</span>
            </button>
          </div>
        </div>
      </div>
    </Card>
  );
}

function CartSummary({ 
  subtotal, 
  tax, 
  shipping, 
  total, 
  itemCount,
  remainingForFreeShipping,
  freeShippingThreshold,
  onClear
}: { 
  subtotal: number; 
  tax: number; 
  shipping: number; 
  total: number; 
  itemCount: number;
  remainingForFreeShipping: number;
  freeShippingThreshold: number;
  onClear: () => void;
}) {
  return (
    <Card variant="elevated" className="sticky top-24" padding="lg">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Resumen del pedido</h2>
      
      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Subtotal ({itemCount} items)</span>
          <span className="font-medium text-gray-900 dark:text-white">{formatPrice(subtotal)}</span>
        </div>
        
        {shipping > 0 ? (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Envío</span>
            <span className="font-medium text-gray-900 dark:text-white">{formatPrice(shipping)}</span>
          </div>
        ) : (
          <div className="flex justify-between text-sm text-green-600 dark:text-green-400">
            <span>Envío</span>
            <span className="font-medium">Gratis</span>
          </div>
        )}
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Impuestos (19%)</span>
          <span className="font-medium text-gray-900 dark:text-white">{formatPrice(tax)}</span>
        </div>
      </div>

      {subtotal > 0 && subtotal < freeShippingThreshold && (
        <div className="mb-6 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl border border-indigo-200/50 dark:border-indigo-800/50">
          <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300 text-sm mb-2">
            <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <span>Te faltan {formatPrice(remainingForFreeShipping)} para envío gratis</span>
          </div>
          <div className="w-full bg-indigo-100 dark:bg-indigo-800 rounded-full h-2">
            <div 
              className="bg-indigo-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${(subtotal / freeShippingThreshold) * 100}%` }}
            />
          </div>
        </div>
      )}

      {subtotal >= freeShippingThreshold && (
        <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-200/50 dark:border-green-800/50">
          <div className="flex items-center gap-2 text-green-700 dark:text-green-300 text-sm">
            <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>¡Envío gratis aplicado a tu pedido!</span>
          </div>
        </div>
      )}

      <div className="border-t border-gray-200/50 dark:border-gray-700/50 pt-4 mb-6">
        <div className="flex justify-between text-lg font-bold mb-4">
          <span className="text-gray-900 dark:text-white">Total</span>
          <span className="text-indigo-600 dark:text-indigo-400">{formatPrice(total)}</span>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
          Incluye impuestos. Envío calculado en el checkout.
        </p>
      </div>

      <Button className="w-full" size="lg" asChild>
        <Link href="/checkout">Proceder al pago</Link>
      </Button>

      <Button variant="outline" className="w-full mt-3" onClick={onClear}>
        Vaciar carrito
      </Button>

      <div className="mt-6 pt-6 border-t border-gray-200/50 dark:border-gray-700/50">
        <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400 mb-3">
          <svg className="w-5 h-5 text-indigo-600 dark:text-indigo-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H5zm12 8a1 1 0 01-1 1H4a1 1 0 110-2h12a1 1 0 011 1zm0-4a1 1 0 110-2H4a1 1 0 010 2h12z" clipRule="evenodd" />
          </svg>
          <span>Métodos de pago aceptados</span>
        </div>
        <div className="flex items-center gap-3 text-gray-400">
          <span className="font-bold text-lg">Visa</span>
          <span className="font-bold text-lg">Mastercard</span>
          <span className="font-bold text-lg">MercadoPago</span>
          <span className="font-bold text-lg">Transferencia</span>
        </div>
      </div>
    </Card>
  );
}