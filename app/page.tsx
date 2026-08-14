'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChatWidget } from '@/components/widget/ChatWidget';
import {
  Bot,
  LayoutDashboard,
  ShieldCheck,
  Zap,
  CheckCircle2,
  ArrowRight,
  Database,
  Code2,
  Sparkles,
  Users,
  DollarSign,
  TrendingUp,
  MessageSquare,
  ChevronDown,
  Lock,
  Flame,
  Star,
} from 'lucide-react';

export default function HomePage() {
  const tenantId =
    process.env.NEXT_PUBLIC_DEFAULT_TENANT_ID || 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11';

  // Estados para la Calculadora de ROI Interactiva
  const [visitors, setVisitors] = useState<number>(8000);
  const [avgTicket, setAvgTicket] = useState<number>(15000);
  const [conversionRate, setConversionRate] = useState<number>(3.5);

  // Estados para el FAQ Accordion
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Cálculos de ROI
  const calculatedLeads = Math.round((visitors * (conversionRate / 100)));
  const calculatedPipeline = calculatedLeads * avgTicket;

  const faqs = [
    {
      q: '¿Cómo garantiza Supabase RLS que mis leads no sean vistos por otros clientes?',
      a: 'Cada usuario autenticado pertenece a un tenant_id mediante la tabla profiles. La función get_current_tenant_id() se ejecuta en el motor PostgreSQL en cada query, bloqueando automáticamente cualquier acceso cruzado.',
    },
    {
      q: '¿Cómo funciona la extracción estructurada del agente SDR con IA?',
      a: 'El System Prompt especializado instruye al modelo a responder amablemente y solicitar Nombre, Teléfono y Presupuesto. Una vez obtenidos los 3 datos, emite un bloque JSON que nuestro Route Handler intercepta en streaming e inserta en la base de datos sin bloquear al usuario.',
    },
    {
      q: '¿Puedo embeber este widget en cualquier sitio web o landing page externa?',
      a: 'Sí, el componente ChatWidget.tsx está 100% desacoplado y puede recibir un tenantId específico para capturar y atribuir prospectos a diferentes organizaciones de manera independiente.',
    },
    {
      q: '¿El Mini-CRM soporta actualización en tiempo real al arrastrar prospectos?',
      a: 'El Tablero Kanban utiliza HTML5 Drag & Drop con actualización optimista inmediata en la interfaz y persistencia automática en Supabase PostgreSQL.',
    },
  ];

  return (
    <div className="relative min-h-screen bg-background text-foreground selection:bg-blue-600/20 selection:text-blue-400">
      {/* Background subtle radial glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-[550px] w-[900px] rounded-full bg-blue-600/10 blur-[130px] dark:bg-blue-500/10" />
      </div>

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-border/70 bg-background/85 px-6 backdrop-blur-md dark:border-zinc-800/80">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md shadow-primary/20">
            <Bot className="h-5 w-5" />
          </div>
          <span className="text-base font-bold tracking-tight text-foreground">
            LeadAI B2B
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-muted-foreground">
          <a href="#como-funciona" className="hover:text-foreground transition-colors">
            Cómo Funciona
          </a>
          <a href="#calculadora" className="hover:text-foreground transition-colors">
            Calculadora ROI
          </a>
          <a href="#arquitectura" className="hover:text-foreground transition-colors">
            Arquitectura
          </a>
          <a href="#faq" className="hover:text-foreground transition-colors">
            Preguntas Frecuentes
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="rounded-xl border border-border/80 bg-card px-3.5 py-2 text-xs font-semibold text-foreground hover:bg-accent transition-colors dark:bg-zinc-900"
          >
            Iniciar Sesión
          </Link>
          <Link
            href="/dashboard"
            className="flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-bold text-primary-foreground shadow hover:bg-primary/90 transition-all hover:scale-105 active:scale-95"
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            <span>Ver CRM Demo</span>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-6 pt-16 pb-24 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-1 text-xs font-bold text-blue-600 dark:text-blue-400 mb-6 animate-fade-in">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Sistema B2B de Calificación con IA & Mini-CRM Multitenant</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-foreground max-w-4xl mx-auto leading-[1.12]">
          Califica prospectos en automático con un{' '}
          <span className="bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
            SDR de Inteligencia Artificial
          </span>
        </h1>

        <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Un widget interactivo flotante que resuelve dudas, recopila **Nombre**, **Teléfono** y **Presupuesto**, y sincroniza automáticamente cada oportunidad en tu Mini-CRM con seguridad Supabase RLS.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Link
            href="/dashboard"
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-2xl bg-primary px-7 py-4 text-sm font-bold text-primary-foreground shadow-xl shadow-primary/25 hover:bg-primary/90 transition-all hover:scale-105 active:scale-95"
          >
            <LayoutDashboard className="h-4 w-4" />
            <span>Explorar Tablero Kanban CRM</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="/login"
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-2xl border border-border/80 bg-card px-7 py-4 text-sm font-semibold text-foreground hover:bg-accent transition-colors dark:bg-zinc-900"
          >
            <Lock className="h-4 w-4" />
            <span>Acceso Multitenant</span>
          </Link>
        </div>

        {/* Mini Preview Floating Callout */}
        <div className="mt-12 mx-auto max-w-md rounded-2xl border border-border/80 bg-card/70 p-4 shadow-card backdrop-blur dark:bg-zinc-950/70 dark:border-zinc-800">
          <div className="flex items-center gap-3 text-left">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-foreground">
                ¡Prueba el Widget SDR en Vivo!
              </p>
              <p className="text-xs text-muted-foreground">
                Haz clic en el botón flotante inferior derecho para experimentar la calificación con IA en tiempo real.
              </p>
            </div>
          </div>
        </div>

        {/* Pasos: Cómo Funciona el Flujo */}
        <section id="como-funciona" className="mt-28 text-left">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
              Flujo de Calificación Automatizado en 4 Pasos
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto">
              Del visitante anónimo a la oportunidad comercial cerrada en minutos.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                step: '01',
                title: 'Interacción Inicial',
                desc: 'El visitante abre el chat flotante y consulta sobre tus soluciones o planes.',
                icon: MessageSquare,
                color: 'text-blue-500',
              },
              {
                step: '02',
                title: 'Calificación SDR IA',
                desc: 'La IA solicita conversacionalmente Nombre, Teléfono y Presupuesto estimado.',
                icon: Bot,
                color: 'text-indigo-500',
              },
              {
                step: '03',
                title: 'Extracción JSON',
                desc: 'El backend procesa la respuesta en streaming y extrae los 3 datos clave en JSON.',
                icon: Code2,
                color: 'text-purple-500',
              },
              {
                step: '04',
                title: 'Sincronización CRM',
                desc: 'El prospecto aparece al instante en la columna "Nuevo" de tu Kanban con RLS.',
                icon: LayoutDashboard,
                color: 'text-emerald-500',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="relative rounded-2xl border border-border/70 bg-card p-6 shadow-card transition-all hover:border-border hover:shadow-card-hover dark:bg-zinc-950/60 dark:border-zinc-800"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-2xl font-black text-muted-foreground/40">
                      {item.step}
                    </span>
                    <Icon className={`h-5 w-5 ${item.color}`} />
                  </div>
                  <h3 className="text-sm font-bold text-foreground mb-1">{item.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Calculadora Interactiva de ROI */}
        <section id="calculadora" className="mt-28 text-left">
          <div className="rounded-3xl border border-border/80 bg-gradient-to-br from-card via-card/80 to-muted/30 p-8 sm:p-12 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    Calculadora de Impacto Comercial
                  </span>
                  <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-foreground">
                    Estima el ROI para tu Pipeline B2B
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Ajusta los parámetros según las métricas de tu empresa para proyectar el volumen de leads calificados por la IA.
                  </p>
                </div>

                {/* Sliders */}
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-foreground mb-1.5">
                      <span>Visitas Web Mensuales:</span>
                      <span className="font-mono text-primary">{visitors.toLocaleString()} visitas</span>
                    </div>
                    <input
                      type="range"
                      min="1000"
                      max="50000"
                      step="500"
                      value={visitors}
                      onChange={(e) => setVisitors(Number(e.target.value))}
                      className="w-full accent-primary cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-foreground mb-1.5">
                      <span>Tasa de Captura IA:</span>
                      <span className="font-mono text-primary">{conversionRate}%</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      step="0.5"
                      value={conversionRate}
                      onChange={(e) => setConversionRate(Number(e.target.value))}
                      className="w-full accent-primary cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-foreground mb-1.5">
                      <span>Ticket Promedio por Cliente:</span>
                      <span className="font-mono text-primary">${avgTicket.toLocaleString()} USD</span>
                    </div>
                    <input
                      type="range"
                      min="2000"
                      max="60000"
                      step="1000"
                      value={avgTicket}
                      onChange={(e) => setAvgTicket(Number(e.target.value))}
                      className="w-full accent-primary cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* Proyecciones */}
              <div className="lg:col-span-6 rounded-2xl border border-primary/20 bg-primary/5 p-8 text-center space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Leads Calificados Estimados / Mes
                  </p>
                  <p className="mt-1 text-4xl font-extrabold text-foreground">
                    {calculatedLeads} <span className="text-sm font-normal text-muted-foreground">leads</span>
                  </p>
                </div>

                <div className="border-t border-primary/15 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Pipeline Comercial Potencial Generado
                  </p>
                  <p className="mt-1 text-3xl sm:text-4xl font-black text-emerald-500">
                    ${calculatedPipeline.toLocaleString()} USD
                  </p>
                </div>

                <Link
                  href="/dashboard"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-xs font-bold text-primary-foreground shadow hover:bg-primary/90 transition-all hover:scale-105 active:scale-95"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Empezar a Capturar Oportunidades</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Sección de Arquitectura */}
        <section id="arquitectura" className="mt-28 text-left">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
              Arquitectura Técnica Enterprise
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto">
              Construido con estándares modernos de ingeniería de software y seguridad por diseño.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-card dark:bg-zinc-950/60 dark:border-zinc-800">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500 mb-4">
                <Zap className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-foreground">SDR IA en Streaming</h3>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                Next.js Route Handlers serverless conectados a OpenAI con respuestas token-a-token instantáneas y parser de JSON de calificación.
              </p>
            </div>

            <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-card dark:bg-zinc-950/60 dark:border-zinc-800">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500 mb-4">
                <Database className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-foreground">Supabase PostgreSQL + RLS</h3>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                Políticas de Row Level Security vinculadas a la sesión del usuario garantizan total aislamiento multitenant a nivel de base de datos.
              </p>
            </div>

            <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-card dark:bg-zinc-950/60 dark:border-zinc-800">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500 mb-4">
                <LayoutDashboard className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-foreground">Mini-CRM Reactivo</h3>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                Tablero Kanban con Drag & Drop optimista, vista de tabla estructurada, filtros de prioridad y métricas de pipeline en tiempo real.
              </p>
            </div>
          </div>
        </section>

        {/* Sección de Preguntas Frecuentes (FAQ) */}
        <section id="faq" className="mt-28 text-left max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
              Preguntas Frecuentes
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-muted-foreground">
              Todo lo que necesitas saber sobre la arquitectura y funcionamiento de LeadAI.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="overflow-hidden rounded-2xl border border-border/80 bg-card transition-all dark:bg-zinc-950/60 dark:border-zinc-800"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-5 text-left text-sm font-bold text-foreground hover:bg-muted/30 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-primary' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs text-muted-foreground leading-relaxed border-t border-border/40 pt-3 animate-fade-in">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/70 bg-card/40 py-12 px-6 text-center text-xs text-muted-foreground dark:border-zinc-800">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-xs">
              <Bot className="h-3.5 w-3.5" />
            </div>
            <span className="font-bold text-foreground">LeadAI Solutions B2B</span>
          </div>

          <p>© 2026 LeadAI Inc. Todos los derechos reservados. Desarrollado con Next.js, Supabase y OpenAI.</p>

          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="hover:text-foreground transition-colors">
              CRM
            </Link>
            <Link href="/login" className="hover:text-foreground transition-colors">
              Acceso
            </Link>
          </div>
        </div>
      </footer>

      {/* Floating AI Chat Widget */}
      <ChatWidget
        tenantId={tenantId}
        botName="Agente SDR Calificador"
        companyName="LeadAI Solutions"
        initialMessage="¡Hola! 👋 Soy tu asesor comercial virtual. ¿En qué solución B2B estás interesado hoy?"
      />
    </div>
  );
}
