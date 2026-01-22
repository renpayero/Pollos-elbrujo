'use client';

import React, { useState } from 'react';
import { useCartContext } from '@/context/CartContext';
import { createOrder } from '@/actions/checkout';
import Button from '@/components/common/Button';
import { formatPrice } from '@/lib/utils';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const { cart, total, subtotal, shippingCost, comboDiscount } = useCartContext();
  const router = useRouter();
  
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    direccion: '',
    email: ''
  });
  
  const [paymentMethod, setPaymentMethod] = useState<'mercado_pago' | 'manual'>('manual');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (cart.length === 0) {
    return (
      <div className="container py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Tu carrito está vacío</h1>
        <Button onClick={() => router.push('/')}>Volver al catálogo</Button>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await createOrder({
        cart,
        customerData: formData,
        paymentMethod
      });

      if (result.success && result.redirectUrl) {
        // Redireccionar al pago o WhatsApp
        window.location.href = result.redirectUrl;
      } else {
        setError('Ocurrió un error al procesar el pedido.');
      }
    } catch (err) {
      console.error(err);
      setError('Error inesperado. Por favor intentá nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background py-16">
      <div className="container max-w-5xl">
        <div className="mb-12 text-center">
            <h1 className="text-4xl md:text-5xl font-display font-black text-foreground mb-4">
              Finalizar <span className="text-primary italic">Pedido</span>
            </h1>
            <p className="text-foreground-secondary font-medium max-w-md mx-auto">
              Completá tus datos para que podamos coordinar la entrega por WhatsApp.
            </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Formulario PRO */}
          <div className="lg:col-span-7 card-pro p-8 md:p-10 shadow-xl border-primary/10">
            <h2 className="text-xl font-display font-bold mb-8 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm">1</span>
              Información de Entrega
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-foreground-tertiary uppercase tracking-widest ml-1">Nombre Completo</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: Juan Pérez"
                    className="w-full px-5 py-3.5 bg-surface border border-border rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-foreground"
                    value={formData.nombre}
                    onChange={e => setFormData({...formData, nombre: e.target.value})}
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-bold text-foreground-tertiary uppercase tracking-widest ml-1">WhatsApp</label>
                  <input
                    type="tel"
                    required
                    placeholder="11 1234 5678"
                    className="w-full px-5 py-3.5 bg-surface border border-border rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-foreground"
                    value={formData.telefono}
                    onChange={e => setFormData({...formData, telefono: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-foreground-tertiary uppercase tracking-widest ml-1">Dirección Exacta</label>
                <input
                  type="text"
                  required
                  placeholder="Calle, Número, Localidad"
                  className="w-full px-5 py-3.5 bg-surface border border-border rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-foreground"
                  value={formData.direccion}
                  onChange={e => setFormData({...formData, direccion: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-foreground-tertiary uppercase tracking-widest ml-1">Email (Opcional)</label>
                <input
                  type="email"
                  placeholder="tu@email.com"
                  className="w-full px-5 py-3.5 bg-surface border border-border rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-foreground"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>

              <div className="pt-6">
                <div className="bg-primary-soft p-6 rounded-3xl border border-primary/20 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform duration-500">
                    <span className="text-4xl">📱</span>
                  </div>
                  <h3 className="text-lg font-display font-bold mb-2 flex items-center gap-2 text-primary">
                    Confirmación por WhatsApp
                  </h3>
                  <p className="text-sm text-primary/80 font-medium leading-relaxed">
                    Al confirmar, registraremos tu pedido y te enviaremos a WhatsApp para coordinar el pago y envío.
                  </p>
                </div>
              </div>

              {error && (
                <div className="bg-error/10 text-error p-4 rounded-2xl text-sm font-bold animate-shake">
                  ⚠️ {error}
                </div>
              )}

              <Button
                type="submit"
                size="lg"
                className="w-full h-16 rounded-2xl shadow-xl animate-bounce-subtle"
                loading={loading}
              >
                Registrar y Enviar a WhatsApp
                <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
              </Button>
            </form>
          </div>

          {/* Resumen PRO */}
          <div className="lg:col-span-5 space-y-6">
            <div className="card-pro p-8 bg-surface shadow-lg border-border relative">
              <h2 className="text-xl font-display font-bold mb-8 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-foreground/5 text-foreground flex items-center justify-center text-sm font-black">?</span>
                Tu Pedido
              </h2>
              
              <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2 mb-8 custom-scrollbar">
                {cart.map(item => (
                  <div key={item.producto.id} className="flex justify-between items-center bg-surface-elevated/50 p-3 rounded-2xl border border-border">
                    <div className="min-w-0">
                      <span className="font-bold text-sm block truncate">{item.producto.nombre}</span>
                      <div className="text-[10px] font-extrabold text-foreground-tertiary uppercase tracking-widest mt-0.5">
                        {item.cantidad} x {formatPrice(item.producto.precio)}
                      </div>
                    </div>
                    <span className="font-display font-black text-sm text-foreground ml-4">{formatPrice(item.producto.precio * item.cantidad)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-6 space-y-3">
                <div className="flex justify-between text-sm font-medium text-foreground-secondary">
                  <span>Subtotal</span>
                  <span className="text-foreground">{formatPrice(subtotal)}</span>
                </div>
                {comboDiscount.applied && (
                  <div className="flex justify-between text-sm font-bold text-primary">
                    <span className="flex items-center gap-1.5">
                      <span className="text-xs">🎉</span> Combo Ahorro
                    </span>
                    <span>-{formatPrice(comboDiscount.amount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-medium text-foreground-secondary">
                  <span>Envío a Domicilio</span>
                  <span className="text-foreground">{formatPrice(shippingCost)}</span>
                </div>
              </div>

              <div className="border-t-2 border-border border-dashed pt-6 mt-6 flex justify-between items-end">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-foreground-tertiary uppercase tracking-widest">Total Estimado</span>
                  <span className="text-4xl font-display font-black text-primary tracking-tighter leading-none mt-1">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="bg-surface-elevated border border-border rounded-3xl p-6 text-center shadow-sm">
                <p className="text-[10px] text-foreground-tertiary font-bold uppercase tracking-[0.2em] mb-3">Seguridad Garantizada</p>
                <div className="flex justify-center gap-3 grayscale opacity-30">
                  <div className="w-8 h-8 rounded bg-foreground/10" />
                  <div className="w-8 h-8 rounded bg-foreground/10" />
                  <div className="w-8 h-8 rounded bg-foreground/10" />
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

