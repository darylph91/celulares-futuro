'use client';

import { Suspense, useState } from 'react';
import dynamic from 'next/dynamic';

const CheckoutSuccessClient = dynamic(() => import('./CheckoutSuccessClient').then(mod => mod.CheckoutSuccessClient), {
  ssr: false,
  loading: () => <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center"><div className="animate-pulse text-gray-600 dark:text-gray-400">Cargando...</div></div>,
});

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center"><div className="animate-pulse text-gray-600 dark:text-gray-400">Cargando...</div></div>}>
      <CheckoutSuccessClient />
    </Suspense>
  );
}