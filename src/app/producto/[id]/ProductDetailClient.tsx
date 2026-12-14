'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Check, Truck, Shield, RotateCcw, Heart, Share2, Minus, Plus } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { useCart } from '@/context/CartContext';
import type { Product } from '@/types';
import { formatPrice } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface ProductDetailClientProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const [currentImage, setCurrentImage] = useState(0);
  const [showImageModal, setShowImageModal] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem(product, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 3000);
  };

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const benefits = [
    { icon: Truck, title: 'Envío Gratis', desc: 'En compras sobre $500.000' },
    { icon: Shield, title: 'Garantía Oficial', desc: 'Directa del fabricante' },
    { icon: RotateCcw, title: '30 Días Devolución', desc: 'Sin preguntas, sin cargo' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <section className="py-8">
        <div className="container-custom">
          <nav className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-6" aria-label="Breadcrumb">
            <a href="/" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Inicio</a>
            <ChevronRight className="w-4 h-4" />
            <a href="/productos" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Productos</a>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 dark:text-white truncate max-w-[200px]">{product.name}</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800 cursor-zoom-in" onClick={() => setShowImageModal(true)}>
                <Image
                  src={product.images[currentImage]}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-105"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {product.images.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {product.images.map((_, i) => (
                      <button
                        key={i}
                        onClick={(e) => { e.stopPropagation(); setCurrentImage(i); }}
                        className={cn(
                          'w-2 h-2 rounded-full transition-all',
                          i === currentImage
                            ? 'bg-white w-6'
                            : 'bg-white/50 hover:bg-white'
                        )}
                        aria-label={`Ver imagen ${i + 1}`}
                        aria-current={i === currentImage ? 'true' : 'false'}
                      />
                    ))}
                  </div>
                )}
              </div>

              {product.images.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {product.images.map((image, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentImage(i)}
                      className={cn(
                        'relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all',
                        i === currentImage
                          ? 'border-indigo-500'
                          : 'border-transparent hover:border-gray-300 dark:hover:border-gray-600'
                      )}
                      aria-label={`Ver imagen ${i + 1}`}
                      aria-current={i === currentImage ? 'true' : 'false'}
                    >
                      <Image
                        src={image}
                        alt={`${product.name} - vista ${i + 1}`}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Modal
              isOpen={showImageModal}
              onClose={() => setShowImageModal(false)}
              size="full"
              showCloseButton
              closeOnOverlayClick
            >
              <div className="relative aspect-square max-h-[80vh]">
                <button
                  onClick={() => setCurrentImage((currentImage - 1 + product.images.length) % product.images.length)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors"
                  aria-label="Imagen anterior"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <Image
                  src={product.images[currentImage]}
                  alt={product.name}
                  fill
                  className="object-contain"
                  priority
                  sizes="80vw"
                />
                <button
                  onClick={() => setCurrentImage((currentImage + 1) % product.images.length)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors"
                  aria-label="Siguiente imagen"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </Modal>
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Badge variant="default" size="sm">
                  {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
                </Badge>
                {product.featured && <Badge variant="premium" size="sm" dot>Premium</Badge>}
                {discount > 0 && <Badge variant="sale" size="sm">-{discount}%</Badge>}
                {product.tags.includes('nuevo') && <Badge variant="new" size="sm">Nuevo</Badge>}
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                {product.name}
              </h1>

              <div className="flex items-baseline gap-4 mb-4">
                <span className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-400 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>

              <p className="text-gray-600 dark:text-gray-300 text-lg mb-6">
                {product.description}
              </p>

              <div className="flex items-center gap-4 mb-6 p-4 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm rounded-xl border border-gray-200/50 dark:border-gray-700/50">
                <div className="flex items-center gap-2 border-r border-gray-200/50 dark:border-gray-700/50 pr-4">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Cantidad:</label>
                  <div className="flex items-center gap-2 bg-white dark:bg-gray-800 rounded-xl border border-gray-200/50 dark:border-gray-700/50">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                      aria-label="Disminuir cantidad"
                    >
                      <Minus className="w-5 h-5" />
                    </button>
                    <span className="w-12 text-center font-bold text-gray-900 dark:text-white">{quantity}</span>
                    <button
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      disabled={quantity >= product.stock}
                      className="p-3 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white disabled:opacity-50 transition-colors"
                      aria-label="Aumentar cantidad"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Stock: {product.stock === 999 ? 'Disponible' : product.stock > 0 ? `${product.stock} disponibles` : 'Sin stock'}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button 
                  size="xl" 
                  className="flex-1" 
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                >
                  {product.stock === 0 ? 'Sin stock' : 'Comprar ahora'}
                </Button>
                <Button variant="outline" size="xl" className="flex-1">
                  <Heart className="w-5 h-5 mr-2" /> Favoritos
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {benefits.map((benefit) => (
                  <div key={benefit.title} className="flex items-start gap-3 p-4 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm rounded-xl border border-gray-200/50 dark:border-gray-700/50">
                    <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white text-sm">{benefit.title}</h4>
                      <p className="text-xs text-gray-600 dark:text-gray-400">{benefit.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {product.specifications && Object.keys(product.specifications).length > 0 && (
              <Card variant="glass">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Especificaciones</h2>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-3 border-b border-gray-200/50 dark:border-gray-700/50 last:border-0">
                      <dt className="font-medium text-gray-700 dark:text-gray-300">{key}</dt>
                      <dd className="text-gray-900 dark:text-white mt-1 sm:mt-0">{value}</dd>
                    </div>
                  ))}
                </dl>
              </Card>
            )}
          </div>
        </div>
      </section>

      <Modal
        isOpen={addedToCart}
        onClose={() => setAddedToCart(false)}
        size="sm"
        showCloseButton
      >
        <div className="text-center py-4">
          <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">¡Agregado al carrito!</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            {quantity} x {product.name} por {formatPrice(product.price * quantity)}
          </p>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setAddedToCart(false)} className="flex-1">
              Seguir comprando
            </Button>
            <Button asChild className="flex-1">
              <a href="/carrito">Ver carrito</a>
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}