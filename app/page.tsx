'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChatWidget } from '@/components/widget/ChatWidget';
import { Hero3DCanvas } from '@/components/3d/Hero3DCanvas';
import { Card3DTilt } from '@/components/ui/Card3DTilt';
import { MagneticButton } from '@/components/ui/MagneticButton';
import {
  Bot,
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
  Activity,
  Layers,
  Cpu,
  Check,
  Clock,
  BarChart3,
  Server,
  Play,
  RefreshCw,
} from 'lucide-react';

export default function HomePage() {
  const tenantId =
    process.env.NEXT_PUBLIC_DEFAULT_TENANT_ID || 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11';

  // Estados de la Calculadora de ROI
  const [visitors, setVisitors] = useState<number>(12000);
  const [avgTicket, setAvgTicket] = useState<number>(25000);
  const [currentConversion, setCurrentConversion] = useState<number>(2.0);

  // Estados para el FAQ Accordion
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Estados para el Simulador Interactivo de Pipeline 3D
  const [simStep, setSimStep] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  // Telemetría en vivo simulada
  const [telemetryEvents, setTelemetryEvents] = useState([
    { id: 1, text: 'Lead Enterprise calificado: $75,000 USD', tenant: 'tenant-enterprise-alpha', time: 'Hace 4s', score: 98 },
    { id: 2, text: 'Extracción de contacto: Dra. Sofía Valenzuela', tenant: 'tenant-healthtech-latam', time: 'Hace 18s', score: 94 },
    { id: 3, text: 'Atribución RLS completada con token seguro', tenant: 'tenant-saas-global', time: 'Hace 32s', score: 99 },
  ]);

  // Cálculos de ROI
  const estimatedConversionWithAI = Number((currentConversion * 3.4).toFixed(1));
  const currentLeads = Math.round(visitors * (currentConversion / 100));
  const newLeads = Math.round(visitors * (estimatedConversionWithAI / 100));
  const additionalLeads = Math.max(0, newLeads - currentLeads);
  const additionalPipeline = additionalLeads * avgTicket;
  const hoursSavedPerMonth = Math.round(newLeads * 0.45);

  // Simulación paso a paso
  const runSimulator = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setSimStep(1);

    setTimeout(() => setSimStep(2), 1200);
    setTimeout(() => setSimStep(3), 2600);
    setTimeout(() => {
      setSimStep(4);
      setIsSimulating(false);
    }, 4000);
  };

  const faqs = [
    {
      q: '¿Cómo garantiza Supabase RLS que mis leads no sean vistos por otros clientes?',
      a: 'Cada usuario autenticado pertenece a un tenant_id mediante la tabla profiles. La función get_current_tenant_id() se ejecuta en el motor PostgreSQL en cada query, bloqueando automáticamente cualquier acceso cruzado a nivel de base de datos.',
    },
    {
      q: '¿Cómo funciona la extracción estructurada del agente SDR con IA?',
      a: 'El System Prompt especializado instruye al modelo a responder amablemente y solicitar Nombre, Teléfono y Presupuesto. Una vez obtenidos los 3 datos, emite un bloque JSON que nuestro Route Handler intercepta en streaming e inserta en la base de datos sin bloquear la conversación del usuario.',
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
    <div className="relative min-h-screen bg-[#090a0f] text-slate-100 selection:bg-blue-500/30 selection:text-blue-200">
      {/* 1. MOTOR 3D INTERACTIVO WEBGL / THREE.JS */}
      <Hero3DCanvas />

      {/* Grid Pattern sutil y resplandor radial fintech */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-pattern opacity-40" />
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[700px] w-[1100px] rounded-full bg-blue-600/10 blur-[150px]" />
      <div className="pointer-events-none absolute top-[40%] right-[-10%] h-[500px] w-[600px] rounded-full bg-indigo-600/10 blur-[140px]" />

      {/* Navigation Header */}
      <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#090a0f]/80 px-6 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25">
              <Bot className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500"></span>
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-base font-bold tracking-tight text-white">
                LeadAI <span className="font-serif italic font-normal text-blue-400">Enterprise</span>
              </span>
              <span className="font-mono text-[10px] text-slate-400 uppercase tracking-widest">
                SDR Engine v4.2
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 font-mono text-xs text-slate-300">
            <a href="#arquitectura" className="transition-colors hover:text-blue-400">
              Arquitectura 3D
            </a>
            <a href="#capacidades" className="transition-colors hover:text-blue-400">
              Capacidades
            </a>
            <a href="#calculadora" className="transition-colors hover:text-blue-400">
              Simulador ROI
            </a>
            <a href="#seguridad" className="transition-colors hover:text-blue-400">
              Seguridad RLS
            </a>
            <a href="#faq" className="transition-colors hover:text-blue-400">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="group relative rounded-xl border border-white/10 bg-slate-900/80 px-4 py-2 text-xs font-semibold text-slate-200 backdrop-blur-md transition-all duration-200 hover:border-blue-500/40 hover:bg-slate-800 hover:text-white"
            >
              Iniciar Sesión
            </Link>
            <Link
              href="/dashboard"
              className="relative hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-blue-600/30 transition-all duration-200 hover:bg-blue-500 hover:shadow-blue-500/40"
            >
              <span>Ver CRM</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-6 pt-12 pb-24">
        {/* ========================================================================= */}
        {/* HERO SECTION INMERSIVO                                                    */}
        {/* ========================================================================= */}
        <section className="relative pt-8 pb-20 text-center lg:pt-16 lg:text-left">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Columna Izquierda: Copy Editorial & CTA */}
            <div className="flex flex-col items-center lg:col-span-7 lg:items-start">
              {/* Badge de Telemetría */}
              <div className="inline-flex items-center gap-2.5 rounded-full border border-blue-500/30 bg-blue-950/40 px-3.5 py-1.5 backdrop-blur-md">
                <span className="flex h-2 w-2 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400" />
                <span className="font-mono text-xs font-medium tracking-tight text-blue-300">
                  Arquitectura Multi-Tenant & IA en Streaming
                </span>
                <span className="rounded-md bg-blue-500/20 px-1.5 py-0.5 font-mono text-[10px] text-blue-300">
                  RLS ACTIVE
                </span>
              </div>

              {/* Titular Principal Híbrido Editorial */}
              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-6xl lg:leading-[1.1]">
                Captura y Califica Leads B2B con{' '}
                <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">
                  Inteligencia Autónoma
                </span>{' '}
                y Cero Fricción.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Reemplaza formularios estáticos con un agente SDR inteligente en tiempo real.
                Extracción automática de datos estructurados, aislamiento multi-tenant con Supabase
                RLS y sincronización instantánea a tu Kanban CRM.
              </p>

              {/* CTAs Magnéticos */}
              <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
                <MagneticButton
                  onClick={runSimulator}
                  className="w-full sm:w-auto rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3.5 text-sm text-white shadow-xl shadow-blue-600/30 hover:from-blue-500 hover:to-indigo-500"
                >
                  <span className="flex items-center gap-2">
                    <Play className="h-4 w-4 fill-white" />
                    Simular Captura 3D
                  </span>
                </MagneticButton>

                <Link
                  href="/dashboard"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-slate-900/90 px-6 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-md transition-colors hover:border-slate-700 hover:bg-slate-800 hover:text-white"
                >
                  <Database className="h-4 w-4 text-blue-400" />
                  Explorar Tablero CRM
                </Link>
              </div>

              {/* Badges de Confianza y Telemetría */}
              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-white/[0.08] pt-6 text-left w-full max-w-lg">
                <div>
                  <div className="font-mono text-xl font-bold text-white">&lt; 1.2s</div>
                  <div className="text-xs text-slate-400">Latencia de Extracción</div>
                </div>
                <div>
                  <div className="font-mono text-xl font-bold text-emerald-400">100%</div>
                  <div className="text-xs text-slate-400">Aislamiento RLS</div>
                </div>
                <div>
                  <div className="font-mono text-xl font-bold text-indigo-400">+340%</div>
                  <div className="text-xs text-slate-400">Conversión de Leads</div>
                </div>
              </div>
            </div>

            {/* Columna Derecha: SIMULADOR 3D INTERACTIVO */}
            <div className="lg:col-span-5">
              <Card3DTilt maxTilt={10} depth={30} className="border-blue-500/20 bg-slate-950/80 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-3 w-3 gap-1">
                      <span className="h-2 w-2 rounded-full bg-red-500/80" />
                      <span className="h-2 w-2 rounded-full bg-yellow-500/80" />
                      <span className="h-2 w-2 rounded-full bg-emerald-500/80" />
                    </div>
                    <span className="font-mono text-xs text-slate-400">terminal.leadai.sdr_stream</span>
                  </div>
                  <span className="rounded bg-blue-500/10 px-2 py-0.5 font-mono text-[10px] text-blue-400">
                    LIVE REPL
                  </span>
                </div>

                {/* Simulador UI */}
                <div className="mt-4 space-y-3 font-mono text-xs">
                  <div className="rounded-lg bg-slate-900/90 p-3 text-slate-300 border border-white/[0.05]">
                    <div className="text-[10px] text-slate-500 uppercase">Input del Prospecto</div>
                    <div className="mt-1 text-slate-200">
                      &quot;Hola, soy David de InnoCloud Corp. Buscamos automatizar nuestro pipeline B2B con presupuesto de $45,000.&quot;
                    </div>
                  </div>

                  {/* Estado de la Simulación */}
                  <div className="space-y-2 pt-2">
                    <div className={`flex items-center gap-2 transition-opacity duration-300 ${simStep >= 1 ? 'opacity-100 text-blue-400' : 'opacity-30 text-slate-600'}`}>
                      <CheckCircle2 className="h-4 w-4" />
                      <span>[1] Inferencia OpenAI GPT-4o Streaming...</span>
                    </div>

                    <div className={`flex items-center gap-2 transition-opacity duration-300 ${simStep >= 2 ? 'opacity-100 text-indigo-400' : 'opacity-30 text-slate-600'}`}>
                      <CheckCircle2 className="h-4 w-4" />
                      <span>[2] Extracción de JSON estructurado interceptada</span>
                    </div>

                    {simStep >= 2 && (
                      <div className="rounded-lg bg-slate-950 p-2.5 text-[11px] text-emerald-400 border border-emerald-500/20 animate-fade-in">
                        <pre>{`{
  "name": "David",
  "company": "InnoCloud Corp",
  "budget": 45000,
  "score": 98,
  "status": "QUALIFIED"
}`}</pre>
                      </div>
                    )}

                    <div className={`flex items-center gap-2 transition-opacity duration-300 ${simStep >= 3 ? 'opacity-100 text-emerald-400' : 'opacity-30 text-slate-600'}`}>
                      <CheckCircle2 className="h-4 w-4" />
                      <span>[3] Validación PostgreSQL RLS: tenant_id asignado</span>
                    </div>

                    <div className={`flex items-center gap-2 transition-opacity duration-300 ${simStep >= 4 ? 'opacity-100 text-purple-400' : 'opacity-30 text-slate-600'}`}>
                      <CheckCircle2 className="h-4 w-4" />
                      <span>[4] Sincronizado a CRM Kanban en tiempo real</span>
                    </div>
                  </div>

                  <div className="pt-3">
                    <button
                      onClick={runSimulator}
                      disabled={isSimulating}
                      className="w-full flex items-center justify-center gap-2 rounded-lg bg-blue-600/20 py-2.5 text-xs font-semibold text-blue-400 border border-blue-500/30 hover:bg-blue-600/30 transition-colors"
                    >
                      <RefreshCw className={`h-3.5 w-3.5 ${isSimulating ? 'animate-spin' : ''}`} />
                      {isSimulating ? 'Procesando Flujo 3D...' : 'Ejecutar Nueva Prueba'}
                    </button>
                  </div>
                </div>
              </Card3DTilt>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* LIVE TELEMETRY STREAM TICKER                                              */}
        {/* ========================================================================= */}
        <section className="mb-20 rounded-2xl border border-white/[0.08] bg-slate-950/60 p-4 backdrop-blur-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
              <Activity className="h-4 w-4 text-emerald-400 animate-pulse" />
              <span className="text-white font-semibold">Telemetría Global en Vivo:</span>
              <span className="hidden sm:inline text-slate-500">Pipeline de Eventos en Streaming</span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {telemetryEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="flex items-center gap-2 rounded-lg bg-slate-900/80 px-3 py-1.5 border border-white/[0.06] text-xs font-mono"
                >
                  <span className="text-emerald-400 font-bold">[{ev.score} pts]</span>
                  <span className="text-slate-300">{ev.text}</span>
                  <span className="text-[10px] text-slate-500">({ev.time})</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* BENTO GRID 3D DE CAPACIDADES TÉCNICAS                                     */}
        {/* ========================================================================= */}
        <section id="capacidades" className="pt-8 pb-24">
          <div className="text-center">
            <h2 className="text-xs font-mono uppercase tracking-widest text-blue-400">
              Ingeniería de Conversión
            </h2>
            <p className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
              Arquitectura Diseñada para la{' '}
              <span className="font-serif italic font-normal text-indigo-400">
                Máxima Cualificación
              </span>
            </p>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400">
              Cada componente fue diseñado con rendimiento y separación estricta para empresas B2B.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Card 1: Agente SDR */}
            <Card3DTilt className="flex flex-col justify-between">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
                  <Bot className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-white">Agente SDR Autónomo 24/7</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  Interactúa con visitantes en lenguaje natural, identifica la intención comercial y extrae
                  automáticamente los datos críticos (Nombre, Teléfono y Presupuesto) sin fricción de formularios tradicionales.
                </p>
              </div>
              <div className="mt-6 rounded-lg bg-slate-950/80 p-3 font-mono text-[11px] text-blue-300 border border-white/[0.05]">
                <code>Streaming Response: &lt; 200ms TTFB</code>
              </div>
            </Card3DTilt>

            {/* Card 2: Supabase RLS */}
            <Card3DTilt className="flex flex-col justify-between">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-white">Aislamiento Nativo Supabase RLS</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  Políticas Row Level Security a nivel de base de datos PostgreSQL. Ningún tenant puede
                  leer o mutar prospectos de otra organización, garantizando confidencialidad absoluta.
                </p>
              </div>
              <div className="mt-6 rounded-lg bg-slate-950/80 p-3 font-mono text-[11px] text-indigo-300 border border-white/[0.05]">
                <code>get_current_tenant_id() = tenant_id</code>
              </div>
            </Card3DTilt>

            {/* Card 3: Kanban CRM */}
            <Card3DTilt className="flex flex-col justify-between">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/30">
                  <Layers className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-white">Mini-CRM Kanban Reactivo</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  Tablero con Drag & Drop optimista y persistencia en tiempo real. Gestiona tus etapas
                  (Nuevo, Contactado, Cualificado, Cerrado) con total visibilidad del pipeline.
                </p>
              </div>
              <div className="mt-6 rounded-lg bg-slate-950/80 p-3 font-mono text-[11px] text-purple-300 border border-white/[0.05]">
                <code>Optimistic UI Update: 0ms latency</code>
              </div>
            </Card3DTilt>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* CALCULADORA DINÁMICA DE ROI & PIPELINE (DOMO / STRIPE INSPIRED)           */}
        {/* ========================================================================= */}
        <section id="calculadora" className="mb-24 rounded-3xl border border-white/[0.08] bg-slate-950/70 p-8 lg:p-12 backdrop-blur-2xl">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-3 py-1 font-mono text-xs text-blue-400 border border-blue-500/20">
                <BarChart3 className="h-3.5 w-3.5" />
                <span>Simulador de Impacto Financiero</span>
              </div>
              <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
                Calcula el{' '}
                <span className="font-serif italic font-normal text-blue-400">Retorno de Inversión</span>{' '}
                para tu Empresa
              </h2>
              <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                Ajusta los parámetros de tu negocio para proyectar el incremento de pipeline generado
                al reemplazar formularios estáticos con un agente SDR inteligente 24/7.
              </p>

              {/* Sliders Interactivos */}
              <div className="mt-8 space-y-6">
                <div>
                  <div className="flex justify-between font-mono text-xs text-slate-300">
                    <span>Visitantes Mensuales a la Web</span>
                    <span className="font-bold text-white">{visitors.toLocaleString()} visitas</span>
                  </div>
                  <input
                    type="range"
                    min="1000"
                    max="100000"
                    step="1000"
                    value={visitors}
                    onChange={(e) => setVisitors(Number(e.target.value))}
                    className="mt-2 w-full accent-blue-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between font-mono text-xs text-slate-300">
                    <span>Ticket Promedio B2B (USD)</span>
                    <span className="font-bold text-emerald-400">${avgTicket.toLocaleString()} USD</span>
                  </div>
                  <input
                    type="range"
                    min="2000"
                    max="100000"
                    step="1000"
                    value={avgTicket}
                    onChange={(e) => setAvgTicket(Number(e.target.value))}
                    className="mt-2 w-full accent-emerald-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between font-mono text-xs text-slate-300">
                    <span>Conversión Actual con Formularios</span>
                    <span className="font-bold text-indigo-400">{currentConversion}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="5.0"
                    step="0.1"
                    value={currentConversion}
                    onChange={(e) => setCurrentConversion(Number(e.target.value))}
                    className="mt-2 w-full accent-indigo-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Dashboard de Resultados de ROI */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-slate-900/60 p-6 lg:p-8 lg:col-span-6">
              <div className="space-y-6">
                <div>
                  <div className="font-mono text-xs text-slate-400 uppercase tracking-wider">
                    Pipeline Adicional Estimado / Mes
                  </div>
                  <div className="mt-2 text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300 sm:text-5xl">
                    +${additionalPipeline.toLocaleString()} <span className="text-xl font-normal text-slate-400">USD</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-6">
                  <div>
                    <div className="font-mono text-xs text-slate-400">Leads Cualificados Nuevos</div>
                    <div className="mt-1 text-2xl font-bold text-white">+{additionalLeads} / mes</div>
                    <div className="text-[11px] text-emerald-400">+{((newLeads / Math.max(1, currentLeads) - 1) * 100).toFixed(0)}% incremento</div>
                  </div>

                  <div>
                    <div className="font-mono text-xs text-slate-400">Tiempo de SDR Ahorrado</div>
                    <div className="mt-1 text-2xl font-bold text-white">{hoursSavedPerMonth} hrs / mes</div>
                    <div className="text-[11px] text-blue-400">Automatización 100%</div>
                  </div>
                </div>

                <div className="rounded-xl bg-blue-950/40 p-4 border border-blue-500/20 text-xs text-slate-300">
                  <div className="flex items-center gap-2 font-bold text-blue-300">
                    <Sparkles className="h-4 w-4" />
                    <span>Conclusión de Negocio:</span>
                  </div>
                  <p className="mt-1 leading-relaxed">
                    LeadAI recupera prospectos de alta intención que normalmente abandonan formularios estáticos,
                    generando un retorno de inversión en menos de 14 días.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.08]">
                <Link
                  href="/login"
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3 text-xs font-semibold text-white shadow-lg shadow-blue-600/30 hover:from-blue-500 hover:to-indigo-500 transition-all"
                >
                  <span>Comenzar a Capturar con LeadAI</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* ARQUITECTURA & SEGURIDAD B2B (CHECKOUT.COM / STRIPE LEVEL CONFIDENCE)      */}
        {/* ========================================================================= */}
        <section id="arquitectura" className="pt-4 pb-24">
          <div className="text-center">
            <h2 className="text-xs font-mono uppercase tracking-widest text-indigo-400">
              Stack de Grado Empresarial
            </h2>
            <p className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
              Comparativa Técnica de Rendimiento
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {/* Tradicional */}
            <div className="rounded-2xl border border-red-500/20 bg-slate-950/50 p-6 backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <span className="font-bold text-slate-300">Enfoque Tradicional B2B</span>
                <span className="rounded bg-red-500/10 px-2 py-0.5 font-mono text-[10px] text-red-400">
                  OBSOLETO
                </span>
              </div>
              <ul className="mt-6 space-y-4 text-xs text-slate-400">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-red-500/20 text-red-400">
                    ✕
                  </span>
                  <span>Formularios estáticos con tasas de abandono superiores al 70%.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-red-500/20 text-red-400">
                    ✕
                  </span>
                  <span>Tiempo de respuesta de SDR humano promedio de 4 a 12 horas.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-red-500/20 text-red-400">
                    ✕
                  </span>
                  <span>Riesgo de fuga de datos sin políticas RLS a nivel de base de datos.</span>
                </li>
              </ul>
            </div>

            {/* LeadAI B2B */}
            <div className="rounded-2xl border border-emerald-500/30 bg-slate-900/60 p-6 backdrop-blur-md shadow-xl shadow-emerald-500/5">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <span className="font-bold text-white">LeadAI Autonomous Suite</span>
                <span className="rounded bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-400">
                  ESTÁNDAR MODERNO
                </span>
              </div>
              <ul className="mt-6 space-y-4 text-xs text-slate-200">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                    ✓
                  </span>
                  <span>Conversación asistida con IA que cualifica prospectos de manera orgánica.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                    ✓
                  </span>
                  <span>Respuesta instantánea &lt; 2 segundos con extracción en streaming.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                    ✓
                  </span>
                  <span>Supabase Row-Level Security que bloquea cualquier acceso entre organizaciones.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* FAQ ACCORDION INTERACTIVO                                                 */}
        {/* ========================================================================= */}
        <section id="faq" className="pt-4 pb-20">
          <div className="text-center">
            <h2 className="text-xs font-mono uppercase tracking-widest text-blue-400">
              Dudas Técnicas & de Implementación
            </h2>
            <p className="mt-2 text-3xl font-extrabold text-white">
              Preguntas Frecuentes
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-3xl space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="overflow-hidden rounded-xl border border-white/[0.08] bg-slate-900/60 backdrop-blur-md transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between p-5 text-left text-sm font-semibold text-white hover:text-blue-400 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-blue-400' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-white/[0.06] p-5 pt-3 text-xs leading-relaxed text-slate-300 animate-fade-in">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Footer Editorial de Alta Gama */}
      <footer className="border-t border-white/[0.08] bg-slate-950 py-12 px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row text-xs text-slate-500 font-mono">
          <div className="flex items-center gap-3">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600 text-white font-bold">
              L
            </div>
            <span className="text-slate-300 font-sans font-bold">LeadAI B2B Architecture</span>
          </div>

          <div>
            Diseñado con estándares de conversión de Stripe, Checkout.com, Domo y Locomotive.ca
          </div>

          <div className="flex items-center gap-4">
            <Link href="/login" className="hover:text-slate-300 transition-colors">
              Login
            </Link>
            <Link href="/dashboard" className="hover:text-slate-300 transition-colors">
              CRM Dashboard
            </Link>
          </div>
        </div>
      </footer>

      {/* WIDGET SDR FLOTANTE INTERACTIVO */}
      <ChatWidget tenantId={tenantId} />
    </div>
  );
}
