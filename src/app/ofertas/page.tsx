import { ProductCarousel } from '@/components/products/ProductGrid';
import { productStore } from '@/lib/store';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Ofertas y Descuentos',
  description: 'Las mejores ofertas en celulares, accesorios y servicios. Descuentos exclusivos por tiempo limitado.',
};

export default function OfertasPage() {
  const onSale = productStore.getAll().filter(p => p.originalPrice && p.originalPrice > p.price);
  const featured = productStore.getFeatured().filter(p => p.originalPrice && p.originalPrice > p.price);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <section className="py-16 bg-gradient-to-br from-indigo-600/10 via-transparent to-blue-600/10 dark:from-indigo-900/20 dark:to-blue-900/20">
        <div className="container-custom text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Ofertas <span className="gradient-text">Especiales</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Descuentos exclusivos en celulares, accesorios y servicios. 
            Stock limitado, ¡aprovecha antes de que se agoten!
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          {featured.length > 0 && (
            <ProductCarousel
              products={featured}
              title="Ofertas Destacadas"
              showViewAll={false}
            />
          )}

          <ProductCarousel
            products={onSale}
            title="Todas las Ofertas"
            showViewAll={false}
          />

          {onSale.length === 0 && (
            <div className="text-center py-16">
              <div className="w-20 h-20 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2zm0 2c-1.105 0-2-.895-2-2s.895-2 2-2 2 .895 2 2-.895 2-2 2zm0-12a10 10 0 1010 10 10 10 0 00-10-10zm0 18a8 8 0 118-8 8 8 0 01-8 8z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No hay ofertas disponibles</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">Vuelve pronto para ver nuevas promociones</p>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-6 text-center">
            {[
              { icon: '⏰', title: 'Ofertas Relámpago', desc: 'Descuentos por tiempo limitado, actualizados cada semana' },
              { icon: '📦', title: 'Envío Gratis', desc: 'En ofertas seleccionadas sobre $500.000' },
              { icon: '🔄', title: 'Fácil Devolución', desc: '30 días para cambiar o devolver sin cargo' },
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
    </div>
  );
}