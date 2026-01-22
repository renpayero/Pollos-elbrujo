'use server';

import { getSupabaseClient } from '@/lib/supabase';
import { Tables } from '@/types/database';

export type Producto = Tables<'productos'>;

/**
 * Server Action: Get all active products with available stock
 */
export async function getProductos(): Promise<Producto[]> {
  const supabase = getSupabaseClient();
  
  const { data, error } = await supabase
    .from('productos')
    .select('*')
    .eq('activo', true)
    .gt('stock_quantity', 0)
    .order('categoria', { ascending: true })
    .order('precio', { ascending: true });

  if (error) {
    console.error('Error fetching products:', error);
    return [];
  }

  return data || [];
}

/**
 * Server Action: Get a single product by ID
 */
export async function getProductoById(id: string): Promise<Producto | null> {
  const supabase = getSupabaseClient();
  
  const { data, error } = await supabase
    .from('productos')
    .select('*')
    .eq('id', id)
    .eq('activo', true)
    .single();

  if (error) {
    console.error('Error fetching product:', error);
    return null;
  }

  return data;
}

/**
 * Server Action: Check if sufficient stock is available for a product
 */
export async function checkStock(productId: string, quantity: number): Promise<boolean> {
  const supabase = getSupabaseClient();
  
  const { data, error } = await supabase
    .from('productos')
    .select('stock_quantity')
    .eq('id', productId)
    .single();

  if (error || !data) return false;
  
  return data.stock_quantity >= quantity;
}

/**
 * Server Action: Decrease stock quantity after successful order
 */
export async function decreaseStock(productId: string, quantity: number): Promise<boolean> {
  const supabase = getSupabaseClient();
  
  const { data: product, error: fetchError } = await supabase
    .from('productos')
    .select('stock_quantity')
    .eq('id', productId)
    .single();

  if (fetchError || !product) return false;

  const newStock = product.stock_quantity - quantity;
  
  if (newStock < 0) return false;

  const { error: updateError } = await supabase
    .from('productos')
    .update({ stock_quantity: newStock })
    .eq('id', productId);

  return !updateError;
}
