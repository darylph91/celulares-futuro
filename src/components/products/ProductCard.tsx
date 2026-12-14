'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Heart, ShoppingCart, Eye, Tag } from 'lucide-react';
import { useState } from 'react';
import { cn, formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import type { Product } from '@/types';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
  product: Product;
  variant?: 'default' | 'compact' | 'featured';
  showQuickActions?: boolean;
}

export function ProductCard({ product, variant = 'default', showQuickActions = true }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageError, setImageError] = useState(false);
  const { addItem } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  if (variant === 'compact') {
    return (
      <Link href={`/producto/${product.id}`} className="group flex gap-4 p-3 rounded-xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 hover:border-indigo-500/30 dark:hover:border-indigo-500/20 transition-all">
        <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-gray-100 dark:bg-gray-800">
          {!imageError && (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover transition-transform group-hover:scale-105"
              sizes="80px"
              onError={() => setImageError(true)}
            />
          )}
          {imageError && (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              <Tag className="w-8 h-8" />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-gray-900 dark:text-white truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            {product.name}
          </h3>
          <div className="mt-1 flex items-center gap-2">
            <span className="font-bold text-indigo-600 dark:text-indigo-400">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Card variant="glass" hover className="group relative overflow-hidden h-full flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100 dark:bg-gray-800">
        <Link href={`/producto/${product.id}`} className="block relative h-full" aria-label={`Ver ${product.name}`}>
          {!imageError && (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              onError={() => setImageError(true)}
            />
          )}
          {imageError && (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              <Tag className="w-16 h-16" />
            </div>
          )}
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {showQuickActions && (
            <div className="absolute bottom-3 left-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
              <Button
                variant="secondary"
                size="sm"
                className="flex-1"
                onClick={handleAddToCart}
                aria-label={`Agregar ${product.name} al carrito`}
              >
                <ShoppingCart className="w-4 h-4" />
                <span className="hidden sm:inline">Agregar</span>
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={handleWishlist}
                aria-label={isWishlisted ? 'Quitar de favoritos' : 'Agregar a favoritos'}
                aria-pressed={isWishlisted}
              >
                <Heart className={cn('w-4 h-4', isWishlisted && 'fill-red-500 text-red-500')} />
              </Button>
              <Button
                variant="secondary"
                size="sm"
                asChild
                aria-label={`Ver detalles de ${product.name}`}
              >
                <Link href={`/producto/${product.id}`}>
                  <Eye className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          )}
          
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.featured && (
              <Badge variant="premium" size="sm" dot>Premium</Badge>
            )}
            {discount > 0 && (
              <Badge variant="sale" size="sm">-{discount}%</Badge>
            )}
            {product.tags.includes('nuevo') && (
              <Badge variant="new" size="sm">Nuevo</Badge>
            )}
          </div>
          
          {product.stock <= 5 && product.stock > 0 && (
            <div className="absolute top-3 right-3">
              <Badge variant="warning" size="sm">Solo {product.stock} disponibles</Badge>
            </div>
          )}
        </Link>
      </div>
      
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
            {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-gray-400 line-through whitespace-nowrap">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
        
        <Link href={`/producto/${product.id}`} className="group">
          <h3 className="font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2 mb-2">
            {product.name}
          </h3>
        </Link>
        
        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-3 flex-1">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between pt-3 border-t border-gray-200/50 dark:border-gray-700/50">
          <div className="flex items-baseline gap-2 mb-3 sm:mb-0">
            <span className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
              {formatPrice(product.price)}
            </span>
          </div>
          
          <Button
            size="sm"
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="flex-1 sm:flex-none"
            aria-label={product.stock === 0 ? 'Sin stock' : `Agregar ${product.name} al carrito`}
          >
            {product.stock === 0 ? 'Sin stock' : 'Comprar'}
          </Button>
        </div>
      </div>
    </Card>
  );
}

export function ProductSkeleton({ variant = 'default' }: { variant?: 'default' | 'compact' }) {
  if (variant === 'compact') {
    return (
      <div className="flex gap-4 p-3 rounded-xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50">
        <div className="w-20 h-20 rounded-xl skeleton flex-shrink-0" />
        <div className="flex-1 space-y-3">
          <div className="h-4 w-3/4 skeleton rounded" />
          <div className="h-5 w-1/3 skeleton rounded" />
        </div>
      </div>
    );
  }

  return (
    <Card variant="glass" className="h-full flex flex-col">
      <div className="aspect-[4/3] skeleton rounded-xl mb-4" />
      <div className="p-4 flex flex-col flex-1 space-y-3">
        <div className="h-3 w-1/4 skeleton rounded" />
        <div className="h-5 w-3/4 skeleton rounded" />
        <div className="h-4 w-full skeleton rounded" />
        <div className="h-4 w-5/6 skeleton rounded" />
        <div className="flex-1" />
        <div className="flex items-center justify-between pt-3 border-t border-gray-200/50 dark:border-gray-700/50">
          <div className="h-7 w-20 skeleton rounded" />
          <div className="h-10 w-24 skeleton rounded" />
        </div>
      </div>
    </Card>
  );
}