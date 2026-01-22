'use client';

import { useState } from 'react';
import { updateOrderStatus } from '@/actions/admin';
import { formatPrice } from '@/lib/utils';

export default function OrderRow({ order }: { order: any }) {
  const [loading, setLoading] = useState(false);
  const [showItems, setShowItems] = useState(false);

  const handleStatusChange = async (newStatus: string) => {
    setLoading(true);
    try {
      await updateOrderStatus(order.id, newStatus);
    } catch (error) {
      alert('Error updating order status');
    } finally {
      setLoading(false);
    }
  };

  const statusColors: Record<string, string> = {
    pendiente: 'bg-warning/10 text-warning',
    pagado: 'bg-success/10 text-success',
    cancelado: 'bg-error/10 text-error',
    completado: 'bg-primary/10 text-primary',
  };

  return (
    <>
      <tr className="hover:bg-surface-elevated/80 transition-all group">
        <td className="p-6">
          <div className="font-mono text-xs font-bold text-primary">#{order.id.slice(0, 8)}</div>
          <div className="text-[10px] text-foreground-tertiary font-bold mt-1 uppercase tracking-widest">
            {new Date(order.created_at).toLocaleDateString('es-AR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
          </div>
        </td>
        <td className="p-6">
          <div className="font-bold text-foreground group-hover:text-primary transition-colors">{order.cliente_nombre}</div>
          <div className="text-xs text-foreground-secondary font-medium mt-0.5">{order.cliente_telefono}</div>
        </td>
        <td className="p-6">
           <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-surface-elevated border border-border rounded-xl shadow-sm">
             <span className="text-xs">{order.metodo_pago === 'mercado_pago' ? '💳' : '📱'}</span>
             <span className="text-[10px] font-bold uppercase tracking-widest text-foreground-secondary">{order.metodo_pago === 'mercado_pago' ? 'MP' : 'WhatsApp'}</span>
           </div>
        </td>
        <td className="p-6">
          <div className="font-display font-black text-foreground text-lg tracking-tight">
            {formatPrice(order.total)}
          </div>
        </td>
        <td className="p-6">
          <div className="relative inline-block w-full max-w-[140px]">
            <select
              value={order.estado}
              onChange={(e) => handleStatusChange(e.target.value)}
              disabled={loading}
              className={`w-full text-[10px] font-black uppercase tracking-[0.15em] px-4 py-2.5 rounded-2xl border-none focus:ring-2 focus:ring-primary/20 appearance-none cursor-pointer transition-all shadow-sm ${statusColors[order.estado] || ''}`}
            >
              <option value="pendiente">Pendiente</option>
              <option value="pagado">Pagado</option>
              <option value="cancelado">Cancelado</option>
              <option value="completado">Completado</option>
            </select>
            {loading && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <div className="w-3 h-3 border-2 border-current/30 border-t-current rounded-full animate-spin" />
              </div>
            )}
          </div>
        </td>
        <td className="p-6 text-right">
          <button
            onClick={() => setShowItems(!showItems)}
            className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${showItems ? 'bg-primary text-white shadow-lg' : 'bg-surface-elevated border border-border text-foreground-secondary hover:border-primary-light hover:text-primary shadow-sm'}`}
          >
            {showItems ? 'Ocultar' : 'Detalle'}
          </button>
        </td>
      </tr>
      
      {showItems && (
        <tr className="bg-surface-elevated/50 animate-slide-up">
          <td colSpan={6} className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm">📦</div>
                   <h4 className="font-display font-black text-lg text-foreground tracking-tight">Artículos del Pedido</h4>
                </div>
                
                <div className="space-y-3">
                  {order.items?.map((item: any) => (
                    <div key={item.id} className="flex justify-between items-center bg-surface p-4 rounded-2xl border border-border border-dashed">
                      <div className="min-w-0">
                        <span className="font-bold text-sm block truncate">{item.producto_nombre}</span>
                        <div className="text-[10px] font-black text-foreground-tertiary uppercase tracking-widest mt-1">
                          {item.cantidad} unidades
                        </div>
                      </div>
                      <span className="font-display font-black text-sm text-foreground">{formatPrice(item.subtotal)}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-surface-elevated rounded-[2rem] p-6 space-y-3 border border-border shadow-inner">
                  <div className="flex justify-between text-xs font-bold text-foreground-tertiary uppercase tracking-[0.2em]">
                    <span>Subtotal</span>
                    <span className="text-foreground">{formatPrice(order.subtotal)}</span>
                  </div>
                  {order.descuento > 0 && (
                    <div className="flex justify-between text-xs font-bold text-primary uppercase tracking-[0.2em]">
                      <span>Descuento Aplicado</span>
                      <span>-{formatPrice(order.descuento)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-xs font-bold text-foreground-tertiary uppercase tracking-[0.2em]">
                    <span>Costos de Envío</span>
                    <span className="text-foreground">{formatPrice(order.costo_envio)}</span>
                  </div>
                  <div className="pt-4 mt-2 border-t border-border flex justify-between items-end">
                    <span className="text-xs font-black text-foreground uppercase tracking-[0.3em]">Total Recaudado</span>
                    <span className="text-2xl font-display font-black text-primary tracking-tighter">{formatPrice(order.total)}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                 <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-warning/10 text-warning flex items-center justify-center text-sm">📍</div>
                   <h4 className="font-display font-black text-lg text-foreground tracking-tight">Logística y Entrega</h4>
                </div>
                
                <div className="card-pro bg-surface border-border-strong p-6 space-y-6">
                   <div className="space-y-1">
                      <p className="text-[10px] font-black text-foreground-tertiary uppercase tracking-widest">Dirección de Destino</p>
                      <p className="text-sm font-bold text-foreground leading-relaxed">{order.cliente_direccion}</p>
                   </div>
                   
                   <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <p className="text-[10px] font-black text-foreground-tertiary uppercase tracking-widest">Contacto Directo</p>
                        <a href={`https://wa.me/${order.cliente_telefono.replace(/\D/g,'')}`} target="_blank" className="text-sm font-bold text-primary hover:underline flex items-center gap-1.5">
                           WhatsApp 🔗
                        </a>
                      </div>
                      {order.cliente_email && (
                        <div className="space-y-1">
                          <p className="text-[10px] font-black text-foreground-tertiary uppercase tracking-widest">Correo Electrónico</p>
                          <p className="text-sm font-bold text-foreground truncate">{order.cliente_email}</p>
                        </div>
                      )}
                   </div>

                   {order.mp_payment_id && (
                     <div className="pt-4 border-t border-border space-y-1">
                        <p className="text-[10px] font-black text-foreground-tertiary uppercase tracking-widest">Mercado Pago Ticket ID</p>
                        <p className="text-xs font-mono font-bold text-foreground-secondary">{order.mp_payment_id}</p>
                     </div>
                   )}
                </div>
              </div>
            </div>
          </td>
        </tr>
      )}
    </>

  );
}
