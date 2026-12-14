'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { CreditCard, Truck, Shield, CheckCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { Select } from '@/components/ui/Dropdown';
import { useCart } from '@/context/CartContext';
import { orderStore, authStore } from '@/lib/store';
import { formatPrice } from '@/lib/utils';
import { cn } from '@/lib/utils';

const regions = [
  { value: '', label: 'Seleccionar región' },
  { value: 'metropolitana', label: 'Región Metropolitana' },
  { value: 'valparaiso', label: 'Valparaíso' },
  { value: 'biobio', label: 'Biobío' },
  { value: 'araucania', label: 'La Araucanía' },
  { value: 'los-rios', label: 'Los Ríos' },
  { value: 'los-lagos', label: 'Los Lagos' },
  { value: 'otra', label: 'Otra región' },
];

const communes: Record<string, { value: string; label: string }[]> = {
  metropolitana: [
    { value: 'santiago', label: 'Santiago' },
    { value: 'providencia', label: 'Providencia' },
    { value: 'las-condes', label: 'Las Condes' },
    { value: 'nunoa', label: 'Ñuñoa' },
    { value: 'maipu', label: 'Maipú' },
    { value: 'puente-alto', label: 'Puente Alto' },
  ],
  valparaiso: [
    { value: 'valparaiso', label: 'Valparaíso' },
    { value: 'vinia-del-mar', label: 'Viña del Mar' },
    { value: 'quilpue', label: 'Quilpué' },
    { value: 'villa-alemana', label: 'Villa Alemana' },
  ],
  biobio: [
    { value: 'concepcion', label: 'Concepción' },
    { value: 'talcahuano', label: 'Talcahuano' },
    { value: 'chillan', label: 'Chillán' },
  ],
};

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getSubtotal, getTax, getShipping, getTotal, getTotalItems, clearCart } = useCart();
  const [currentStep, setCurrentStep] = useState(1);
  const [processing, setProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'stripe' | 'mercadopago' | 'cash'>('stripe');
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    fullName: '',
    address: '',
    commune: '',
    region: '',
    postalCode: '',
    notes: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [orderId, setOrderId] = useState<string | null>(null);

  const subtotal = getSubtotal();
  const tax = getTax();
  const shipping = getShipping();
  const total = getTotal();

  useEffect(() => {
    const user = authStore.getCurrentUser();
    if (user) {
      setFormData(prev => ({ ...prev, email: user.email, fullName: user.name }));
    }
    if (items.length === 0) {
      router.push('/carrito');
    }
  }, [items.length, router]);

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (step === 1) {
      if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = 'Email inválido';
      }
      if (!formData.phone || formData.phone.length < 8) {
        newErrors.phone = 'Teléfono inválido';
      }
      if (!formData.fullName.trim()) {
        newErrors.fullName = 'Nombre completo requerido';
      }
    }
    
    if (step === 2) {
      if (!formData.address.trim()) {
        newErrors.address = 'Dirección requerida';
      }
      if (!formData.region) {
        newErrors.region = 'Región requerida';
      }
      if (!formData.commune) {
        newErrors.commune = 'Comuna requerida';
      }
      if (!formData.postalCode.trim()) {
        newErrors.postalCode = 'Código postal requerido';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateStep(currentStep)) return;
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
      return;
    }

    setProcessing(true);
    
    try {
      const user = authStore.getCurrentUser();
      
      const order = orderStore.create({
        userId: user?.id || 'guest',
        items,
        subtotal,
        tax,
        shipping,
        total,
        status: 'pending',
        paymentMethod,
        shippingAddress: {
          fullName: formData.fullName,
          phone: formData.phone,
          address: formData.address,
          city: formData.commune,
          state: formData.region,
          postalCode: formData.postalCode,
          country: 'Chile',
        },
      });

      setOrderId(order.id);

      if (paymentMethod === 'stripe') {
        await processStripePayment(order.id, total);
      } else if (paymentMethod === 'mercadopago') {
        await processMercadoPagoPayment(order.id, total);
      } else {
        orderStore.updateStatus(order.id, 'processing');
        clearCart();
        router.push(`/checkout/exito?order=${order.id}`);
      }
    } catch (error) {
      console.error('Error creating order:', error);
      alert('Error al procesar el pedido. Intenta nuevamente.');
    } finally {
      setProcessing(false);
    }
  };

  const processStripePayment = async (orderId: string, amount: number) => {
    const response = await fetch('/api/create-checkout-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderId, amount }),
    });
    
    const data = await response.json();
    if (data.url) {
      window.location.href = data.url;
    }
  };

  const processMercadoPagoPayment = async (orderId: string, amount: number) => {
    const response = await fetch('/api/create-mercadopago-preference', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderId, amount }),
    });
    
    const data = await response.json();
    if (data.init_point) {
      window.location.href = data.init_point;
    }
  };

  const steps = [
    { number: 1, title: 'Datos personales', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg> },
    { number: 2, title: 'Envío', icon: <Truck className="w-5 h-5" /> },
    { number: 3, title: 'Pago', icon: <CreditCard className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-8">
      <div className="container-custom">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Checkout</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">{getTotalItems()} producto{getTotalItems() !== 1 ? 's' : ''} - Total: {formatPrice(total)}</p>
        </div>

        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center font-medium text-sm transition-all',
                  currentStep > step.number
                    ? 'bg-green-500 text-white'
                    : currentStep === step.number
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                )}>
                  {currentStep > step.number ? <CheckCircle className="w-5 h-5" /> : step.icon}
                </div>
                <span className={cn(
                  'ml-2 hidden sm:block font-medium',
                  currentStep >= step.number ? 'text-gray-900 dark:text-white' : 'text-gray-500'
                )}>
                  {step.title}
                </span>
                {index < steps.length - 1 && (
                  <div className={cn(
                    'w-16 h-0.5 mx-4',
                    currentStep > step.number ? 'bg-green-500' : 'bg-gray-200 dark:bg-gray-700'
                  )} />
                )}
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {currentStep === 1 && (
              <Card variant="glass" padding="lg">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Información de contacto</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input
                    label="Email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    error={errors.email}
                    placeholder="tu@email.com"
                    required
                  />
                  <Input
                    label="Teléfono"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    error={errors.phone}
                    placeholder="+56 9 1234 5678"
                    required
                  />
                </div>
                <Input
                  label="Nombre completo"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  error={errors.fullName}
                  placeholder="Juan Pérez"
                  required
                  className="mt-4"
                />
              </Card>
            )}

            {currentStep === 2 && (
              <Card variant="glass" padding="lg">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Dirección de envío</h2>
                <div className="space-y-4">
                  <Input
                    label="Dirección completa"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    error={errors.address}
                    placeholder="Calle 123, Depto 45"
                    required
                  />
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Select
                      label="Región"
                      options={regions}
                      value={formData.region}
                      onChange={(value) => { setFormData({ ...formData, region: value, commune: '' }); }}
                      error={errors.region}
                      required
                    />
                    <Select
                      label="Comuna"
                      options={communes[formData.region] || []}
                      value={formData.commune}
                      onChange={(value) => setFormData({ ...formData, commune: value })}
                      error={errors.commune}
                      required
                      disabled={!formData.region}
                    />
                  </div>
                  <Input
                    label="Código postal"
                    value={formData.postalCode}
                    onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                    error={errors.postalCode}
                    placeholder="7500000"
                    required
                  />
                  <Input
                    label="Notas de entrega (opcional)"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Referencias, horarios preferidos, etc."
                    className="mt-4"
                  />
                </div>
              </Card>
            )}

            {currentStep === 3 && (
              <Card variant="glass" padding="lg">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Método de pago</h2>
                <div className="space-y-4">
                  <label className={cn(
                    'flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all',
                    paymentMethod === 'stripe'
                      ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-indigo-300'
                  )}>
                    <input
                      type="radio"
                      name="payment"
                      value="stripe"
                      checked={paymentMethod === 'stripe'}
                      onChange={() => setPaymentMethod('stripe')}
                      className="w-5 h-5 text-indigo-600 focus:ring-indigo-500"
                    />
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
                        <CreditCard className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white">Tarjeta de crédito/débito (Stripe)</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Visa, Mastercard, Amex - Pago seguro</p>
                      </div>
                    </div>
                  </label>

                  <label className={cn(
                    'flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all',
                    paymentMethod === 'mercadopago'
                      ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-indigo-300'
                  )}>
                    <input
                      type="radio"
                      name="payment"
                      value="mercadopago"
                      checked={paymentMethod === 'mercadopago'}
                      onChange={() => setPaymentMethod('mercadopago')}
                      className="w-5 h-5 text-indigo-600 focus:ring-indigo-500"
                    />
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/></svg>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white">MercadoPago</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Paga con tu cuenta MercadoPago</p>
                      </div>
                    </div>
                  </label>

                  <label className={cn(
                    'flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all',
                    paymentMethod === 'cash'
                      ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-indigo-300'
                  )}>
                    <input
                      type="radio"
                      name="payment"
                      value="cash"
                      checked={paymentMethod === 'cash'}
                      onChange={() => setPaymentMethod('cash')}
                      className="w-5 h-5 text-indigo-600 focus:ring-indigo-500"
                    />
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-600 to-teal-600 flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/></svg>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white">Transferencia bancaria</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Te enviaremos los datos por email</p>
                      </div>
                    </div>
                  </label>
                </div>
              </Card>
            )}

            <div className="flex justify-between">
              {currentStep > 1 && (
                <Button variant="outline" type="button" onClick={() => setCurrentStep(currentStep - 1)}>
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                  Anterior
                </Button>
              )}
              {currentStep < 3 ? (
                <Button type="submit">Siguiente <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></Button>
              ) : (
                <Button type="submit" loading={processing} className="w-full sm:w-auto">
                  {processing ? 'Procesando...' : `Pagar ${formatPrice(total)}`}
                </Button>
              )}
            </div>
          </div>

          <div className="lg:col-span-1">
            <Card variant="elevated" padding="lg" className="sticky top-24">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Resumen del pedido</h3>
              
              <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.product.id} className="flex gap-3">
                    <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-gray-100 dark:bg-gray-800">
                      <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{item.product.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Cantidad: {item.quantity}</p>
                      <p className="text-sm font-bold text-indigo-600 dark:text-indigo-400">{formatPrice(item.product.price * item.quantity)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200/50 dark:border-gray-700/50 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                  <span className="font-medium text-gray-900 dark:text-white">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Envío</span>
                  <span className="font-medium text-gray-900 dark:text-white">{shipping === 0 ? 'Gratis' : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Impuestos (19%)</span>
                  <span className="font-medium text-gray-900 dark:text-white">{formatPrice(tax)}</span>
                </div>
                <div className="border-t border-gray-200/50 dark:border-gray-700/50 pt-2">
                  <div className="flex justify-between text-lg font-bold">
                    <span className="text-gray-900 dark:text-white">Total</span>
                    <span className="text-indigo-600 dark:text-indigo-400">{formatPrice(total)}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-200/50 dark:border-green-800/50">
                <div className="flex items-center gap-2 text-green-700 dark:text-green-300 text-sm mb-2">
                  <Shield className="w-5 h-5 flex-shrink-0" />
                  <span className="font-medium">Compra protegida</span>
                </div>
                <p className="text-green-700 dark:text-green-300 text-sm">
                  Tu compra está protegida por nuestra garantía de satisfacción.
                </p>
              </div>
            </Card>
          </div>
        </form>
      </div>
    </div>
  );
}