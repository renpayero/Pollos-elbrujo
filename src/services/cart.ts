import { type Producto } from '@/actions/products';

export interface CartItem {
  producto: Producto;
  cantidad: number;
}

export interface ComboDiscount {
  applied: boolean;
  percentage: number;
  amount: number;
}

/**
 * Check if cart qualifies for combo discount
 * Combo: 5kg Filet + 1 Maple = 10% discount
 */
export function checkComboDiscount(cart: CartItem[], discountPercentage: number = 10): ComboDiscount {
  const hasFilet5kg = cart.some(
    item => item.producto.categoria === 'Filet' && 
    item.producto.nombre.includes('5kg') &&
    item.cantidad >= 1
  );

  const hasMaple = cart.some(
    item => item.producto.categoria === 'Maple' &&
    item.cantidad >= 1
  );

  const applied = hasFilet5kg && hasMaple;

  if (!applied) {
    return { applied: false, percentage: 0, amount: 0 };
  }

  const subtotal = calculateSubtotal(cart);
  const discountAmount = (subtotal * discountPercentage) / 100;

  return {
    applied: true,
    percentage: discountPercentage,
    amount: discountAmount,
  };
}

/**
 * Calculate cart subtotal
 */
export function calculateSubtotal(cart: CartItem[]): number {
  return cart.reduce((sum, item) => {
    return sum + (item.producto.precio * item.cantidad);
  }, 0);
}

/**
 * Calculate total with discount and shipping
 */
export function calculateTotal(
  cart: CartItem[],
  shippingCost: number,
  comboDiscount: ComboDiscount
): number {
  const subtotal = calculateSubtotal(cart);
  const total = subtotal - comboDiscount.amount + shippingCost;
  return Math.max(0, total);
}

/**
 * Format WhatsApp message with order details
 */
export function formatWhatsAppMessage(
  cart: CartItem[],
  total: number,
  clientName: string,
  address?: string
): string {
  const items = cart.map(item => 
    `• ${item.cantidad}x ${item.producto.nombre} - $${(item.producto.precio * item.cantidad).toFixed(2)}`
  ).join('\n');

  const addressLine = address ? `\n📍 *Dirección:* ${address}` : '';

  return encodeURIComponent(
    `🍗 *Nuevo Pedido - Pollos El Brujo*\n\n` +
    `👤 *Cliente:* ${clientName}${addressLine}\n\n` +
    `📦 *Productos:*\n${items}\n\n` +
    `💰 *Total:* $${total.toFixed(2)}`
  );
}

/**
 * Generate WhatsApp link
 */
export function getWhatsAppLink(phoneNumber: string, message: string): string {
  const cleanPhone = phoneNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanPhone}?text=${message}`;
}
