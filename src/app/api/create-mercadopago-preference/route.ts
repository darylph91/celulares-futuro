import { NextRequest, NextResponse } from 'next/server';
import { orderStore } from '@/lib/store';

export async function POST(request: NextRequest) {
  try {
    const { orderId, amount } = await request.json();
    
    const order = orderStore.getById(orderId);
    if (!order) {
      return NextResponse.json({ error: 'Orden no encontrada' }, { status: 404 });
    }

    const accessToken = process.env.MERCADOPAGO_ACCESS_TOKEN;
    
    if (!accessToken) {
      return NextResponse.json({ 
        error: 'MercadoPago no configurado',
        init_point: `/checkout/exito?order=${orderId}&demo=true`
      }, { status: 500 });
    }

    const { MercadoPagoConfig, Preference } = await import('mercadopago');
    const client = new MercadoPagoConfig({ accessToken });

    const preference = new Preference(client);

    const response = await preference.create({
      body: {
        items: order.items.map((item, index) => ({
          id: item.product.id,
          title: item.product.name,
          description: item.product.description.substring(0, 200),
          picture_url: item.product.images[0],
          category_id: 'electronics',
          quantity: item.quantity,
          currency_id: 'CLP',
          unit_price: item.product.price,
        })),
        payer: {
          name: order.shippingAddress.fullName.split(' ')[0],
          surname: order.shippingAddress.fullName.split(' ').slice(1).join(' '),
          email: order.shippingAddress.fullName.includes('@') ? order.shippingAddress.fullName : undefined,
          phone: {
            area_code: '56',
            number: order.shippingAddress.phone.replace(/\D/g, ''),
          },
          address: {
            street_name: order.shippingAddress.address,
            zip_code: order.shippingAddress.postalCode,
          },
        },
        back_urls: {
          success: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/checkout/exito?order=${orderId}`,
          failure: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/checkout?failed=true`,
          pending: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/checkout?pending=true`,
        },
        auto_return: 'approved',
        external_reference: order.id,
        notification_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/mercadopago/webhook`,
        expires: false,
      },
    });
    
    return NextResponse.json({ 
      init_point: response.init_point,
      sandbox_init_point: response.sandbox_init_point,
      id: response.id,
    });
  } catch (error) {
    console.error('MercadoPago error:', error);
    return NextResponse.json({ error: 'Error al crear preferencia de pago' }, { status: 500 });
  }
}