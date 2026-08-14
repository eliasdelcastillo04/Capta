'use client';

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import {
  Bot,
  Lock,
  Mail,
  Building2,
  User,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';

export function AuthForm() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [orgName, setOrgName] = useState('Acme B2B Corp');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get('redirect') || '/dashboard';

  const supabase = createClient();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
              org_name: orgName,
            },
          },
        });

        if (error) throw error;

        if (data.session) {
          router.push(redirectUrl);
          router.refresh();
        } else {
          setSuccessMsg('¡Cuenta creada! Puedes ingresar a tu espacio de trabajo.');
          setTimeout(() => router.push(redirectUrl), 1000);
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        router.push(redirectUrl);
        router.refresh();
      }
    } catch (err: any) {
      console.error('Error de autenticación:', err);
      setErrorMsg(err.message || 'Error al procesar el acceso.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoAccess = (role: 'director' | 'agent') => {
    router.push('/dashboard');
  };

  return (
    <div className="w-full max-w-md rounded-2xl border border-border/80 bg-card/90 p-8 shadow-2xl backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/90">
      {/* Brand Header */}
      <div className="text-center mb-6">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/25">
          <Bot className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-2xl font-bold tracking-tight text-foreground">
          {isSignUp ? 'Crear Espacio B2B' : 'Iniciar Sesión'}
        </h2>
        <p className="mt-1 text-xs text-muted-foreground">
          {isSignUp
            ? 'Configura tu organización multitenant con aislamiento RLS'
            : 'Accede a la gestión comercial y prospectos calificados por IA'}
        </p>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-2 gap-1 rounded-xl bg-muted/60 p-1 mb-6 border border-border/50">
        <button
          type="button"
          onClick={() => {
            setIsSignUp(false);
            setErrorMsg(null);
          }}
          className={`rounded-lg py-2 text-xs font-bold transition-all ${
            !isSignUp
              ? 'bg-card text-foreground shadow-sm dark:bg-zinc-800'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          Acceder
        </button>
        <button
          type="button"
          onClick={() => {
            setIsSignUp(true);
            setErrorMsg(null);
          }}
          className={`rounded-lg py-2 text-xs font-bold transition-all ${
            isSignUp
              ? 'bg-card text-foreground shadow-sm dark:bg-zinc-800'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          Registrar Empresa
        </button>
      </div>

      {errorMsg && (
        <div className="mb-4 rounded-xl bg-destructive/10 border border-destructive/20 p-3 text-xs text-destructive">
          {errorMsg}
        </div>
      )}

      {successMsg && (
        <div className="mb-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-3 text-xs text-emerald-600 dark:text-emerald-400">
          {successMsg}
        </div>
      )}

      <form onSubmit={handleAuth} className="space-y-3.5">
        {isSignUp && (
          <>
            <div>
              <label className="text-xs font-semibold text-muted-foreground">Nombre Completo</label>
              <div className="relative mt-1">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Carlos Mendoza"
                  className="w-full rounded-xl border border-input bg-background py-2.5 pl-10 pr-3 text-sm text-foreground focus:ring-2 focus:ring-primary/40"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-muted-foreground">Nombre de Empresa / Tenant</label>
              <div className="relative mt-1">
                <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  required
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  placeholder="Acme B2B Corp"
                  className="w-full rounded-xl border border-input bg-background py-2.5 pl-10 pr-3 text-sm text-foreground focus:ring-2 focus:ring-primary/40"
                />
              </div>
            </div>
          </>
        )}

        <div>
          <label className="text-xs font-semibold text-muted-foreground">Correo Electrónico</label>
          <div className="relative mt-1">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ventas@tuempresa.com"
              className="w-full rounded-xl border border-input bg-background py-2.5 pl-10 pr-3 text-sm text-foreground focus:ring-2 focus:ring-primary/40"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-muted-foreground">Contraseña</label>
          <div className="relative mt-1">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-input bg-background py-2.5 pl-10 pr-3 text-sm text-foreground focus:ring-2 focus:ring-primary/40"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-3 w-full flex items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground shadow-lg hover:bg-primary/90 transition-all hover:scale-[1.01] active:scale-[0.98] disabled:opacity-50"
        >
          {loading ? (
            <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
          ) : (
            <>
              <span>{isSignUp ? 'Crear Organización y Espacio' : 'Ingresar al Dashboard'}</span>
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      {/* 1-Click Fast Demo Exploration */}
      <div className="mt-6 border-t border-border/70 pt-5 text-center">
        <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-2.5">
          O prueba directamente con un rol demo:
        </p>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => handleDemoAccess('director')}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-border/80 bg-muted/40 py-2 px-2 text-xs font-semibold text-foreground hover:bg-accent transition-colors"
          >
            <Sparkles className="h-3.5 w-3.5 text-blue-500" />
            <span>Director de Ventas</span>
          </button>
          <button
            type="button"
            onClick={() => handleDemoAccess('agent')}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-border/80 bg-muted/40 py-2 px-2 text-xs font-semibold text-foreground hover:bg-accent transition-colors"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
            <span>Ejecutivo SDR</span>
          </button>
        </div>
      </div>
    </div>
  );
}
