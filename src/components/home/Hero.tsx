'use client';

import Link from 'next/link';
import { ArrowRight, Sparkles, Shield, Truck, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { formatPrice } from '@/lib/utils';

const features = [
  { icon: Shield, title: 'Garantía Oficial', desc: 'Todos los productos con garantía del fabricante' },
  { icon: Truck, title: 'Envío Gratis', desc: 'En compras sobre $500.000 a todo Chile' },
  { icon: RotateCcw, title: '30 Días Devolución', desc: 'Cambio o devolución sin preguntas' },
  { icon: Sparkles, title: 'Soporte 24/7', desc: 'Atención personalizada siempre disponible' },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden section-padding">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 via-transparent to-blue-600/10 dark:from-indigo-900/20 dark:to-blue-900/20" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-500/5 via-transparent to-blue-500/5" />
      
      <div className="container-custom relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-sm font-medium mb-6 animate-fade-in">
              <Sparkles className="w-4 h-4" />
              <span>Novedades 2024: iPhone 15, Galaxy S24, Pixel 8 y más</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-gray-900 dark:text-white mb-6">
              Tecnología del <span className="gradient-text">futuro</span>, hoy en tus manos
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-xl mx-auto lg:mx-0">
              Celulares de última generación, accesorios premium y servicios técnicos certificados. 
              Todo con garantía oficial y la mejor atención.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12">
              <Link href="/productos?category=celulares">
                <Button size="xl" className="group">
                  Explorar Celulares
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/productos">
                <Button variant="outline" size="xl">
                  Ver Todo el Catálogo
                </Button>
              </Link>
            </div>
            
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8 text-sm text-gray-500 dark:text-gray-400">
              {features.slice(0, 2).map((feature) => (
                <div key={feature.title} className="flex items-center gap-2">
                  <feature.icon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  <span>{feature.title}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative animate-float">
            <div className="relative z-10">
              <div className="aspect-square max-w-md mx-auto rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-600/20 to-blue-600/20 dark:from-indigo-900/30 dark:to-blue-900/30 border border-indigo-500/20 dark:border-indigo-500/30">
                <img
                  src="https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop"
                  alt="iPhone 15 Pro Max en titanio"
                  className="w-full h-full object-cover opacity-90"
                />
              </div>
            </div>
            <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500/20 to-blue-500/20 rounded-3xl blur-2xl opacity-50" />
            <div className="absolute -inset-8 bg-gradient-to-r from-indigo-500/10 to-blue-500/10 rounded-3xl blur-3xl opacity-30" />
          </div>
        </div>
        
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative p-6 rounded-2xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 transition-all duration-300 hover:border-indigo-500/30 dark:hover:border-indigo-500/20 hover:shadow-xl animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{feature.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}