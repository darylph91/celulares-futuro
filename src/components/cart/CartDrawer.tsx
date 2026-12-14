'use client';

import { X, Plus, Minus, Trash2, CheckCircle } from 'lucide-react';
import Image from 'next/image';
import { formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { useCart } from '@/context/CartContext';
import type { CartItem } from '@/types';

export function CartDrawer() {
  const { items, getSubtotal, getTax, getShipping, getTotal, getTotalItems, updateQuantity, removeItem, clearCart } = useCart();
  const isOpen = items.length > 0;

  if (!isOpen) return null;

  return (
    <Modal
      isOpen={true}
      onClose={() => {}}
      title="Carrito de compras"
      size="lg"
      showCloseButton
      closeOnOverlayClick={false}
    >
      <div className="flex flex-col h-[70vh] max-h-[70vh]">
        <div className="flex-1 overflow-y-auto pr-2 mb-6">
          {items.map((item) => (
            <CartDrawerItem key={item.product.id} item={item} onUpdateQuantity={updateQuantity} onRemove={removeItem} />
          ))}
        </div>
        
        <CartDrawerSummary 
          subtotal={getSubtotal()} 
          tax={getTax()} 
          shipping={getShipping()} 
          total={getTotal()} 
          itemCount={getTotalItems()}
          onClear={clearCart}
        />
      </div>
    </Modal>
  );
}

function CartDrawerItem({ 
  item, 
  onUpdateQuantity, 
  onRemove 
}: { 
  item: CartItem; 
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
}) {
  const { product, quantity } = item;
  const lineTotal = product.price * quantity;

  return (
    <div className="flex gap-4 p-4 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm rounded-xl border border-gray-200/50 dark:border-gray-700/50">
      <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-gray-100 dark:bg-gray-800">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover"
          sizes="80px"
        />
      </div>
      
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="flex justify-between">
          <h4 className="font-medium text-gray-900 dark:text-white truncate pr-2">{product.name}</h4>
          <button
            onClick={() => onRemove(product.id)}
            className="text-gray-400 hover:text-red-500 transition-colors p-1"
            aria-label={`Eliminar ${product.name} del carrito`}
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
        
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
          {formatPrice(product.price)} c/u
        </p>
        
        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center gap-2 bg-white/50 dark:bg-gray-800/50 rounded-xl border border-gray-200/50 dark:border-gray-700/50">
            <button
              onClick={() => onUpdateQuantity(product.id, quantity - 1)}
              disabled={quantity <= 1}
              className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Disminuir cantidad"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-10 text-center font-medium text-gray-900 dark:text-white">{quantity}</span>
            <button
              onClick={() => onUpdateQuantity(product.id, quantity + 1)}
              disabled={quantity >= product.stock}
              className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Aumentar cantidad"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          
          <span className="font-bold text-gray-900 dark:text-white whitespace-nowrap">
            {formatPrice(lineTotal)}
          </span>
        </div>
      </div>
    </div>
  );
}

function CartDrawerSummary({ 
  subtotal, 
  tax, 
  shipping, 
  total, 
  itemCount,
  onClear
}: { 
  subtotal: number; 
  tax: number; 
  shipping: number; 
  total: number; 
  itemCount: number;
  onClear: () => void;
}) {
  const freeShippingThreshold = 500000;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  return (
    <div className="border-t border-gray-200/50 dark:border-gray-700/50 pt-6 space-y-4">
      <div className="flex justify-between text-sm">
        <span className="text-gray-600 dark:text-gray-400">Subtotal ({itemCount} items)</span>
        <span className="font-medium text-gray-900 dark:text-white">{formatPrice(subtotal)}</span>
      </div>
      
      {shipping > 0 && (
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Envío</span>
          <span className="font-medium text-gray-900 dark:text-white">{formatPrice(shipping)}</span>
        </div>
      )}
      
      {subtotal > 0 && subtotal < freeShippingThreshold && (
        <div className="text-sm text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20 p-3 rounded-xl">
          <span className="flex items-center gap-1">
            <CheckCircle className="w-4 h-4" />
            Agrega {formatPrice(remainingForFreeShipping)} más para envío gratis
          </span>
        </div>
      )}
      
      {subtotal >= freeShippingThreshold && shipping === 0 && (
        <div className="text-sm text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 p-3 rounded-xl">
          <span className="flex items-center gap-1">
            <CheckCircle className="w-4 h-4" />
            ¡Envío gratis aplicado!
          </span>
        </div>
      )}
      
      <div className="flex justify-between text-sm">
        <span className="text-gray-600 dark:text-gray-400">Impuestos (19%)</span>
        <span className="font-medium text-gray-900 dark:text-white">{formatPrice(tax)}</span>
      </div>
      
      <div className="border-t border-gray-200/50 dark:border-gray-700/50 pt-4">
        <div className="flex justify-between text-lg font-bold">
          <span className="text-gray-900 dark:text-white">Total</span>
          <span className="text-indigo-600 dark:text-indigo-400">{formatPrice(total)}</span>
        </div>
      </div>
      
      <div className="flex gap-3 pt-2">
        <Button variant="outline" className="flex-1" onClick={onClear}>
          Vaciar carrito
        </Button>
        <Button className="flex-1" asChild>
          <a href="/checkout">Proceder al pago</a>
        </Button>
      </div>
    </div>
  );
}

export function CartIcon() {
  const { items, getTotalItems } = useCart();
  const count = getTotalItems();

  return (
    <button className="relative p-2 rounded-xl text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800/50 transition-colors" aria-label={`Carrito: ${count} productos`}>
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a2 2 0 00-2-2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2v-7" />
      </svg>
      {count > 0 && (
        <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-xs font-bold flex items-center justify-center">
          {count > 99 ? '99+' : count}
        </span>
      )}
    </button>
  );
}