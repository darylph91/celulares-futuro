import { NextRequest, NextResponse } from 'next/server';
import { orderStore } from '@/lib/store';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    if (body.type === 'payment') {
      const paymentId = body.data.id;
      
      if (!paymentId) {
        return NextResponse.json({ received: true });
      }
      
      const accessToken = process.env.MERCADOPAGO_ACCESS_TOKEN;
      if (!accessToken) {
        return NextResponse.json({ error: 'MercadoPago no configurado' }, { status: 500 });
      }

      const { MercadoPagoConfig, Payment } = await import('mercadopago');
      const client = new MercadoPagoConfig({ accessToken });
      const payment = new Payment(client);

      const paymentData = await payment.get({ id: paymentId });
      
      if (paymentData.status === 'approved') {
        const orderId = paymentData.external_reference;
        if (orderId) {
          const order = orderStore.getById(orderId);
          
          if (order && order.status === 'pending') {
            orderStore.updateStatus(orderId, 'processing');
          }
        }
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json({ error: 'Error procesando webhook' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  return NextResponse.json({ status: 'MercadoPago webhook endpoint' });
}