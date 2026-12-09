'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { DaptaNavbar } from '@/components/dapta/DaptaNavbar';
import { DaptaFooter } from '@/components/dapta/DaptaFooter';
import { Card3DTilt } from '@/components/ui/Card3DTilt';
import {
  Workflow,
  Search,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Layers,
  Database,
  Calendar,
  MessageSquare,
  CreditCard,
  Code2,
} from 'lucide-react';

interface Integration {
  id: string;
  name: string;
  category: 'crm' | 'calendar' | 'messaging' | 'payment' | 'automation' | 'database';
  categoryLabel: string;
  description: string;
  badge?: string;
}

const INTEGRATIONS: Integration[] = [
  { id: 'hubspot', name: 'HubSpot CRM', category: 'crm', categoryLabel: 'CRM', description: 'Sincronización bi-direccional de contactos, llamadas y etapas de deals.', badge: 'POPULAR' },
  { id: 'salesforce', name: 'Salesforce', category: 'crm', categoryLabel: 'CRM', description: 'Actualización automática de leads enterprise, cuentas y oportunidades.', badge: 'ENTERPRISE' },
  { id: 'gohighlevel', name: 'GoHighLevel', category: 'crm', categoryLabel: 'CRM', description: 'Disparo de pipelines, snapshots y mensajería en un solo flujo.', badge: 'POPULAR' },
  { id: 'pipedrive', name: 'Pipedrive', category: 'crm', categoryLabel: 'CRM', description: 'Creación instantánea de tratos y registro de transcripción de voz.' },
  { id: 'whatsapp', name: 'WhatsApp Business API', category: 'messaging', categoryLabel: 'Mensajería', description: 'Envío de mensajes oficiales, plantillas y llamadas por WhatsApp.', badge: 'OFICIAL' },
  { id: 'google-cal', name: 'Google Calendar', category: 'calendar', categoryLabel: 'Calendario', description: 'Consulta de disponibilidad en tiempo real y agendamiento sin choques.' },
  { id: 'calcom', name: 'Cal.com', category: 'calendar', categoryLabel: 'Calendario', description: 'Agendamiento open-source con enlaces personalizados para el agente.' },
  { id: 'calendly', name: 'Calendly', category: 'calendar', categoryLabel: 'Calendario', description: 'Reserva automática de slots y confirmación por SMS.' },
  { id: 'stripe', name: 'Stripe', category: 'payment', categoryLabel: 'Pagos', description: 'Generación de links de pago y cobro seguro por tarjeta o transferencia.' },
  { id: 'supabase', name: 'Supabase PostgreSQL', category: 'database', categoryLabel: 'Base de Datos', description: 'Almacenamiento multi-tenant seguro con Row-Level Security (RLS).' },
  { id: 'airtable', name: 'Airtable', category: 'database', categoryLabel: 'Base de Datos', description: 'Registro de datos estructurados extraídos por el agente en tablas.' },
  { id: 'notion', name: 'Notion', category: 'database', categoryLabel: 'Base de Datos', description: 'Exportación de notas y minutas de llamadas a tu workspace de Notion.' },
  { id: 'zapier', name: 'Zapier', category: 'automation', categoryLabel: 'Automatización', description: 'Conecta con más de 5,000 aplicaciones web a través de Zaps.' },
  { id: 'make', name: 'Make (Integromat)', category: 'automation', categoryLabel: 'Automatización', description: 'Orquestación de escenarios complejos con lógica condicional.' },
  { id: 'mcp-protocol', name: 'Dapta MCP Protocol', category: 'automation', categoryLabel: 'Protocolo IA', description: 'Conecta modelos de lenguaje directamente con herramientas mediante Model Context Protocol.', badge: 'NUEVO' },
  { id: 'slack', name: 'Slack', category: 'messaging', categoryLabel: 'Mensajería', description: 'Notificaciones en tiempo real al canal de ventas cuando entra un lead caliente.' },
];

export default function IntegrationsPage() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filtered = INTEGRATIONS.filter((item) => {
    const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="relative min-h-screen bg-[#090a0f] text-slate-100 selection:bg-blue-500/30 selection:text-blue-200">
      <DaptaNavbar />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16 sm:pb-24">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-3.5 py-1.5 font-mono text-[11px] sm:text-xs text-blue-400 border border-blue-500/20">
            <Workflow className="h-3.5 w-3.5" />
            <span>Ecosistema Conectado (+300 Integraciones)</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Conecta Capta con tus{' '}
            <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">
              Herramientas Favoritas
            </span>
          </h1>

          <p className="text-xs sm:text-sm md:text-base text-slate-300">
            Sincroniza datos en tiempo real entre tus agentes de voz, WhatsApp y tus sistemas operativos.
          </p>

          {/* Search Bar */}
          <div className="pt-4 sm:pt-6 max-w-md mx-auto">
            <div className="relative flex items-center">
              <Search className="absolute left-4 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar integración (ej: HubSpot, WhatsApp, Stripe)..."
                className="w-full rounded-2xl border border-white/[0.1] bg-slate-900/90 py-3.5 pl-11 pr-4 text-xs text-white placeholder-slate-500 outline-none focus:border-blue-500 transition-colors backdrop-blur-md"
              />
            </div>
          </div>

          {/* Categories Filter */}
          <div className="pt-4 flex overflow-x-auto pb-2 sm:pb-0 sm:flex-wrap sm:justify-center gap-2 font-mono text-xs -mx-2 px-2 sm:mx-0 sm:px-0">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`shrink-0 rounded-xl px-3.5 py-1.5 transition-all ${
                selectedCategory === 'all'
                  ? 'bg-blue-600 text-white font-bold'
                  : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              Todas
            </button>
            <button
              onClick={() => setSelectedCategory('crm')}
              className={`shrink-0 rounded-xl px-3.5 py-1.5 transition-all ${
                selectedCategory === 'crm'
                  ? 'bg-blue-600 text-white font-bold'
                  : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              CRMs
            </button>
            <button
              onClick={() => setSelectedCategory('messaging')}
              className={`shrink-0 rounded-xl px-3.5 py-1.5 transition-all ${
                selectedCategory === 'messaging'
                  ? 'bg-blue-600 text-white font-bold'
                  : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              Mensajería & WhatsApp
            </button>
            <button
              onClick={() => setSelectedCategory('calendar')}
              className={`shrink-0 rounded-xl px-3.5 py-1.5 transition-all ${
                selectedCategory === 'calendar'
                  ? 'bg-blue-600 text-white font-bold'
                  : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              Calendarios
            </button>
            <button
              onClick={() => setSelectedCategory('payment')}
              className={`shrink-0 rounded-xl px-3.5 py-1.5 transition-all ${
                selectedCategory === 'payment'
                  ? 'bg-blue-600 text-white font-bold'
                  : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              Pagos
            </button>
            <button
              onClick={() => setSelectedCategory('database')}
              className={`shrink-0 rounded-xl px-3.5 py-1.5 transition-all ${
                selectedCategory === 'database'
                  ? 'bg-blue-600 text-white font-bold'
                  : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              Bases de Datos
            </button>
            <button
              onClick={() => setSelectedCategory('automation')}
              className={`shrink-0 rounded-xl px-3.5 py-1.5 transition-all ${
                selectedCategory === 'automation'
                  ? 'bg-blue-600 text-white font-bold'
                  : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              Protocolos IA & MCP
            </button>
          </div>
        </div>

        {/* Integration Grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {filtered.map((item) => (
            <Card3DTilt
              key={item.id}
              maxTilt={8}
              className="border-white/[0.08] bg-slate-950/60 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-blue-400 uppercase tracking-wider">
                    {item.categoryLabel}
                  </span>
                  {item.badge && (
                    <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 font-mono text-[10px] text-emerald-300 font-bold">
                      {item.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-base font-bold text-white">{item.name}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{item.description}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.08]">
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                >
                  <span>Conectar ahora</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Card3DTilt>
          ))}
        </div>
      </main>

      <DaptaFooter />
    </div>
  );
}
