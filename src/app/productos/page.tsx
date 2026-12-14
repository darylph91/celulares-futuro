'use client';

import { Suspense, useState } from 'react';
import dynamic from 'next/dynamic';

const ProductosClient = dynamic(() => import('./ProductosClient').then(mod => mod.default), {
  ssr: false,
  loading: () => <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center py-16 px-4"><div className="animate-pulse text-gray-600 dark:text-gray-400">Cargando...</div></div>,
});

export default function ProductosPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center py-16 px-4"><div className="animate-pulse text-gray-600 dark:text-gray-400">Cargando...</div></div>}>
      <ProductosClient />
    </Suspense>
  );
}