'use client';

import React, { Suspense, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useCartContext } from '@/context/CartContext';
import Button from '@/components/common/Button';

// Force dynamic rendering as we use searchParams
export const dynamic = 'force-dynamic';

function SuccessContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { clearCart } = useCartContext();
  const orderId = searchParams.get('orderId');

  useEffect(() => {
    // Clear cart on successful purchase
    if (orderId) {
      clearCart();
    }
  }, [orderId, clearCart]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="card-pro max-w-lg w-full p-10 text-center shadow-2xl animate-fade-in border-primary/20">
        <div className="mb-8 relative inline-block">
          <div className="w-24 h-24 bg-primary/10 text-primary rounded-[2rem] flex items-center justify-center animate-bounce-subtle">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-warning text-white rounded-full flex items-center justify-center text-lg animate-pulse">
            🎉
          </div>
        </div>
        
        <h1 className="text-4xl font-display font-black text-foreground mb-4 leading-tight">
          ¡Pedido <span className="text-primary italic">Confirmado!</span>
        </h1>
        
        <div className="bg-surface rounded-2xl p-6 mb-8 border border-border">
          <p className="text-foreground-secondary font-medium mb-1 uppercase tracking-widest text-[10px] font-bold">Referencia del Pedido</p>
          {orderId && (
            <span className="text-xl font-mono font-bold text-primary">#{orderId.slice(0, 8)}</span>
          )}
          <p className="text-sm text-foreground-secondary mt-4 leading-relaxed">
            Hemos registrado tu pedido. Si no fuiste redirigido automáticamente a WhatsApp, por favor contactanos.
          </p>
        </div>

        <div className="space-y-4">
          <Button 
            onClick={() => router.push('/')} 
            variant="primary" 
            size="lg" 
            className="w-full h-14 rounded-2xl shadow-lg"
          >
            Seguir Comprando
          </Button>
          
          <p className="text-xs text-foreground-tertiary font-bold uppercase tracking-widest">
            Pollos El Brujo &copy; 2026
          </p>
        </div>
      </div>
    </div>

  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <SuccessContent />
    </Suspense>
  );
}
