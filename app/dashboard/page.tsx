'use client';

import React, { useEffect, useState } from 'react';
import { MetricsHeader } from '@/components/crm/MetricsHeader';
import { KanbanBoard } from '@/components/crm/KanbanBoard';
import { Lead } from '@/lib/types/database.types';
import {
  fetchLeads,
  resetDemoData,
  LEAD_CREATED_EVENT,
  LEAD_UPDATED_EVENT,
  INITIAL_DEMO_LEADS,
} from '@/lib/leads-store';
import {
  Bot,
  Sparkles,
  ShieldCheck,
  RotateCcw,
  Bell,
  X,
  CheckCircle2,
  Flame,
  ArrowRight,
} from 'lucide-react';

const DEMO_TENANT_ID =
  process.env.NEXT_PUBLIC_DEFAULT_TENANT_ID || 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11';

export default function DashboardPage() {
  const [leads, setLeads] = useState<Lead[]>(INITIAL_DEMO_LEADS);
  const [loading, setLoading] = useState(true);
  const [liveToast, setLiveToast] = useState<Lead | null>(null);

  useEffect(() => {
    async function init() {
      const loaded = await fetchLeads(DEMO_TENANT_ID);
      setLeads(loaded);
      setLoading(false);
    }
    init();

    // Escucha de eventos en tiempo real (Captura desde el ChatWidget o pestañas abiertas)
    const handleNewLead = (e: any) => {
      const newLead = e.detail as Lead;
      if (newLead) {
        setLeads((prev) => [newLead, ...prev.filter((l) => l.id !== newLead.id)]);
        setLiveToast(newLead);
        setTimeout(() => setLiveToast(null), 7000);
      } else {
        setLeads(INITIAL_DEMO_LEADS);
      }
    };

    const handleUpdateLead = (e: any) => {
      const { leadId, status } = e.detail || {};
      if (leadId && status) {
        setLeads((prev) =>
          prev.map((l) => (l.id === leadId ? { ...l, status } : l))
        );
      }
    };

    window.addEventListener(LEAD_CREATED_EVENT, handleNewLead);
    window.addEventListener(LEAD_UPDATED_EVENT, handleUpdateLead);

    return () => {
      window.removeEventListener(LEAD_CREATED_EVENT, handleNewLead);
      window.removeEventListener(LEAD_UPDATED_EVENT, handleUpdateLead);
    };
  }, []);

  const handleReset = () => {
    if (confirm('¿Restablecer el pipeline a los datos iniciales de demostración?')) {
      const reset = resetDemoData();
      setLeads(reset);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in-up relative">
      {/* Toast Flotante de Lead en Tiempo Real */}
      {liveToast && (
        <div className="fixed top-20 right-6 z-50 flex items-start gap-3 rounded-2xl border border-emerald-500/30 bg-card p-4 shadow-2xl backdrop-blur-lg animate-fade-in dark:bg-zinc-950/90 max-w-sm">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
            <Flame className="h-5 w-5 animate-pulse" />
          </div>
          <div className="flex-1 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-foreground flex items-center gap-1">
                <Sparkles className="h-3 w-3 text-primary" /> ¡Nuevo Lead Capturado!
              </span>
              <button
                onClick={() => setLiveToast(null)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="mt-1 font-semibold text-foreground">{liveToast.name}</p>
            <p className="text-muted-foreground">{liveToast.phone} • {liveToast.budget}</p>
            <p className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
              Añadido a la columna &ldquo;Nuevo Lead&rdquo;
            </p>
          </div>
        </div>
      )}

      {/* Header del Dashboard */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2.5">
            Tablero de Pipeline Comercial
            <span className="rounded-full bg-primary/10 border border-primary/20 px-2.5 py-0.5 text-xs font-bold text-primary">
              B2B SDR Live
            </span>
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground mt-1">
            Supervisa los prospectos calificados por la IA y gestiona el flujo del pipeline en tiempo real.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 rounded-xl border border-border/80 bg-card px-3 py-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-accent transition-colors dark:bg-zinc-900"
            title="Restablecer prospectos de prueba"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reiniciar Demo</span>
          </button>

          <div className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Sincronización Activa</span>
          </div>
        </div>
      </div>

      {/* 4 Métricas Clave del Dashboard */}
      <MetricsHeader leads={leads} />

      {/* Tablero Kanban y Vista Tabular */}
      <div className="space-y-3">
        <KanbanBoard initialLeads={leads} tenantId={DEMO_TENANT_ID} />
      </div>
    </div>
  );
}
