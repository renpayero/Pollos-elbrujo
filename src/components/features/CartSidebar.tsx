'use client';

import { useCart } from '@/hooks/useCart';
import { formatPrice } from '@/lib/utils';
import Button from '@/components/common/Button';
import Image from 'next/image';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
  const { cart, removeItem, updateQuantity, subtotal, comboDiscount, shippingCost, total, itemCount } = useCart();

  if (!isOpen) return null;

  return (
    <>
      {/* PRO Overlay */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 animate-fade-in"
        onClick={onClose}
      />

      {/* PRO Sidebar with Glassmorphism */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md glass z-50 shadow-2xl flex flex-col animate-slide-in p-1">
        <div className="flex flex-col h-full m-1 rounded-[2rem] bg-surface-elevated shadow-inner overflow-hidden border border-border">
          {/* Header PRO */}
          <div className="p-8 border-b border-border">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-display font-extrabold text-foreground">
                  Tu Carrito
                </h2>
                <p className="text-xs text-foreground-tertiary font-bold uppercase tracking-widest mt-1">
                  {itemCount} {itemCount === 1 ? 'Producto' : 'Productos'}
                </p>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-surface border border-border text-foreground-secondary hover:text-primary transition-all hover:rotate-90"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Cart Items PRO */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-24 h-24 mb-6 rounded-full bg-primary/5 flex items-center justify-center">
                   <span className="text-4xl opacity-40">🛍️</span>
                </div>
                <h3 className="text-lg font-display font-bold text-foreground">Tu carrito está vacío</h3>
                <p className="text-sm text-foreground-secondary mt-2 max-w-[200px]">
                  ¡Agregá algo rico de nuestro catálogo!
                </p>
                <button 
                    onClick={onClose}
                    className="mt-6 text-primary font-bold text-sm hover:underline"
                >
                  Seguir Comprando
                </button>
              </div>
            ) : (
              cart.map((item, index) => (
                <div 
                    key={item.producto.id} 
                    className="flex gap-4 p-4 rounded-3xl bg-surface border border-border hover:border-primary-soft transition-all group animate-slide-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="w-20 h-20 rounded-2xl bg-surface-elevated border border-border overflow-hidden relative shrink-0">
                    {item.producto.imagen_url ? (
                        <Image src={item.producto.imagen_url} alt={item.producto.nombre} fill className="object-cover" />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-xl">🍗</div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-foreground text-sm truncate">{item.producto.nombre}</h3>
                    <p className="text-[11px] font-bold text-primary mt-1 uppercase tracking-tight">
                      {formatPrice(item.producto.precio)} un.
                    </p>
                    
                    <div className="mt-3 flex items-center gap-1">
                      <div className="flex items-center bg-surface-elevated border border-border rounded-xl p-0.5">
                        <button
                          onClick={() => updateQuantity(item.producto.id, item.cantidad - 1)}
                          className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-primary/10 hover:text-primary transition-colors disabled:opacity-30"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M20 12H4" /></svg>
                        </button>
                        <span className="w-8 text-center text-xs font-extrabold">{item.cantidad}</span>
                        <button
                          onClick={() => updateQuantity(item.producto.id, item.cantidad + 1)}
                          className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-primary/10 hover:text-primary transition-colors disabled:opacity-30"
                          disabled={item.cantidad >= item.producto.stock_quantity}
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" /></svg>
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right flex flex-col justify-between">
                    <p className="font-display font-bold text-foreground">
                      {formatPrice(item.producto.precio * item.cantidad)}
                    </p>
                    <button
                      onClick={() => removeItem(item.producto.id)}
                      className="text-foreground-tertiary hover:text-error transition-colors p-1"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Totals Section PRO */}
          {cart.length > 0 && (
            <div className="p-8 bg-surface border-t border-border space-y-6">
              <div className="space-y-3">
                <div className="flex justify-between text-sm text-foreground-secondary font-medium">
                  <span>Subtotal acumulado</span>
                  <span className="text-foreground">{formatPrice(subtotal)}</span>
                </div>
                
                {comboDiscount.applied && (
                  <div className="flex justify-between items-center bg-primary/5 p-3 rounded-2xl border border-primary/10">
                    <div className="flex flex-col">
                        <span className="text-xs font-bold text-primary uppercase tracking-widest">🎉 Combo Ahorro</span>
                        <span className="text-[10px] text-primary/60">Descuento aplicado</span>
                    </div>
                    <span className="font-bold text-primary">-{formatPrice(comboDiscount.amount)}</span>
                  </div>
                )}
                
                <div className="flex justify-between text-sm text-foreground-secondary font-medium">
                  <span>Logística de Envío</span>
                  <span className="text-foreground">{formatPrice(shippingCost)}</span>
                </div>
              </div>

              <div className="pt-6 border-t border-border flex justify-between items-end">
                <div>
                    <span className="text-xs font-bold text-foreground-tertiary uppercase tracking-widest">Total a pagar</span>
                    <div className="text-3xl font-display font-extrabold text-foreground tracking-tight leading-none mt-1">
                      {formatPrice(total)}
                    </div>
                </div>
              </div>

              <Button
                variant="primary"
                size="lg"
                className="w-full h-14 rounded-2xl shadow-lg"
                onClick={() => {
                  window.location.href = '/checkout';
                }}
              >
                Continuar al Checkout
                <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Button>
            </div>
          )}
        </div>
      </div>

    </>
  );
}
