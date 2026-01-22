import { getProductos } from '@/actions/products';
import { updateProduct } from '@/actions/admin';
import Button from '@/components/common/Button';
import { formatPrice } from '@/lib/utils';
import Image from 'next/image';

// Client component for the table rows to handle interaction
import ProductRow from './ProductRow';

export default async function AdminProductsPage() {
  const productos = await getProductos();

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-display font-black text-foreground tracking-tight">
            Gestión de <span className="text-primary italic">Productos</span>
          </h1>
          <p className="text-foreground-secondary text-sm font-medium mt-1">
            Actualizá precios y stock de forma inmediata.
          </p>
        </div>
        <Button variant="primary" className="rounded-2xl shadow-lg">
          <span className="text-lg mr-2">+</span> Nuevo Producto
        </Button>
      </div>

      <div className="card-pro p-0 overflow-hidden shadow-xl border-border-strong">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-elevated border-b border-border">
                <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-foreground-tertiary">Producto</th>
                <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-foreground-tertiary">Categoría</th>
                <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-foreground-tertiary">Precio Venta</th>
                <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-foreground-tertiary">Stock Disp.</th>
                <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-foreground-tertiary text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-surface">
              {productos.map((producto) => (
                <ProductRow key={producto.id} producto={producto} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>

  );
}
