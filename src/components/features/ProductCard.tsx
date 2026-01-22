'use client';

import React from 'react';
import { type Producto } from '@/actions/products';
import { formatPrice } from '@/lib/utils';
import Button from '@/components/common/Button';
import Tooltip from '@/components/common/Tooltip';
import Image from 'next/image';

interface ProductCardProps {
  producto: Producto;
  onAddToCart: (producto: Producto) => void;
}

export default function ProductCard({ producto, onAddToCart }: ProductCardProps) {
  const isOutOfStock = producto.stock_quantity <= 0;
  const isLowStock = producto.stock_quantity > 0 && producto.stock_quantity < 10;

  return (
    <div className="card-pro group animate-slide-up">
      {/* Product Image PRO */}
      <div className="relative aspect-[4/3] -mx-6 -mt-6 mb-6 bg-surface overflow-hidden">
        {producto.imagen_url ? (
          <Image
            src={producto.imagen_url}
            alt={producto.nombre}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-surface to-surface-elevated">
            <span className="text-4xl mb-2 opacity-20">🍗</span>
          </div>
        )}

        {/* Glossy Stock Badges */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px] flex items-center justify-center">
             <span className="bg-error text-white px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest shadow-lg">
               Sin Stock
             </span>
          </div>
        )}
        {!isOutOfStock && isLowStock && (
          <div className="absolute top-4 right-4 glass px-3 py-1 rounded-full">
            <span className="text-warning text-[10px] font-extrabold uppercase tracking-widest">
              🔥 Últimas un.
            </span>
          </div>
        )}
        
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-background/40 to-transparent pointer-events-none" />
      </div>

      {/* Product Info PRO */}
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="font-display font-bold text-lg text-foreground leading-tight">
              {producto.nombre}
              {producto.categoria === 'Maple' && producto.tooltip_info && (
                <Tooltip content={producto.tooltip_info}>
                  <button className="ml-2 inline-flex items-center justify-center w-5 h-5 rounded-full bg-primary/20 text-primary text-[10px] hover:bg-primary hover:text-white transition-colors">
                    ?
                  </button>
                </Tooltip>
              )}
            </h3>
            {producto.descripcion && (
              <p className="text-xs text-foreground-secondary line-clamp-2 mt-1.5 leading-relaxed">
                {producto.descripcion}
              </p>
            )}
          </div>
          {producto.variante && (
            <span className="shrink-0 px-2 py-1 bg-surface-elevated border border-border text-foreground-secondary text-[10px] font-extrabold rounded-lg shadow-sm">
              {producto.variante}
            </span>
          )}
        </div>

        {/* Footer PRO */}
        <div className="pt-4 border-t border-border flex items-center justify-between">
          <div>
            <div className="text-xs text-foreground-tertiary font-bold uppercase tracking-wider mb-0.5">Precio</div>
            <div className="text-2xl font-display font-extrabold text-primary tracking-tight">
              {formatPrice(producto.precio)}
            </div>
          </div>

          <Button
            onClick={() => onAddToCart(producto)}
            disabled={isOutOfStock}
            size="md"
            className={`rounded-2xl px-6 ${isOutOfStock ? 'opacity-50' : 'animate-bounce-subtle'}`}
          >
            {isOutOfStock ? 'No Disp.' : 'Agregar'}
          </Button>
        </div>
      </div>
    </div>

  );
}
