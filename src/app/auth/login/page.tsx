'use client';

import React, { useState } from 'react';
import { createClient } from '@/lib/supabase-client';
import Button from '@/components/common/Button';
import { useRouter, useSearchParams } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const supabase = createClient();

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    router.push('/admin');
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6 bg-gradient-to-br from-background via-surface to-primary/5">
      <div className="w-full max-w-md animate-fade-in">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-surface-elevated rounded-[2rem] shadow-xl border border-border mb-6 text-4xl">
            🍗
          </div>
          <h1 className="text-4xl font-display font-black text-foreground mb-2 mt-2 tracking-tight">
            Pollos El <span className="text-primary">Brujo</span>
          </h1>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-foreground-tertiary">Management Console</p>
        </div>

        <div className="card-pro p-10 shadow-2xl bg-surface-elevated/80 backdrop-blur-md border-border-strong">
          <form onSubmit={handleLogin} className="space-y-6">
            {error && (
              <div className="bg-error/10 text-error p-4 rounded-2xl text-xs font-bold border border-error/20 animate-shake">
                ⚠️ {error}
              </div>
            )}

            <div className="space-y-2">
              <label htmlFor="email" className="text-xs font-bold text-foreground-tertiary uppercase tracking-widest ml-1">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-5 py-4 bg-surface border border-border rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-foreground text-sm font-medium"
                placeholder="admin@elbrujo.com"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="text-xs font-bold text-foreground-tertiary uppercase tracking-widest ml-1">
                Contraseña
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-5 py-4 bg-surface border border-border rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-foreground text-sm font-medium"
                placeholder="••••••••"
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full h-14 rounded-2xl shadow-xl mt-4"
              loading={loading}
            >
              Ingresar al Panel
            </Button>
          </form>
          
          <div className="mt-8 text-center">
             <a href="/" className="text-xs font-bold text-foreground-tertiary hover:text-primary transition-colors uppercase tracking-widest">
               ← Volver al inicio
             </a>
          </div>
        </div>
      </div>
    </div>

  );
}
