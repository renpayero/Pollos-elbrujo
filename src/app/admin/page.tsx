import { getAdminStats } from '@/actions/admin';

export default async function AdminDashboard() {
  const stats = await getAdminStats();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-foreground">Resumen General</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6 border-l-4 border-primary">
          <h3 className="text-foreground-secondary font-medium mb-1">Pedidos Pendientes</h3>
          <p className="text-3xl font-bold text-foreground">{stats.pending}</p>
        </div>
        
        <div className="card p-6 border-l-4 border-success">
          <h3 className="text-foreground-secondary font-medium mb-1">Total Pedidos</h3>
          <p className="text-3xl font-bold text-foreground">{stats.orders}</p>
        </div>

        <div className="card p-6 border-l-4 border-secondary">
          <h3 className="text-foreground-secondary font-medium mb-1">Productos Activos</h3>
          <p className="text-3xl font-bold text-foreground">{stats.products}</p>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-xl font-bold mb-4">Acciones Rápidas</h2>
        <div className="bg-surface p-6 rounded-lg border border-border">
          <p className="text-foreground-secondary">Seleccioná una opción del menú lateral para comenzar a gestionar.</p>
        </div>
      </div>
    </div>
  );
}
