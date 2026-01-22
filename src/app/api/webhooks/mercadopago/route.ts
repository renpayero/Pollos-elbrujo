import { NextRequest, NextResponse } from 'next/server';
import { Payment } from 'mercadopago';
import client from '@/lib/mercadopago';
import { getSupabaseClient } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, data } = body;

    // Solo nos interesa cuando se crea/actualiza un pago
    if (type === 'payment' && data?.id) {
      const payment = await new Payment(client).get({ id: data.id });
      
      if (payment.status === 'approved') {
        const orderId = payment.external_reference;
        const paymentId = String(payment.id);

        if (!orderId) {
          console.error('Webhook: Payment approved but missing external_reference');
          return NextResponse.json({ error: 'Missing external_reference' }, { status: 400 });
        }

        // Llamar a RPC para confirmar orden y actualizar stock atómicamente
        const supabase = getSupabaseClient();
        
        const { data: rpcResult, error: rpcError } = await supabase.rpc(
          'confirm_order_and_update_stock', 
          { 
            p_order_id: orderId,
            p_payment_id: paymentId
          }
        );

        if (rpcError) {
          console.error('Webhook: Error executing confirm_order RPC:', rpcError);
          return NextResponse.json({ error: 'Database update failed' }, { status: 500 });
        }

        console.log(`Webhook: Order ${orderId} confirmed and stock updated. Payment ID: ${paymentId}`);
        return NextResponse.json({ success: true, message: 'Order confirmed' }, { status: 200 });
      }
    }

    return NextResponse.json({ received: true }, { status: 200 });
  } catch (error) {
    console.error('Webhook Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
