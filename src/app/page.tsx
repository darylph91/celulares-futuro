import { Hero } from '@/components/home/Hero';
import { AnimatedBanner } from '@/components/home/AnimatedBanner';
import { ProductCarousel } from '@/components/products/ProductGrid';
import { productStore } from '@/lib/store';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tu tienda de tecnología',
  description: 'Celulares, accesorios y servicios tecnológicos con garantía oficial. Envío gratis en compras sobre $500.000.',
};

export default function HomePage() {
  const featuredProducts = productStore.getFeatured().slice(0, 8);
  const celulares = productStore.getByCategory('celulares').slice(0, 4);
  const accesorios = productStore.getByCategory('accesorios').slice(0, 4);
  const servicios = productStore.getByCategory('servicios').slice(0, 4);

  return (
    <>
      <Hero />
      <AnimatedBanner />
      <ProductCarousel
        products={celulares}
        title="Celulares Destacados"
        viewAllHref="/productos?category=celulares"
      />
      <ProductCarousel
        products={accesorios}
        title="Accesorios Populares"
        viewAllHref="/productos?category=accesorios"
      />
      <ProductCarousel
        products={servicios}
        title="Servicios Técnicos"
        viewAllHref="/productos?category=servicios"
      />
      <section className="section-padding bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-6 text-center">
            {[
              { icon: '🚚', title: 'Envío Rápido', desc: '24-48h en RM, 2-5 días a regiones' },
              { icon: '🔒', title: 'Pago Seguro', desc: 'Stripe, MercadoPago, Transferencia' },
              { icon: '🛡️', title: 'Garantía Real', desc: 'Oficial del fabricante, sin letras chicas' },
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200/50 dark:border-gray-700/50 hover:border-indigo-500/30 transition-colors">
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-1">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}