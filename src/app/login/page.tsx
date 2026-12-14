'use client';

import { Suspense, useState } from 'react';
import dynamic from 'next/dynamic';

const LoginClient = dynamic(() => import('./LoginClient').then(mod => mod.LoginClient), {
  ssr: false,
  loading: () => <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center py-16 px-4"><div className="animate-pulse text-gray-600 dark:text-gray-400">Cargando...</div></div>,
});

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center py-16 px-4"><div className="animate-pulse text-gray-600 dark:text-gray-400">Cargando...</div></div>}>
      <LoginClient />
    </Suspense>
  );
}