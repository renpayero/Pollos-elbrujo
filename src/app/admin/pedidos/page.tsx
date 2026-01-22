import { getOrders } from '@/actions/admin';
import { formatPrice } from '@/lib/utils';
import OrderRow from './OrderRow';

export default async function AdminOrdersPage() {
  const orders = await getOrders();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-display font-black text-foreground tracking-tight">
          Gestión de <span className="text-primary italic">Pedidos</span>
        </h1>
        <p className="text-foreground-secondary text-sm font-medium mt-1">
          Monitorizá y gestioná las ventas recibidas por WhatsApp.
        </p>
      </div>

      <div className="card-pro p-0 overflow-hidden shadow-xl border-border-strong">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-elevated border-b border-border">
                <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-foreground-tertiary">ID Pedido</th>
                <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-foreground-tertiary">Datos Cliente</th>
                <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-foreground-tertiary">Canal</th>
                <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-foreground-tertiary">Monto Total</th>
                <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-foreground-tertiary">Estado Operativo</th>
                <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-foreground-tertiary text-right">Detalle</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-surface">
              {orders.map((order) => (
                <OrderRow key={order.id} order={order} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>

  );
}
