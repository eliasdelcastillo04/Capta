'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import {
  LayoutDashboard,
  Bot,
  MessageSquare,
  BarChart3,
  Settings,
  ExternalLink,
  LogOut,
  Building2,
  Sparkles,
  ShieldCheck,
  Menu,
  X,
  ChevronRight,
  Zap,
  Radio,
} from 'lucide-react';

const NAV_ITEMS = [
  {
    label: 'Pipeline Comercial',
    href: '/dashboard',
    icon: LayoutDashboard,
    badge: 'Live',
    exact: true,
  },
  {
    label: 'Agents Studio',
    href: '/dashboard/agents',
    icon: Bot,
    badge: 'IA',
    exact: false,
  },
  {
    label: 'Inbox & Chats',
    href: '/dashboard/inbox',
    icon: MessageSquare,
    badge: '2 nuevos',
    exact: false,
  },
  {
    label: 'Analíticas & Reportes',
    href: '/dashboard/analytics',
    icon: BarChart3,
    badge: null,
    exact: false,
  },
  {
    label: 'Integraciones & Config',
    href: '/dashboard/settings',
    icon: Settings,
    badge: null,
    exact: false,
  },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut();
    } catch (e) {
      console.warn('Cierre de sesión local');
    }
    router.push('/login');
  };

  const isActive = (href: string, exact: boolean) => {
    if (exact) {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen flex bg-background text-foreground">
      {/* Mobile Backdrop */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-border/80 bg-card transition-transform duration-300 md:static md:translate-x-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        } dark:border-zinc-800 dark:bg-zinc-950`}
      >
        {/* Sidebar Header / Brand */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-border/70 px-5 dark:border-zinc-800">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-primary to-indigo-600 text-primary-foreground shadow-lg shadow-primary/20">
              <Bot className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-black tracking-tight text-foreground flex items-center gap-1.5">
                LeadAI CRM
                <span className="rounded-md bg-primary/10 px-1.5 py-0.2 text-[10px] font-bold text-primary">
                  v2.0
                </span>
              </span>
              <span className="text-[11px] font-medium text-muted-foreground flex items-center gap-1">
                <ShieldCheck className="h-3 w-3 text-emerald-500" /> Multitenant RLS
              </span>
            </div>
          </Link>

          <button
            onClick={() => setMobileMenuOpen(false)}
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted md:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tenant Switcher / Active Business Card */}
        <div className="p-4 border-b border-border/60 dark:border-zinc-800/60">
          <div className="rounded-xl border border-border/80 bg-muted/40 p-3 dark:bg-zinc-900/70">
            <div className="flex items-center justify-between text-xs text-muted-foreground mb-1.5">
              <span className="font-medium">Espacio de Trabajo</span>
              <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-500">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" /> Activo
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xs">
                AC
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-foreground truncate">Acme Corp B2B</p>
                <p className="text-[10px] text-muted-foreground font-mono truncate">ID: a0eebc99...80a11</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1.5 overflow-y-auto p-3">
          <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground/70">
            Módulos Principales
          </div>

          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href, item.exact);
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`group flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-all ${
                  active
                    ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20'
                    : 'text-muted-foreground hover:bg-muted/70 hover:text-foreground dark:hover:bg-zinc-900'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`h-4 w-4 transition-transform group-hover:scale-110 ${
                      active ? 'text-primary-foreground' : 'text-muted-foreground group-hover:text-foreground'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>

                {item.badge && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      active
                        ? 'bg-primary-foreground/20 text-primary-foreground'
                        : 'bg-primary/10 text-primary border border-primary/20'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Quick Tools */}
        <div className="p-3 border-t border-border/70 dark:border-zinc-800 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between rounded-xl border border-blue-500/20 bg-blue-500/5 px-3 py-2 text-xs font-medium text-blue-600 hover:bg-blue-500/10 transition-colors dark:text-blue-400"
          >
            <span className="flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-blue-500" />
              <span>Ver Widget Público</span>
            </span>
            <ExternalLink className="h-3.5 w-3.5 opacity-70" />
          </Link>

          <button
            onClick={handleSignOut}
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-destructive hover:bg-destructive/10 transition-colors"
          >
            <LogOut className="h-4 w-4" />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col min-w-0 overflow-hidden">
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border/80 bg-card/80 px-4 md:px-8 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/80">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-xl border border-border/80 p-2 text-muted-foreground hover:bg-muted md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="font-semibold text-foreground">LeadAI CRM</span>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="capitalize font-medium text-primary">
                {NAV_ITEMS.find((n) => isActive(n.href, n.exact))?.label || 'Dashboard'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <Radio className="h-3 w-3 animate-pulse text-emerald-500" />
              <span>Agente SDR Online</span>
            </div>

            <Link
              href="/dashboard/agents"
              className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-primary to-indigo-600 px-3.5 py-1.5 text-xs font-bold text-primary-foreground shadow-sm hover:opacity-90 transition-opacity"
            >
              <Zap className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Configurar IA</span>
            </Link>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

