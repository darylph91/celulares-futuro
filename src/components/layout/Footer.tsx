'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin, Truck, Shield, RotateCcw, Headphones } from 'lucide-react';

const footerLinks = {
  empresa: [
    { name: 'Nosotros', href: '/nosotros' },
    { name: 'Tiendas físicas', href: '/tiendas' },
    { name: 'Trabaja con nosotros', href: '/empleos' },
    { name: 'Prensa', href: '/prensa' },
    { name: 'Sostenibilidad', href: '/sostenibilidad' },
  ],
  ayuda: [
    { name: 'Centro de ayuda', href: '/ayuda' },
    { name: 'Envíos y entregas', href: '/envios' },
    { name: 'Devoluciones', href: '/devoluciones' },
    { name: 'Garantía', href: '/garantia' },
    { name: 'Contacto', href: '/contacto' },
  ],
  legal: [
    { name: 'Términos y condiciones', href: '/terminos' },
    { name: 'Política de privacidad', href: '/privacidad' },
    { name: 'Política de cookies', href: '/cookies' },
    { name: 'Libro de reclamaciones', href: '/reclamaciones' },
  ],
  categorias: [
    { name: 'Celulares', href: '/productos?category=celulares' },
    { name: 'Accesorios', href: '/productos?category=accesorios' },
    { name: 'Servicios', href: '/productos?category=servicios' },
    { name: 'Ofertas', href: '/ofertas' },
    { name: 'Novedades', href: '/novedades' },
  ],
};

const socialLinks = [
  { name: 'Facebook', href: 'https://facebook.com', icon: Facebook },
  { name: 'Instagram', href: 'https://instagram.com', icon: Instagram },
  { name: 'Twitter', href: 'https://twitter.com', icon: Twitter },
  { name: 'YouTube', href: 'https://youtube.com', icon: Youtube },
];

const benefits = [
  { icon: Truck, title: 'Envío gratis', desc: 'En compras sobre $500.000' },
  { icon: Shield, title: 'Garantía oficial', desc: 'Todos los productos con garantía' },
  { icon: RotateCcw, title: 'Devoluciones 30 días', desc: 'Cambio o devolución sin cargo' },
  { icon: Headphones, title: 'Soporte 24/7', desc: 'Atención personalizada' },
];

export function Footer() {
  const [year, setYear] = useState(() => {
    if (typeof window !== 'undefined') {
      return new Date().getFullYear();
    }
    return 2024;
  });
  
  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-white/50 dark:bg-gray-950/50 backdrop-blur-xl border-t border-gray-200/50 dark:border-gray-700/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 mb-12">
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4" aria-label="Daryl Celulares - Inicio">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-600 flex items-center justify-center">
                <span className="text-white font-bold text-xl">DC</span>
              </div>
              <span className="font-bold text-xl text-gray-900 dark:text-white">Daryl Celulares</span>
            </Link>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-xs">
              Tu tienda de tecnología de confianza. Celulares, accesorios y servicios con la mejor atención y garantía oficial.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800/50 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/30 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Empresa</h3>
            <ul className="space-y-2">
              {footerLinks.empresa.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Ayuda</h3>
            <ul className="space-y-2">
              {footerLinks.ayuda.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Legal</h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Categorías</h3>
            <ul className="space-y-2">
              {footerLinks.categorias.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 p-6 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center flex-shrink-0">
                <benefit.icon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.title}</h4>
                <p className="text-gray-600 dark:text-gray-400 text-xs mt-0.5">{benefit.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-gray-200/50 dark:border-gray-700/50">
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            © {year} Daryl Celulares. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-500 dark:text-gray-400">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" /> Av. Providencia 1234, Santiago
            </span>
            <span className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5" /> +56 2 2345 6789
            </span>
            <span className="flex items-center gap-1">
              <Mail className="w-3.5 h-3.5" /> contacto@celularesfuturo.cl
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}