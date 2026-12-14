# Celulares Futuro - E-commerce Futurista

Un e-commerce completo para venta de celulares, accesorios y servicios técnicos con diseño minimalista high-tech, panel de administración propio y checkout con Stripe/MercadoPago.

## 🚀 Características

- **Diseño Minimalista High-Tech**: Glassmorphism, animaciones sutiles, modo oscuro/claro
- **Catálogo Completo**: Celulares, accesorios y servicios con filtros avanzados
- **Carrito de Compras**: Persistente en localStorage, drawer lateral
- **Checkout Multi-Pago**: Stripe, MercadoPago y transferencia bancaria
- **Panel de Admin**: CRUD de productos, gestión de pedidos y usuarios
- **Autenticación**: Login/registro con JWT en localStorage
- **Responsive**: Mobile-first, funciona en todos los dispositivos
- **TypeScript**: Tipado estricto en todo el proyecto

## 🛠 Stack Tecnológico

- **Framework**: Next.js 16 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS 4
- **Iconos**: Lucide React
- **Pagos**: Stripe + MercadoPago
- **Estado**: React Context + localStorage
- **Utilidades**: clsx + tailwind-merge

## 📦 Instalación

```bash
# Clonar/entrar al proyecto
cd celulares-futuro

# Instalar dependencias
bun install
# o npm install / pnpm install

# Copiar variables de entorno
cp .env.example .env.local

# Editar .env.local con tus claves de Stripe y MercadoPago
# (opcional para desarrollo - funciona en modo demo)

# Ejecutar en desarrollo
bun dev
# o npm run dev
```

## 🔑 Configuración de Pagos

### Stripe
1. Crea una cuenta en [stripe.com](https://stripe.com)
2. Obtén tus claves de prueba en Dashboard > Developers > API keys
3. Agrega a `.env.local`:
   ```
   STRIPE_SECRET_KEY=sk_test_...
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
   STRIPE_WEBHOOK_SECRET=whsec_...
   ```
4. Para webhooks locales: `stripe listen --forward-to localhost:3000/api/stripe/webhook`

### MercadoPago
1. Crea una cuenta en [mercadopago.com](https://mercadopago.com)
2. Obtén credenciales en [Credenciales](https://www.mercadopago.com.ar/developers/panel/credentials)
3. Agrega a `.env.local`:
   ```
   MERCADOPAGO_ACCESS_TOKEN=APP_USR-...
   MERCADOPAGO_PUBLIC_KEY=APP_USR-...
   MERCADOPAGO_WEBHOOK_SECRET=...
   ```

## 👤 Acceso al Panel Admin

**Credenciales de prueba:**
- Email: `admin@celularesfuturo.com`
- Contraseña: `admin123`

Accede en: `http://localhost:3000/admin`

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── api/                    # API Routes
│   │   ├── create-checkout-session/
│   │   ├── create-mercadopago-preference/
│   │   └── mercadopago/webhook/
│   ├── admin/                  # Panel de administración
│   ├── carrito/                # Carrito de compras
│   ├── checkout/               # Checkout (multi-step)
│   │   └── exito/              # Página de éxito
│   ├── login/                  # Inicio de sesión
│   ├── register/               # Registro
│   ├── cuenta/                 # Mi cuenta
│   ├── producto/[id]/          # Detalle de producto
│   ├── productos/              # Listado con filtros
│   ├── ofertas/                # Página de ofertas
│   ├── globals.css             # Estilos globales + tema
│   ├── layout.tsx              # Layout principal
│   └── page.tsx                # Home
├── components/
│   ├── ui/                     # Componentes base (Button, Input, Card, Modal, etc.)
│   ├── layout/                 # Header, Footer
│   ├── home/                   # Hero
│   ├── products/               # ProductCard, ProductGrid
│   └── cart/                   # CartDrawer
├── context/
│   ├── AuthContext.tsx         # Autenticación
│   ├── CartContext.tsx         # Carrito
│   └── ThemeContext.tsx        # Tema oscuro/claro
├── lib/
│   ├── store.ts                # localStorage store (productos, usuarios, pedidos)
│   └── utils.ts                # Utilidades (cn, formatPrice, etc.)
└── types/
    └── index.ts                # Tipos TypeScript
```

## 🎨 Personalización del Tema

Edita `src/app/globals.css` en la sección `:root` y `.dark` para cambiar:
- Colores principales (`--primary`, `--secondary`, etc.)
- Radio de bordes (`--radius`)
- Sombras y transiciones

## 📱 Páginas Incluidas

| Ruta | Descripción |
|------|-------------|
| `/` | Home con Hero, productos destacados, categorías |
| `/productos` | Catálogo con filtros (búsqueda, categoría, precio, orden) |
| `/producto/[id]` | Detalle completo con galería, specs, compra |
| `/carrito` | Carrito persistente con resumen y envío gratis |
| `/checkout` | Checkout 3 pasos: datos → envío → pago |
| `/checkout/exito` | Confirmación con detalles |
| `/ofertas` | Productos en descuento |
| `/login` | Inicio de sesión |
| `/register` | Registro de usuarios |
| `/cuenta` | Perfil, pedidos, direcciones, favoritos, seguridad |
| `/admin` | Panel admin (CRUD productos, pedidos, usuarios) |

## 🚀 Despliegue

### Vercel (Recomendado)
```bash
# Conectar repo a Vercel
# Agregar variables de entorno en Settings > Environment Variables
# Deploy automático en push a main
```

### Docker
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 📝 Scripts Disponibles

```bash
bun dev          # Desarrollo con Turbopack
bun build        # Build de producción
bun start        # Servidor de producción
bun lint         # ESLint
```

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

MIT License - libre para uso personal y comercial.

## 💡 Próximas Mejoras

- [ ] Base de datos real (PostgreSQL + Prisma)
- [ ] CMS para contenido (blog, páginas estáticas)
- [ ] Notificaciones push/email
- [ ] Programa de fidelidad/puntos
- [ ] Multi-idioma (i18n)
- [ ] PWA con Service Workers
- [ ] Tests E2E (Playwright)
- [ ] Analytics (Vercel Analytics / GA4)

---

**Desarrollado con ❤️ usando Next.js + TypeScript + Tailwind CSS**