'use client';

import React, { useState, useEffect } from 'react';
import { getProductos, type Producto } from '@/actions/products';
import { useCart } from '@/hooks/useCart';
import ProductCard from '@/components/features/ProductCard';
import CartSidebar from '@/components/features/CartSidebar';
import Button from '@/components/common/Button';

import ThemeToggle from '@/components/common/ThemeToggle';

export default function HomePage() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [loading, setLoading] = useState(true);
  const [cartOpen, setCartOpen] = useState(false);
  const [filter, setFilter] = useState<'all' | 'Filet' | 'Maple'>('all');
  
  const { addItem, itemCount } = useCart();

  useEffect(() => {
    loadProductos();
  }, []);

  const loadProductos = async () => {
    setLoading(true);
    const data = await getProductos();
    setProductos(data);
    setLoading(false);
  };

  const handleAddToCart = (producto: Producto) => {
    addItem(producto, 1);
  };

  const filteredProductos = filter === 'all' 
    ? productos 
    : productos.filter(p => p.categoria === filter);

  return (
    <div className="min-h-screen bg-background">
      {/* Header PRO with Glassmorphism */}
      <header className="sticky top-0 z-30 glass shadow-sm py-4">
        <div className="container">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🍗</span>
              <div>
                <h1 className="text-xl md:text-2xl font-display font-extrabold text-foreground leading-tight">
                  Pollos El Brujo
                </h1>
                <p className="text-[11px] md:text-xs font-semibold uppercase tracking-wider text-primary opacity-80">
                  Calidad de Granja a tu Hogar
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2 md:gap-4">
              <ThemeToggle />
              
              <button
                onClick={() => setCartOpen(true)}
                className="relative p-2.5 rounded-xl bg-surface border border-border hover:border-primary-light transition-all shadow-sm group"
              >
                <svg className="w-5 h-5 text-foreground-secondary group-hover:text-primary transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {itemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                    {itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero / Banner Section */}
      <section className="bg-gradient-to-b from-primary/5 to-transparent py-12">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center animate-slide-up">
             <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold mb-4">
               🔥 DESCUENTOS DEL MES
             </span>
             <h2 className="text-4xl md:text-5xl font-display font-extrabold text-foreground mb-4">
               El mejor pollo al mejor precio
             </h2>
             <p className="text-foreground-secondary text-lg mb-8 max-w-lg mx-auto">
               Productos frescos, seleccionados con cuidado para tu familia o negocio.
             </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="container pb-20 -mt-8">
        {/* Modern Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            className={`category-pill ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            Todos
          </button>
          <button
            className={`category-pill ${filter === 'Filet' ? 'active' : ''}`}
            onClick={() => setFilter('Filet')}
          >
            🍗 Filet de Pollo
          </button>
          <button
            className={`category-pill ${filter === 'Maple' ? 'active' : ''}`}
            onClick={() => setFilter('Maple')}
          >
            🥚 Maples de Huevos
          </button>
        </div>

        {/* Products Grid with staggered animation */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-20 h-1 bg-border rounded-full overflow-hidden mb-4">
              <div className="w-full h-full bg-primary animate-[slideIn_1.5s_infinite]" />
            </div>
            <p className="text-foreground-secondary font-medium font-display uppercase tracking-widest text-xs">Cargando Catálogo</p>
          </div>
        ) : filteredProductos.length === 0 ? (
          <div className="text-center py-20 bg-surface rounded-3xl border border-dashed border-border">
            <p className="text-foreground-secondary">No hay productos disponibles actualmente.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProductos.map((producto, index) => (
              <div key={producto.id} className="animate-slide-up" style={{ animationDelay: `${index * 50}ms` }}>
                <ProductCard
                  producto={producto}
                  onAddToCart={handleAddToCart}
                />
              </div>
            ))}
          </div>
        )}

        {/* Special Combo Banner PRO */}
        <div className="mt-20 relative overflow-hidden rounded-[2rem] p-8 md:p-12 text-center bg-surface-elevated border border-primary/20 shadow-lg">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <span className="text-9xl">🍗</span>
          </div>
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-display font-extrabold text-foreground mb-4">
              🎁 Combo <span className="text-primary italic">Ahorro Extremo</span>
            </h3>
            <p className="text-foreground-secondary text-lg mb-8 max-w-xl mx-auto">
              Llevando <strong className="text-foreground">5kg de Filet + 1 Maple</strong> obtenés automáticamente un <span className="bg-primary/10 px-2 py-0.5 rounded text-primary font-bold">10% OFF</span> en toda tu compra.
            </p>
            <Button 
                variant="primary" 
                size="lg"
                onClick={() => setFilter('all')}
            >
              Comenzar Pedido
            </Button>
          </div>
        </div>
      </main>

      {/* Cart Sidebar */}
      <CartSidebar isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}

