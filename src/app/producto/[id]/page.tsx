import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { productStore } from '@/lib/store';
import { ProductDetailClient } from './ProductDetailClient';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const product = productStore.getById(resolvedParams.id);

  if (!product) {
    notFound();
  }

  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center py-16 px-4"><div className="animate-pulse text-gray-600 dark:text-gray-400">Cargando...</div></div>}>
      <ProductDetailClient product={product} />
    </Suspense>
  );
}

export async function generateStaticParams() {
  const products = productStore.getAll();
  return products.map((product) => ({
    id: product.id,
  }));
}