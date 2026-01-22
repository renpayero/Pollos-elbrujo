import Link from 'next/link';
import { createClient } from '@/lib/supabase-server';
import { redirect } from 'next/navigation';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/auth/login');
  }
  
  // Verify admin role
  const { data: profile } = await supabase
    .from('profiles')
    .select('is_admin')
    .eq('id', user.id)
    .single();

  if (!profile?.is_admin) {
    redirect('/');
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* PRO Sidebar */}
      <aside className="w-72 glass border-r border-border hidden md:flex flex-col z-20">
        <div className="p-8 border-b border-border">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl">🍗</span>
            <h2 className="text-xl font-display font-black text-foreground tracking-tight">Admin PRO</h2>
          </div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/10 px-2 py-0.5 rounded inline-block">
            Pollos El Brujo
          </p>
        </div>
        
        <nav className="flex-1 p-6 space-y-2">
          <Link href="/admin" className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-surface text-foreground-secondary hover:text-primary transition-all font-semibold text-sm group">
            <span className="group-hover:scale-110 transition-transform">📊</span> Dashboard
          </Link>
          <Link href="/admin/productos" className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-surface text-foreground-secondary hover:text-primary transition-all font-semibold text-sm group">
            <span className="group-hover:scale-110 transition-transform">🍗</span> Productos
          </Link>
          <Link href="/admin/pedidos" className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-surface text-foreground-secondary hover:text-primary transition-all font-semibold text-sm group">
            <span className="group-hover:scale-110 transition-transform">📦</span> Pedidos
          </Link>
        </nav>

        <div className="p-6 border-t border-border mt-auto">
          <div className="bg-surface rounded-2xl p-4 mb-4 border border-border">
             <p className="text-[10px] font-bold text-foreground-tertiary uppercase mb-2 tracking-widest">Sesión activa</p>
             <p className="text-xs font-semibold text-foreground truncate">{user.email}</p>
          </div>
          <Link href="/" target="_blank" className="flex items-center justify-center gap-2 text-xs font-bold text-foreground-secondary hover:text-primary transition-colors py-2 bg-background border border-border rounded-xl">
             Ir a la Tienda 
             <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-h-screen bg-background p-6 md:p-12 overflow-y-auto">
        <div className="max-w-6xl mx-auto animate-fade-in">
          {children}
        </div>
      </main>
    </div>
  );
}

