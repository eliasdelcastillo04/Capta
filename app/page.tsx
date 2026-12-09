'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { DaptaNavbar } from '@/components/dapta/DaptaNavbar';
import { DaptaFooter } from '@/components/dapta/DaptaFooter';
import { VoiceAgentPlayer } from '@/components/dapta/VoiceAgentPlayer';
import { WhatsAppSimulator } from '@/components/dapta/WhatsAppSimulator';
import { Hero3DCanvas } from '@/components/3d/Hero3DCanvas';
import { ChatWidget } from '@/components/widget/ChatWidget';
import {
  Bot,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Zap,
  TrendingUp,
  Clock,
  ShieldCheck,
  Check,
  ChevronDown,
  PhoneCall,
  MessageCircle,
  Calendar,
  Flame,
  FileSpreadsheet,
  Layers,
  ArrowUpRight,
  Compass,
  Headphones,
  Sliders,
} from 'lucide-react';

const FADE_UP = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
};

const STAGGER_CONTAINER = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export default function HomePage() {
  const tenantId =
    process.env.NEXT_PUBLIC_DEFAULT_TENANT_ID || 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11';

  const [activeDemoTab, setActiveDemoTab] = useState<'whatsapp' | 'voice'>('whatsapp');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const capabilities = [
    {
      icon: Clock,
      title: 'Respuesta en < 1.2 Segundos',
      description: 'Atiende prospectos día y noche en WhatsApp, llamadas de voz y tu sitio web sin tiempos de espera.',
      tag: 'Latencia Cero',
      gradient: 'from-blue-500/20 via-indigo-500/5 to-transparent',
    },
    {
      icon: Flame,
      title: 'Cualificación de Presupuesto',
      description: 'El agente identifica la capacidad de inversión y la urgencia de compra antes de pasar el lead al vendedor.',
      tag: 'Filtro IA',
      gradient: 'from-amber-500/20 via-orange-500/5 to-transparent',
    },
    {
      icon: Calendar,
      title: 'Agendamiento Automatizado',
      description: 'Sincroniza directamente con Google Calendar para fijar reuniones con clientes calificados al instante.',
      tag: 'Google Sync',
      gradient: 'from-emerald-500/20 via-teal-500/5 to-transparent',
    },
    {
      icon: FileSpreadsheet,
      title: 'CRM Multitenant & Exportación CSV',
      description: 'Gestiona tu embudo en un tablero Kanban seguro con RLS y descarga toda tu base de leads en un clic.',
      tag: 'Data Control',
      gradient: 'from-purple-500/20 via-pink-500/5 to-transparent',
    },
  ];

  const faqs = [
    {
      q: '¿Cómo se conecta a mi WhatsApp y sitio web?',
      a: 'Para la web, solo insertas una línea de script. Para WhatsApp, nos conectamos de forma oficial mediante Meta WhatsApp Cloud API, garantizando operación 100% legal y sin riesgo de suspensiones.',
    },
    {
      q: '¿Se requiere experiencia técnica o código?',
      a: 'No. Todo se gestiona desde el panel visual de Agents Studio: defines el tono, las preguntas frecuentes y las reglas de cualificación con simples selectores.',
    },
    {
      q: '¿Qué ocurre si un prospecto hace una consulta muy compleja?',
      a: 'El sistema activa el modo "Human Handoff": la IA se pausa automáticamente y envía una alerta instantánea a tu equipo comercial para que un asesor tome el control del chat.',
    },
    {
      q: '¿Puedo exportar todas las conversaciones y prospectos?',
      a: 'Sí, absolutamente. Todo el tablero Kanban, las transcripciones de chat y las métricas de analíticas se descargan en formato CSV compatible con Excel y Google Sheets.',
    },
    {
      q: '¿Cómo se protegen los datos comerciales?',
      a: 'Implementamos Supabase PostgreSQL con Row Level Security (RLS), asegurando el aislamiento estricto y encriptación de datos de cada cliente.',
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#06070a] text-zinc-100 selection:bg-indigo-500/30 selection:text-indigo-200 overflow-x-hidden font-sans antialiased">
      {/* 3D WebGL Background Canvas */}
      <Hero3DCanvas />

      {/* Sutiles luces y texturas ambientales */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-pattern opacity-15" />
      <div className="pointer-events-none absolute top-[-10%] left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-gradient-to-b from-indigo-600/10 via-blue-600/5 to-transparent blur-[140px]" />
      <div className="pointer-events-none absolute top-[40%] right-[-10%] h-[400px] w-[500px] rounded-full bg-blue-600/10 blur-[130px]" />

      {/* Barra de Navegación Principal */}
      <DaptaNavbar />

      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-14 pb-24 sm:pb-36 space-y-28 sm:space-y-40">
        
        {/* ========================================================================= */}
        {/* 1. HERO SECTION: ULTRA-MINIMALISTA & FLUIDO                              */}
        {/* ========================================================================= */}
        <motion.section
          variants={STAGGER_CONTAINER}
          initial="initial"
          animate="animate"
          className="relative pt-6 sm:pt-12 text-center"
        >
          <div className="mx-auto max-w-3xl space-y-7">
            
            {/* Pill Minimalista */}
            <motion.div variants={FADE_UP} className="inline-flex items-center gap-2 rounded-full border border-zinc-800/80 bg-zinc-900/60 px-3.5 py-1.5 backdrop-blur-xl shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-medium text-zinc-300">
                Agentes Autónomos de IA para WhatsApp, Voz y Web
              </span>
            </motion.div>

            {/* Titular Principal Limpio */}
            <motion.h1
              variants={FADE_UP}
              className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl leading-[1.08]"
            >
              Ventas 24/7 con{' '}
              <span className="bg-gradient-to-r from-zinc-100 via-indigo-200 to-zinc-400 bg-clip-text text-transparent">
                Agentes Inteligentes
              </span>
            </motion.h1>

            {/* Subtítulo Breve y Claro */}
            <motion.p
              variants={FADE_UP}
              className="mx-auto max-w-xl text-base sm:text-lg text-zinc-400 leading-relaxed font-normal"
            >
              Atiende a cada prospecto en segundos, califica su presupuesto y agenda reuniones directamente en tu CRM sin intervención manual.
            </motion.p>

            {/* Botones de Acción */}
            <motion.div
              variants={FADE_UP}
              className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2"
            >
              <Link
                href="/dashboard"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-zinc-950 shadow-lg shadow-white/10 hover:bg-zinc-200 transition-all"
              >
                <span>Ver Tablero en Vivo</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/70 px-7 py-3.5 text-sm font-semibold text-zinc-300 hover:bg-zinc-800 hover:text-white transition-all backdrop-blur-md"
              >
                <span>Agendar Demostración</span>
              </Link>
            </motion.div>

            {/* Indicadores de Confianza Minimalistas */}
            <motion.div
              variants={FADE_UP}
              className="pt-10 flex flex-wrap items-center justify-center gap-8 text-xs font-mono text-zinc-500"
            >
              <div className="flex items-center gap-2">
                <span className="text-zinc-300 font-bold">&lt; 1.2s</span>
                <span>Latencia</span>
              </div>
              <span className="text-zinc-800">•</span>
              <div className="flex items-center gap-2">
                <span className="text-emerald-400 font-bold">+340%</span>
                <span>Cualificación</span>
              </div>
              <span className="text-zinc-800">•</span>
              <div className="flex items-center gap-2">
                <span className="text-zinc-300 font-bold">100%</span>
                <span>RLS Aislado</span>
              </div>
              <span className="text-zinc-800">•</span>
              <div className="flex items-center gap-2">
                <span className="text-indigo-400 font-bold">CSV</span>
                <span>Exportación Directa</span>
              </div>
            </motion.div>

          </div>
        </motion.section>

        {/* ========================================================================= */}
        {/* 2. DEMO INTERACTIVA SEGMENTADA CON ANIMACIONES                            */}
        {/* ========================================================================= */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6"
        >
          {/* Header de la Demo */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-zinc-800/80 pb-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                Simulador en Vivo
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                Prueba cómo interactúa el agente antes de implementarlo en tu negocio.
              </p>
            </div>

            {/* Segmented Control Selector */}
            <div className="flex items-center rounded-xl border border-zinc-800 bg-zinc-900/80 p-1 backdrop-blur-md">
              <button
                onClick={() => setActiveDemoTab('whatsapp')}
                className={`relative flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  activeDemoTab === 'whatsapp'
                    ? 'bg-zinc-800 text-white shadow-sm'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
                <span>WhatsApp Bot</span>
              </button>

              <button
                onClick={() => setActiveDemoTab('voice')}
                className={`relative flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  activeDemoTab === 'voice'
                    ? 'bg-zinc-800 text-white shadow-sm'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <PhoneCall className="h-3.5 w-3.5 text-indigo-400" />
                <span>Agente de Voz</span>
              </button>
            </div>
          </div>

          {/* Ventana de la Demo Activa */}
          <div className="rounded-3xl border border-zinc-800/90 bg-zinc-950/70 p-4 sm:p-8 backdrop-blur-xl shadow-2xl overflow-hidden min-h-[480px]">
            <AnimatePresence mode="wait">
              {activeDemoTab === 'whatsapp' ? (
                <motion.div
                  key="whatsapp"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="max-w-2xl mx-auto"
                >
                  <WhatsAppSimulator />
                </motion.div>
              ) : (
                <motion.div
                  key="voice"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="max-w-3xl mx-auto"
                >
                  <VoiceAgentPlayer />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.section>

        {/* ========================================================================= */}
        {/* 3. CAPACIDADES & SUPERPODERES (BENTO GRID MINIMALISTA)                    */}
        {/* ========================================================================= */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8"
        >
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-400">
              Arquitectura & Capacidades
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Diseñado para Maximizar tu Conversión Comercial
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {capabilities.map((cap, i) => {
              const Icon = cap.icon;
              return (
                <motion.div
                  key={i}
                  whileHover={{ y: -3, transition: { duration: 0.2 } }}
                  className="group relative rounded-2xl border border-zinc-800/80 bg-zinc-950/60 p-6 sm:p-8 backdrop-blur-md transition-all hover:border-zinc-700/80 shadow-md"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-200 group-hover:text-white transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-zinc-800 bg-zinc-900/60 px-2.5 py-0.5 text-[10px] font-mono font-semibold text-zinc-400">
                      {cap.tag}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
                    {cap.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* ========================================================================= */}
        {/* 4. PRECIOS TRANSPARENTES (MINIMALIST 3 TIERS)                             */}
        {/* ========================================================================= */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
                Planes Transparentes
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Comienza Gratis. Escala cuando crezcas.
              </h2>
            </div>

            <Link
              href="/pricing"
              className="text-xs font-semibold text-zinc-400 hover:text-white transition-colors flex items-center gap-1"
            >
              <span>Ver comparativa completa</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Free Tier */}
            <div className="rounded-3xl border border-zinc-800/80 bg-zinc-950/60 p-7 flex flex-col justify-between backdrop-blur-md">
              <div className="space-y-4">
                <div>
                  <h3 className="text-base font-bold text-white">Starter</h3>
                  <p className="text-xs text-zinc-400 mt-1">Para evaluar la plataforma.</p>
                </div>
                <div className="font-mono text-3xl font-black text-white">$0</div>
                <ul className="space-y-2.5 text-xs text-zinc-300 pt-3 border-t border-zinc-800/60">
                  <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-zinc-400" /> 2,000 Créditos incluidos</li>
                  <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-zinc-400" /> Widget Web + WhatsApp Demo</li>
                  <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-zinc-400" /> Tablero Kanban CRM</li>
                  <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-zinc-400" /> Exportación a CSV</li>
                </ul>
              </div>

              <Link
                href="/dashboard"
                className="mt-8 block w-full text-center rounded-xl bg-zinc-900 hover:bg-zinc-800 py-3 text-xs font-bold text-zinc-200 border border-zinc-800 transition-colors"
              >
                Probar Gratis
              </Link>
            </div>

            {/* Pro Tier (Featured) */}
            <div className="rounded-3xl border border-indigo-500/50 bg-gradient-to-b from-indigo-950/20 via-zinc-950/80 to-zinc-950/80 p-7 flex flex-col justify-between shadow-2xl relative">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold text-white">Pro</h3>
                    <p className="text-xs text-zinc-400 mt-1">Para operaciones en crecimiento.</p>
                  </div>
                  <span className="rounded-full bg-indigo-500/20 border border-indigo-500/30 px-2.5 py-0.5 text-[10px] font-bold text-indigo-300">
                    Recomendado
                  </span>
                </div>
                <div className="font-mono text-3xl font-black text-white">
                  $79 <span className="text-xs text-zinc-400 font-normal">USD/mes</span>
                </div>
                <ul className="space-y-2.5 text-xs text-zinc-200 pt-3 border-t border-zinc-800/60">
                  <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-indigo-400" /> 100,000 Créditos / mes</li>
                  <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-indigo-400" /> Agente de Voz (Telefonía IA)</li>
                  <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-indigo-400" /> WhatsApp Oficial Ilimitado</li>
                  <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-indigo-400" /> Webhooks & Integraciones API</li>
                  <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-indigo-400" /> Reportes Ejecutivos & Analíticas</li>
                </ul>
              </div>

              <Link
                href="/pricing"
                className="mt-8 block w-full text-center rounded-xl bg-white hover:bg-zinc-200 py-3 text-xs font-bold text-zinc-950 shadow-md transition-all"
              >
                Elegir Plan Pro
              </Link>
            </div>

            {/* Enterprise Tier */}
            <div className="rounded-3xl border border-zinc-800/80 bg-zinc-950/60 p-7 flex flex-col justify-between backdrop-blur-md">
              <div className="space-y-4">
                <div>
                  <h3 className="text-base font-bold text-white">Enterprise</h3>
                  <p className="text-xs text-zinc-400 mt-1">Para alto volumen y soporte VIP.</p>
                </div>
                <div className="font-mono text-3xl font-black text-white">
                  $199 <span className="text-xs text-zinc-400 font-normal">USD/mes</span>
                </div>
                <ul className="space-y-2.5 text-xs text-zinc-300 pt-3 border-t border-zinc-800/60">
                  <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-zinc-400" /> 300,000 Créditos / mes</li>
                  <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-zinc-400" /> Múltiples números telefónicos</li>
                  <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-zinc-400" /> Base de datos PostgreSQL dedicada</li>
                  <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-zinc-400" /> SLA de soporte prioritario 1-1</li>
                </ul>
              </div>

              <Link
                href="/contact"
                className="mt-8 block w-full text-center rounded-xl bg-zinc-900 hover:bg-zinc-800 py-3 text-xs font-bold text-zinc-200 border border-zinc-800 transition-colors"
              >
                Contactar Asesor
              </Link>
            </div>
          </div>
        </motion.section>

        {/* ========================================================================= */}
        {/* 5. PREGUNTAS FRECUENTES (FAQ ACORDEÓN ANIMADO)                           */}
        {/* ========================================================================= */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6 max-w-3xl mx-auto"
        >
          <div className="text-center space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Preguntas Frecuentes
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400">
              Respuestas rápidas a las consultas más habituales.
            </p>
          </div>

          <div className="space-y-2.5 pt-2">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-950/60 backdrop-blur-md transition-colors hover:border-zinc-700/80"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between p-4 sm:p-5 text-left text-xs sm:text-sm font-semibold text-zinc-200 hover:text-white transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-white' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="border-t border-zinc-800/60 p-4 sm:p-5 pt-3 text-xs leading-relaxed text-zinc-400">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </motion.section>

        {/* ========================================================================= */}
        {/* 6. BANNER EDITORIAL DE CIERRE                                             */}
        {/* ========================================================================= */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl border border-zinc-800 bg-gradient-to-b from-zinc-900/60 to-zinc-950 p-8 sm:p-14 text-center backdrop-blur-xl relative overflow-hidden"
        >
          <div className="max-w-xl mx-auto space-y-5 relative z-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Automatiza la Captación de tu Empresa Hoy
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
              Accede al dashboard de demostración y prueba en tiempo real los agentes de WhatsApp, voz y el tablero comercial.
            </p>
            <div className="pt-2">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-xs font-bold text-zinc-950 shadow-md hover:bg-zinc-200 transition-all"
              >
                <span>Entrar al Dashboard</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </motion.section>

      </main>

      {/* Footer */}
      <DaptaFooter />

      {/* Floating Chat Widget */}
      <ChatWidget tenantId={tenantId} />
    </div>
  );
}
