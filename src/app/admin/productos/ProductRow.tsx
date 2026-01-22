'use client';

import { useState } from 'react';
import { updateProduct } from '@/actions/admin';
import { formatPrice } from '@/lib/utils';

export default function ProductRow({ producto }: { producto: any }) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    precio: producto.precio,
    stock: producto.stock_quantity
  });
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    try {
      await updateProduct(producto.id, {
        precio: Number(formData.precio),
        stock_quantity: Number(formData.stock)
      });
      setIsEditing(false);
    } catch (error) {
      alert('Error updating product');
    } finally {
      setLoading(false);
    }
  };

  if (isEditing) {
    return (
      <tr className="bg-primary/5 animate-fade-in">
        <td className="p-6">
          <div className="font-bold text-foreground">{producto.nombre}</div>
          <div className="text-[10px] text-foreground-tertiary uppercase tracking-widest">{producto.categoria}</div>
        </td>
        <td className="p-6 text-foreground-secondary font-medium">--</td>
        <td className="p-6">
          <div className="flex items-center gap-2">
            <span className="text-foreground-secondary font-bold">$</span>
            <input
              type="number"
              value={formData.precio}
              onChange={e => setFormData({...formData, precio: e.target.value})}
              className="w-28 px-3 py-2 rounded-xl border border-primary/30 bg-surface focus:ring-2 focus:ring-primary/20 focus:outline-none font-bold text-foreground"
            />
          </div>
        </td>
        <td className="p-6">
          <input
            type="number"
            value={formData.stock}
            onChange={e => setFormData({...formData, stock: e.target.value})}
            className="w-20 px-3 py-2 rounded-xl border border-primary/30 bg-surface focus:ring-2 focus:ring-primary/20 focus:outline-none font-bold text-foreground"
          />
        </td>
        <td className="p-6 text-right">
          <div className="flex justify-end gap-2">
            <button
              onClick={handleSave}
              disabled={loading}
              className="px-4 py-2 bg-primary text-white rounded-xl text-xs font-bold hover:bg-primary-dark transition-colors shadow-lg"
            >
              Confirmar
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 bg-surface-elevated border border-border rounded-xl text-xs font-bold hover:bg-border transition-colors text-foreground-secondary"
            >
              Salir
            </button>
          </div>
        </td>
      </tr>
    );
  }

  return (
    <tr className="hover:bg-surface-elevated/80 transition-all group">
      <td className="p-6">
        <div className="font-bold text-foreground group-hover:text-primary transition-colors">{producto.nombre}</div>
        <div className="text-[10px] text-foreground-tertiary font-bold uppercase tracking-widest mt-1">{producto.categoria}</div>
      </td>
      <td className="p-6">
        <span className="px-3 py-1 bg-surface-elevated border border-border rounded-full text-[10px] font-bold text-foreground-secondary uppercase tracking-widest">
          {producto.categoria}
        </span>
      </td>
      <td className="p-6">
        <div className="font-display font-black text-foreground text-lg tracking-tight">
          {formatPrice(producto.precio)}
        </div>
      </td>
      <td className="p-6">
        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-2xl text-xs font-bold ${
          producto.stock_quantity > 10 ? 'bg-primary/10 text-primary' : 'bg-warning/10 text-warning'
        }`}>
          <span className={`w-2 h-2 rounded-full ${producto.stock_quantity > 10 ? 'bg-primary animate-pulse' : 'bg-warning'}`} />
          {producto.stock_quantity} un.
        </div>
      </td>
      <td className="p-6 text-right">
        <button
          onClick={() => setIsEditing(true)}
          className="px-5 py-2 rounded-xl bg-surface-elevated border border-border text-[10px] font-bold uppercase tracking-widest text-foreground-secondary hover:text-primary hover:border-primary-light transition-all shadow-sm"
        >
          Gestionar
        </button>
      </td>
    </tr>
  );
}

