'use client';

import React from 'react';
import Link from 'next/link';
import { DaptaNavbar } from '@/components/dapta/DaptaNavbar';
import { DaptaFooter } from '@/components/dapta/DaptaFooter';
import { VoiceAgentPlayer } from '@/components/dapta/VoiceAgentPlayer';
import { Card3DTilt } from '@/components/ui/Card3DTilt';
import {
  PhoneCall,
  Sparkles,
  Zap,
  Radio,
  Clock,
  ShieldCheck,
  Check,
  ArrowRight,
  Headphones,
  Sliders,
  Globe,
} from 'lucide-react';

export default function VoiceAgentPage() {
  return (
    <div className="relative min-h-screen bg-[#090a0f] text-slate-100 selection:bg-blue-500/30 selection:text-blue-200">
      <DaptaNavbar />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16 sm:pb-24">
        {/* Header Hero */}
        <div className="text-center max-w-4xl mx-auto space-y-4 sm:space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-3.5 py-1.5 font-mono text-[11px] sm:text-xs text-blue-400 border border-blue-500/20">
            <Radio className="h-3.5 w-3.5 text-emerald-400 animate-pulse" />
            <span>Telefonía de Voz con IA Generativa en Tiempo Real</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-7xl">
            Llamadas Telefónicas con{' '}
            <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">
              Voz Ultra-Humana
            </span>{' '}
            y Cero Latencia.
          </h1>

          <p className="mx-auto max-w-2xl text-xs sm:text-sm md:text-base text-slate-300 leading-relaxed">
            Atiende cada llamada entrante al primer timbrazo, realiza llamadas de prospección salientes
            y agenda citas directamente en el calendario de tu equipo comercial.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2 sm:pt-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 sm:px-8 py-3.5 text-xs sm:text-sm font-bold text-white shadow-xl shadow-blue-600/30 hover:from-blue-500 hover:to-indigo-500 transition-all flex items-center justify-center gap-2"
            >
              <span>Probar Agente de Voz Gratis</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Live Audio Player */}
        <div className="mt-16">
          <VoiceAgentPlayer />
        </div>

        {/* Telephony Specs */}
        <div className="mt-24 grid gap-8 md:grid-cols-3">
          <Card3DTilt maxTilt={8} className="border-white/[0.08] bg-slate-950/70 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-white">Latencia &lt; 300ms</h3>
            <p className="mt-2 text-xs text-slate-400 leading-relaxed">
              Respuesta prácticamente instantánea. Conversaciones fluidas sin los molestos retrasos de los sistemas telefónicos tradicionales.
            </p>
          </Card3DTilt>

          <Card3DTilt maxTilt={8} className="border-white/[0.08] bg-slate-950/70 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
              <Sliders className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-white">Interrupción Full-Duplex</h3>
            <p className="mt-2 text-xs text-slate-400 leading-relaxed">
              El cliente puede interrumpir o cambiar de tema de manera orgánica. El agente escucha y se adapta en milisegundos.
            </p>
          </Card3DTilt>

          <Card3DTilt maxTilt={8} className="border-white/[0.08] bg-slate-950/70 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30">
              <Globe className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-white">+50 Acentos & Idiomas</h3>
            <p className="mt-2 text-xs text-slate-400 leading-relaxed">
              Voces naturales en español (México, Colombia, España, etc.), inglés y más de 30 idiomas con modulación emocional.
            </p>
          </Card3DTilt>
        </div>
      </main>

      <DaptaFooter />
    </div>
  );
}
