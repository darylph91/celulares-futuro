import { NextRequest, NextResponse } from 'next/server';
import { orderStore } from '@/lib/store';

export async function POST(request: NextRequest) {
  try {
    const { orderId, amount } = await request.json();
    
    const order = orderStore.getById(orderId);
    if (!order) {
      return NextResponse.json({ error: 'Orden no encontrada' }, { status: 404 });
    }

    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
    
    if (!stripeSecretKey) {
      return NextResponse.json({ 
        error: 'Stripe no configurado',
        url: `/checkout/exito?order=${orderId}&demo=true`
      }, { status: 500 });
    }

    const Stripe = (await import('stripe')).default;
    const stripe = new Stripe(stripeSecretKey, {
      apiVersion: '2025-02-24.acacia',
    });

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: order.items.map(item => ({
        price_data: {
          currency: 'clp',
          product_data: {
            name: item.product.name,
            description: item.product.description.substring(0, 100),
            images: item.product.images.slice(0, 1),
            metadata: {
              productId: item.product.id,
            },
          },
          unit_amount: item.product.price,
        },
        quantity: item.quantity,
      })),
      mode: 'payment',
      success_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/checkout/exito?order=${orderId}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/checkout?canceled=true`,
      metadata: {
        orderId: order.id,
      },
      shipping_address_collection: {
        allowed_countries: ['CL'],
      },
      billing_address_collection: 'required',
      customer_email: order.shippingAddress.fullName.includes('@') ? undefined : order.shippingAddress.fullName,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error('Stripe error:', error);
    return NextResponse.json({ error: 'Error al crear sesión de pago' }, { status: 500 });
  }
}