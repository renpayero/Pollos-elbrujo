'use server';

import { getSupabaseClient } from '@/lib/supabase';
import { revalidatePath } from 'next/cache';

export async function updateProduct(id: string, data: { precio?: number; stock_quantity?: number; activo?: boolean }) {
  const supabase = getSupabaseClient();
  
  const { error } = await supabase
    .from('productos')
    .update(data)
    .eq('id', id);

  if (error) throw new Error('Failed to update product');
  
  revalidatePath('/admin/productos');
  revalidatePath('/'); // Update public catalog as well
}

export async function getAdminStats() {
  const supabase = getSupabaseClient();
  
  // Simple stats for dashboard
  const { count: productsCount } = await supabase.from('productos').select('*', { count: 'exact', head: true });
  const { count: ordersCount } = await supabase.from('pedidos').select('*', { count: 'exact', head: true });
  const { count: pendingOrders } = await supabase.from('pedidos').select('*', { count: 'exact', head: true }).eq('estado', 'pendiente');
  
  return {
    products: productsCount || 0,
    orders: ordersCount || 0,
    pending: pendingOrders || 0
  };
}

export async function getOrders() {
  const supabase = getSupabaseClient();
  
  const { data, error } = await supabase
    .from('pedidos')
    .select(`
      *,
      items:items_pedido(*)
    `)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching orders:', error);
    return [];
  }

  return data;
}

export async function updateOrderStatus(orderId: string, status: string) {
  const supabase = getSupabaseClient();
  
  const { error } = await supabase
    .from('pedidos')
    .update({ estado: status })
    .eq('id', orderId);

  if (error) throw new Error('Failed to update order status');
  
  revalidatePath('/admin/pedidos');
}

