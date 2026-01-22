'use server';

import { getSupabaseClient } from '@/lib/supabase';
import { preference } from '@/lib/mercadopago';
import { CartItem, calculateTotal, checkComboDiscount, formatWhatsAppMessage, getWhatsAppLink } from '@/services/cart';

interface CreateOrderParams {
  cart: CartItem[];
  customerData: {
    nombre: string;
    telefono: string;
    direccion: string;
    email?: string;
  };
  paymentMethod: 'mercado_pago' | 'manual';
}

export async function createOrder(params: CreateOrderParams) {
  const supabase = getSupabaseClient();
  const SHIPPING_COST = 1000;
  
  // 1. Recalculate totals on server
  const subtotal = params.cart.reduce((sum, item) => sum + (item.producto.precio * item.cantidad), 0);
  const comboDiscount = checkComboDiscount(params.cart, 10);
  const total = calculateTotal(params.cart, SHIPPING_COST, comboDiscount);

  // 2. Create order in DB
  const { data: order, error } = await supabase
    .from('pedidos')
    .insert({
      cliente_nombre: params.customerData.nombre,
      cliente_telefono: params.customerData.telefono,
      cliente_direccion: params.customerData.direccion,
      cliente_email: params.customerData.email,
      metodo_pago: params.paymentMethod,
      subtotal: subtotal,
      descuento: comboDiscount.amount,
      costo_envio: SHIPPING_COST,
      total: total,
      estado: 'pendiente'
    })
    .select()
    .single();

  if (error || !order) {
    console.error('Error creating order:', error);
    throw new Error('No se pudo crear el pedido');
  }

  // 3. Insert order items
  const items = params.cart.map(item => ({
    pedido_id: order.id,
    producto_id: item.producto.id,
    producto_nombre: item.producto.nombre,
    producto_precio: item.producto.precio,
    cantidad: item.cantidad,
    subtotal: item.producto.precio * item.cantidad
  }));

  const { error: itemsError } = await supabase
    .from('items_pedido')
    .insert(items);

  if (itemsError) {
    console.error('Error creating order items:', itemsError);
    // TODO: Rollback order?
  }

  // 4. Handle WhatsApp Flow (Manual)
  const message = formatWhatsAppMessage(
    params.cart,
    total,
    params.customerData.nombre,
    params.customerData.direccion
  );
  const waLink = getWhatsAppLink(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '', message);
  
  return { success: true, orderId: order.id, redirectUrl: waLink };
}

