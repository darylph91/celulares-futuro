'use client';

import { useEffect, useRef, useState, useMemo } from 'react';
import Image from 'next/image';

export function AnimatedBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Pre-generated particle data for deterministic rendering
  const particles = useMemo(() => 
    Array.from({ length: 20 }, (_, i) => {
      // Deterministic pseudo-random based on index
      const seed = (i * 9301 + 49297) % 233280;
      const rand = seed / 233280;
      const seed2 = (i * 1013904223 + 1664525) % 4294967296;
      const rand2 = seed2 / 4294967296;
      const seed3 = (i * 214013 + 2531011) % 4294967296;
      const rand3 = seed3 / 4294967296;
      
      return {
        left: rand * 100,
        top: rand2 * 100,
        hue: 220 + rand3 * 80,
        opacity: 0.3 + rand * 0.4,
        duration: 15 + rand2 * 20,
        delay: rand3 * 5,
      };
    }), 
  []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full overflow-hidden py-16 md:py-24"
      aria-label="Banner promocional"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/30 via-purple-900/20 to-blue-900/30" />
        
        {/* Moving orbs */}
        <div className="absolute -top-40 -left-40 w-80 h-80 rounded-full bg-indigo-500/20 blur-3xl animate-blob-slow" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-purple-500/20 blur-3xl animate-blob-slow animation-delay-2000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-cyan-500/15 blur-3xl animate-blob-slow animation-delay-4000" />
        
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `
            linear-gradient(rgba(99,102,241,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99,102,241,0.5) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }} />
        
        {/* Scanline effect */}
        <div className="absolute inset-0 pointer-events-none" style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)'
        }} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-indigo-950/50 via-purple-950/30 to-blue-950/50 border border-indigo-500/20 shadow-2xl shadow-indigo-500/10">
          
          {/* Left side - Phones showcase */}
          <div className="relative flex flex-col md:flex-row items-center justify-between p-8 md:p-12 gap-8">
            
            {/* iPhone 17 */}
            <div className="relative flex-shrink-0 order-2 md:order-1"
              style={{
                transform: isVisible ? 'translateY(0) rotate(-3deg)' : 'translateY(40px) rotate(-3deg)',
                opacity: isVisible ? 1 : 0,
                transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.2s'
              }}
            >
              <div className="relative">
                {/* Glow behind phone */}
                <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500/30 to-cyan-500/20 rounded-3xl blur-2xl opacity-50 animate-pulse-slow" />
                
                {/* iPhone 17 Pro Max */}
                <div className="relative w-56 h-[280px] md:w-64 md:h-[320px] rounded-3xl bg-[#0a0a0a] border border-gray-700/50 shadow-2xl overflow-hidden"
                  style={{
                    boxShadow: '0 25px 50px -12px rgba(99, 102, 241, 0.25), 0 0 0 1px rgba(99, 102, 241, 0.1), inset 0 1px 0 rgba(255,255,255,0.05)'
                  }}
                >
                  {/* Dynamic Island */}
                  <div className="absolute left-1/2 top-4 -translate-x-1/2 w-16 h-3 rounded-full bg-gray-900 border border-gray-700 z-10" />
                  
                  {/* Screen content */}
                  <div className="absolute inset-4 rounded-2xl bg-gradient-to-br from-indigo-900/50 via-purple-900/30 to-blue-900/50 p-4">
                    <div className="h-full flex flex-col items-center justify-center text-center">
                      <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center mb-3 animate-float">
                        <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <p className="text-sm text-indigo-200 font-bold drop-shadow-sm">A17 Pro</p>
                      <p className="text-xs text-indigo-300 mt-1">Chip más avanzado</p>
                    </div>
                  </div>
                  
                  {/* Camera bump */}
                  <div className="absolute top-16 left-6 w-20 h-20 rounded-2xl bg-gray-900/80 border border-gray-700/50 backdrop-blur-sm">
                    <div className="flex flex-col items-center justify-center h-full gap-1.5 p-2">
                      <div className="w-5 h-5 rounded-full bg-gray-800 border border-gray-600 relative">
                        <div className="absolute inset-1 rounded-full bg-indigo-500/30" />
                      </div>
                      <div className="w-5 h-5 rounded-full bg-gray-800 border border-gray-600 relative">
                        <div className="absolute inset-1 rounded-full bg-indigo-500/30" />
                      </div>
                      <div className="w-5 h-5 rounded-full bg-gray-800 border border-gray-600 relative">
                        <div className="absolute inset-1 rounded-full bg-indigo-500/30" />
                      </div>
                    </div>
                  </div>
                  
                  {/* Bottom accent */}
                  <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-indigo-500/50 via-transparent to-cyan-500/50" />
                </div>
                
                {/* Floating specs */}
                <div className="absolute -right-10 top-20 w-44 bg-black/70 border border-indigo-500/30 rounded-xl p-4 text-xs text-indigo-200 backdrop-blur-sm animate-float-slow shadow-lg shadow-black/30">
                  <p className="font-bold text-white text-sm">48 MP</p>
                  <p className="text-indigo-200">Cámara Principal</p>
                </div>
                <div className="absolute -right-10 bottom-20 w-44 bg-black/70 border border-cyan-500/30 rounded-xl p-4 text-xs text-cyan-200 backdrop-blur-sm animate-float-slow shadow-lg shadow-black/30" style={{ animationDelay: '1s' }}>
                  <p className="font-bold text-white text-sm">6.7"</p>
                  <p className="text-cyan-200">Super Retina XDR</p>
                </div>
              </div>
            </div>

            {/* Center - Text Content */}
            <div className="relative flex-1 text-center order-1 md:order-2 z-20"
              style={{
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                opacity: isVisible ? 1 : 0,
                transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.1s'
              }}
            >
              {/* Text background for readability */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/60 rounded-2xl blur-xl" />
              
              {/* Animated badge */}
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-black/70 border border-indigo-500/50 text-white text-sm font-semibold mb-6 animate-pulse-soft backdrop-blur-sm shadow-lg shadow-black/30">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-400 animate-blink" />
                <span className="tracking-wide">Novedades 2025</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white mb-6 tracking-tight leading-tight drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
                El futuro en
                <br />
                <span className="bg-gradient-to-r from-indigo-300 via-purple-300 to-cyan-300 bg-clip-text text-transparent">
                  tus manos
                </span>
              </h1>
              
              <p className="text-lg md:text-xl lg:text-2xl text-gray-100 mb-8 max-w-2xl mx-auto leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]">
                <span className="font-semibold text-white">iPhone 17 Pro Max</span> &amp; <span className="font-semibold text-white">Galaxy S26 Ultra</span>. 
                <br />
                <span className="text-indigo-200 font-medium">Titanio, IA y cámaras que redefinen lo posible.</span>
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="/productos?category=celulares"
                  className="group relative px-10 py-4.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-lg overflow-hidden hover:from-indigo-500 hover:to-purple-500 transition-all duration-300 shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Explorar celulares
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
                <a
                  href="/ofertas"
                  className="px-10 py-4.5 rounded-xl border-2 border-white/30 text-white font-bold text-lg hover:bg-white/10 hover:border-white transition-all duration-300 backdrop-blur-sm"
                >
                  Ver ofertas
                </a>
              </div>
              
              {/* Stats */}
              <div className="mt-12 flex flex-wrap items-center justify-center gap-6 md:gap-10 text-base">
                <div className="flex items-center gap-2.5 text-gray-100 bg-black/40 px-4 py-2.5 rounded-xl backdrop-blur-sm border border-white/10">
                  <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="font-medium">Garantía oficial</span>
                </div>
                <div className="flex items-center gap-2.5 text-gray-100 bg-black/40 px-4 py-2.5 rounded-xl backdrop-blur-sm border border-white/10">
                  <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="font-medium">Envío gratis +$500K</span>
                </div>
                <div className="flex items-center gap-2.5 text-gray-100 bg-black/40 px-4 py-2.5 rounded-xl backdrop-blur-sm border border-white/10">
                  <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="font-medium">30 días devolución</span>
                </div>
              </div>
            </div>

            {/* Galaxy S26 Ultra */}
            <div className="relative flex-shrink-0 order-3 md:order-3"
              style={{
                transform: isVisible ? 'translateY(0) rotate(3deg)' : 'translateY(40px) rotate(3deg)',
                opacity: isVisible ? 1 : 0,
                transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.3s'
              }}
            >
              <div className="relative">
                {/* Glow behind phone */}
                <div className="absolute -inset-4 bg-gradient-to-tl from-purple-500/30 to-pink-500/20 rounded-3xl blur-2xl opacity-50 animate-pulse-slow" style={{ animationDelay: '1s' }} />
                
                {/* Galaxy S26 Ultra */}
                <div className="relative w-56 h-[280px] md:w-64 md:h-[320px] rounded-3xl bg-[#0a0a0a] border border-gray-700/50 shadow-2xl overflow-hidden"
                  style={{
                    boxShadow: '0 25px 50px -12px rgba(168, 85, 247, 0.25), 0 0 0 1px rgba(168, 85, 247, 0.1), inset 0 1px 0 rgba(255,255,255,0.05)'
                  }}
                >
                  {/* Top speaker */}
                  <div className="absolute left-1/2 top-4 -translate-x-1/2 w-12 h-1.5 rounded-full bg-gray-900 border border-gray-700 z-10" />
                  
                  {/* Screen content */}
                  <div className="absolute inset-4 rounded-2xl bg-gradient-to-br from-purple-900/50 via-pink-900/30 to-orange-900/50 p-4">
                    <div className="h-full flex flex-col items-center justify-center text-center">
                      <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-3 animate-float" style={{ animationDelay: '0.5s' }}>
                        <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                        </svg>
                      </div>
                      <p className="text-sm text-purple-200 font-bold drop-shadow-sm">Galaxy AI</p>
                      <p className="text-xs text-purple-300 mt-1">Inteligencia integrada</p>
                    </div>
                  </div>
                  
                  {/* Camera array */}
                  <div className="absolute top-16 right-6 w-16 h-48 rounded-2xl bg-gray-900/80 border border-gray-700/50 backdrop-blur-sm">
                    <div className="flex flex-col items-center justify-center h-full gap-3 p-2">
                      <div className="w-9 h-9 rounded-xl bg-gray-800 border border-gray-600 relative flex items-center justify-center">
                        <div className="w-5 h-5 rounded-full bg-purple-500/30" />
                      </div>
                      <div className="w-9 h-9 rounded-xl bg-gray-800 border border-gray-600 relative flex items-center justify-center">
                        <div className="w-5 h-5 rounded-full bg-purple-500/30" />
                      </div>
                      <div className="w-9 h-9 rounded-xl bg-gray-800 border border-gray-600 relative flex items-center justify-center">
                        <div className="w-5 h-5 rounded-full bg-purple-500/30" />
                      </div>
                      <div className="w-9 h-9 rounded-xl bg-gray-800 border border-gray-600 relative flex items-center justify-center">
                        <svg className="w-4 h-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  
                  {/* S Pen indicator */}
                  <div className="absolute bottom-16 right-2 w-6 h-24 rounded-r-xl bg-gray-900/50 border border-gray-700/50 border-l-0" />
                  
                  {/* Bottom accent */}
                  <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-purple-500/50 via-transparent to-pink-500/50" />
                </div>
                
                {/* Floating specs */}
                <div className="absolute -left-10 top-20 w-44 bg-black/70 border border-purple-500/30 rounded-xl p-4 text-xs text-purple-200 backdrop-blur-sm animate-float-slow shadow-lg shadow-black/30" style={{ animationDelay: '0.5s' }}>
                  <p className="font-bold text-white text-sm">200 MP</p>
                  <p className="text-purple-200">Cámara Principal</p>
                </div>
                <div className="absolute -left-10 bottom-20 w-44 bg-black/70 border border-pink-500/30 rounded-xl p-4 text-xs text-pink-200 backdrop-blur-sm animate-float-slow shadow-lg shadow-black/30" style={{ animationDelay: '1.5s' }}>
                  <p className="font-bold text-white text-sm">6.8"</p>
                  <p className="text-pink-200">Dynamic AMOLED 2X</p>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative bottom line */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
        </div>

        {/* Floating particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          {particles.map((p, i) => (
            <div
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full"
              style={{
                left: `${p.left}%`,
                top: `${p.top}%`,
                background: `hsl(${p.hue}, 80%, 60%)`,
                opacity: p.opacity,
                animation: `float-particle ${p.duration}s infinite linear`,
                animationDelay: `${p.delay}s`,
              }}
            />
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes blob-slow {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -30px) scale(1.05); }
          66% { transform: translate(-20px, 20px) scale(0.95); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(2deg); }
        }
        @keyframes pulse-soft {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes float-particle {
          0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
          10% { opacity: 0.4; }
          90% { opacity: 0.4; }
          100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
        }
        .animate-blob-slow { animation: blob-slow 20s infinite ease-in-out; }
        .animate-float { animation: float 3s infinite ease-in-out; }
        .animate-float-slow { animation: float-slow 6s infinite ease-in-out; }
        .animate-pulse-slow { animation: pulse-soft 4s infinite ease-in-out; }
        .animate-blink { animation: blink 1.5s infinite ease-in-out; }
        .animate-gradient { background-size: 200% 200%; animation: gradient 8s ease infinite; }
        .animation-delay-2000 { animation-delay: -7s; }
        .animation-delay-4000 { animation-delay: -14s; }
      `}</style>
    </section>
  );
}