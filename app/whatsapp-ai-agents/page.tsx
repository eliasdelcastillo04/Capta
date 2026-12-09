'use client';

import React from 'react';
import Link from 'next/link';
import { DaptaNavbar } from '@/components/dapta/DaptaNavbar';
import { DaptaFooter } from '@/components/dapta/DaptaFooter';
import { WhatsAppSimulator } from '@/components/dapta/WhatsAppSimulator';
import { Card3DTilt } from '@/components/ui/Card3DTilt';
import {
  MessageSquare,
  Sparkles,
  Zap,
  CheckCircle2,
  Calendar,
  Layers,
  ArrowRight,
  Send,
} from 'lucide-react';

export default function WhatsAppAgentsPage() {
  return (
    <div className="relative min-h-screen bg-[#090a0f] text-slate-100 selection:bg-blue-500/30 selection:text-blue-200">
      <DaptaNavbar />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16 sm:pb-24">
        {/* Header Hero */}
        <div className="text-center max-w-4xl mx-auto space-y-4 sm:space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3.5 py-1.5 font-mono text-[11px] sm:text-xs text-emerald-400 border border-emerald-500/20">
            <MessageSquare className="h-3.5 w-3.5" />
            <span>Oficial WhatsApp Business Cloud API</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-7xl">
            Vende en Automático por{' '}
            <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">
              WhatsApp 24/7
            </span>{' '}
            con Agentes de IA.
          </h1>

          <p className="mx-auto max-w-2xl text-xs sm:text-sm md:text-base text-slate-300 leading-relaxed">
            Responde mensajes en segundos, envía catálogos, responde dudas técnicas y agenda reuniones
            directamente en la app de mensajería preferida de tus clientes.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2 sm:pt-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 sm:px-8 py-3.5 text-xs sm:text-sm font-bold text-white shadow-xl shadow-emerald-600/30 hover:from-emerald-500 hover:to-teal-500 transition-all flex items-center justify-center gap-2"
            >
              <span>Configurar mi Agente de WhatsApp</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Live Interactive Simulator */}
        <div className="mt-16">
          <WhatsAppSimulator />
        </div>

        {/* Capabilities Bento */}
        <div className="mt-24 grid gap-8 md:grid-cols-3">
          <Card3DTilt maxTilt={8} className="border-white/[0.08] bg-slate-950/70 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30">
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-white">Respuesta en &lt; 5 Segundos</h3>
            <p className="mt-2 text-xs text-slate-400 leading-relaxed">
              Atiende a cada lead antes de que busque a tu competencia. Aumenta la tasa de cierre exponencialmente.
            </p>
          </Card3DTilt>

          <Card3DTilt maxTilt={8} className="border-white/[0.08] bg-slate-950/70 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-600/20 text-teal-400 border border-teal-500/30">
              <Calendar className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-white">Agendamiento de Citas Integrado</h3>
            <p className="mt-2 text-xs text-slate-400 leading-relaxed">
              Permite a los usuarios elegir fecha y hora directamente en el chat, sincronizando con Google Calendar y tu CRM.
            </p>
          </Card3DTilt>

          <Card3DTilt maxTilt={8} className="border-white/[0.08] bg-slate-950/70 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
              <Layers className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-white">Sincronización Bi-Direccional</h3>
            <p className="mt-2 text-xs text-slate-400 leading-relaxed">
              Cada mensaje, dato de contacto y nota de la conversación se guarda automáticamente en HubSpot, Salesforce o GoHighLevel.
            </p>
          </Card3DTilt>
        </div>
      </main>

      <DaptaFooter />
    </div>
  );
}
