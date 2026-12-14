'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle, Package, Mail, Truck, CreditCard, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { orderStore } from '@/lib/store';
import { formatPrice, formatDate, cn } from '@/lib/utils';

export function CheckoutSuccessClient() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('order');
  const isDemo = searchParams.get('demo') === 'true';
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (orderId) {
      const foundOrder = orderStore.getById(orderId);
      if (foundOrder) {
        setOrder(foundOrder);
      }
    }
    setLoading(false);
  }, [orderId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <div className="animate-pulse text-gray-600 dark:text-gray-400">Cargando...</div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center py-16 px-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 rounded-2xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Pedido no encontrado</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            No pudimos encontrar la información de tu pedido. Si acabas de realizar una compra, 
            revisa tu email para la confirmación.
          </p>
          <Link href="/">
            <Button>Volver al inicio</Button>
          </Link>
        </div>
      </div>
    );
  }

  const statusColors: Record<string, string> = {
    pending: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400',
    processing: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
    shipped: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400',
    delivered: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
    cancelled: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
  };

  const statusLabels: Record<string, string> = {
    pending: 'Pendiente de pago',
    processing: 'Procesando',
    shipped: 'Enviado',
    delivered: 'Entregado',
    cancelled: 'Cancelado',
  };

  const paymentMethodLabels: Record<string, string> = {
    stripe: 'Tarjeta (Stripe)',
    mercadopago: 'MercadoPago',
    transfer: 'Transferencia bancaria',
    cash: 'Efectivo',
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-16 px-4">
      <div className="container-custom max-w-3xl">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {isDemo ? 'Pedido de prueba creado' : '¡Pedido confirmado!'}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {isDemo 
              ? 'Este es un pedido de demostración. No se ha procesado ningún pago real.'
              : 'Te hemos enviado la confirmación por email.'
            }
          </p>
        </div>

        <Card variant="elevated" padding="lg" className="mb-6">
          <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Número de pedido</p>
              <p className="font-mono text-lg font-bold text-gray-900 dark:text-white">#{order.id.slice(0, 12).toUpperCase()}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500 dark:text-gray-400">Fecha</p>
              <p className="font-medium text-gray-900 dark:text-white">{formatDate(order.createdAt)}</p>
            </div>
          </div>

          <div className="mb-6">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Estado del pedido</p>
            <span className={cn(
              'inline-flex items-center px-4 py-2 rounded-xl font-medium',
              statusColors[order.status]
            )}>
              {statusLabels[order.status]}
            </span>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
              <p className="text-sm text-gray-500 dark:text-gray-400">Método de pago</p>
              <p className="font-medium text-gray-900 dark:text-white flex items-center gap-2">
                <CreditCard className="w-4 h-4" />
                {paymentMethodLabels[order.paymentMethod] || order.paymentMethod}
              </p>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
              <p className="text-sm text-gray-500 dark:text-gray-400">Envío a</p>
              <p className="font-medium text-gray-900 dark:text-white">
                {order.shippingAddress.address}, {order.shippingAddress.city}
              </p>
            </div>
          </div>
        </Card>

        <Card variant="glass" padding="lg" className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Package className="w-5 h-5" />
            Productos en tu pedido
          </h2>
          <div className="space-y-3">
            {order.items.map((item: any, index: number) => (
              <div key={index} className="flex gap-4 p-3 bg-white/50 dark:bg-gray-800/50 rounded-xl border border-gray-200/50 dark:border-gray-700/50">
                <img src={item.product.images[0]} alt={item.product.name} className="w-16 h-16 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 dark:text-white truncate">{item.product.name}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Cantidad: {item.quantity}</p>
                </div>
                <p className="font-bold text-gray-900 dark:text-white whitespace-nowrap">{formatPrice(item.product.price * item.quantity)}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 border-t border-gray-200/50 dark:border-gray-700/50 pt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
              <span className="font-medium text-gray-900 dark:text-white">{formatPrice(order.subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Envío</span>
              <span className="font-medium text-gray-900 dark:text-white">{order.shipping === 0 ? 'Gratis' : formatPrice(order.shipping)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Impuestos (19%)</span>
              <span className="font-medium text-gray-900 dark:text-white">{formatPrice(order.tax)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold border-t border-gray-200/50 dark:border-gray-700/50 pt-2">
              <span className="text-gray-900 dark:text-white">Total</span>
              <span className="text-indigo-600 dark:text-indigo-400">{formatPrice(order.total)}</span>
            </div>
          </div>
        </Card>

        <Card variant="glass" padding="lg" className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Truck className="w-5 h-5" />
            Próximos pasos
          </h2>
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-white/50 dark:bg-gray-800/50 rounded-xl border border-gray-200/50 dark:border-gray-700/50">
              <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white">Confirmación por email</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Hemos enviado los detalles de tu pedido a tu email. Revisa tu bandeja de entrada (y spam).
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-white/50 dark:bg-gray-800/50 rounded-xl border border-gray-200/50 dark:border-gray-700/50">
              <div className="w-10 h-10 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0">
                <Truck className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white">Preparación y envío</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Tu pedido será preparado en 24-48h. Recibirás el número de seguimiento por email cuando se envíe.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-white/50 dark:bg-gray-800/50 rounded-xl border border-gray-200/50 dark:border-gray-700/50">
              <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center flex-shrink-0">
                <Package className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white">Seguimiento</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Puedes ver el estado de tu pedido en cualquier momento desde <Link href="/cuenta" className="text-indigo-600 dark:text-indigo-400 hover:underline">Mi cuenta</Link>.
                </p>
              </div>
            </div>
          </div>
        </Card>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/cuenta">
            <Button variant="outline" className="flex-1">
              Ver mis pedidos
            </Button>
          </Link>
          <Link href="/productos">
            <Button className="flex-1">Seguir comprando</Button>
          </Link>
        </div>

        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-8">
          ¿Necesitas ayuda? <Link href="/contacto" className="text-indigo-600 dark:text-indigo-400 hover:underline">Contáctanos</Link>
        </p>
      </div>
    </div>
  );
}