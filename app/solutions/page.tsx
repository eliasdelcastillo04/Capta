'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { DaptaNavbar } from '@/components/dapta/DaptaNavbar';
import { DaptaFooter } from '@/components/dapta/DaptaFooter';
import { Card3DTilt } from '@/components/ui/Card3DTilt';
import {
  Briefcase,
  Layers,
  Megaphone,
  Users,
  CreditCard,
  GraduationCap,
  Sparkles,
  Scale,
  Home,
  Building2,
  Check,
  ArrowRight,
  TrendingUp,
  Clock,
  ShieldCheck,
} from 'lucide-react';

export default function SolutionsPage() {
  const [activeTab, setActiveTab] = useState<'team' | 'industry'>('team');
  const [selectedSubTab, setSelectedSubTab] = useState<string>('sales');

  const teamSolutions: Record<string, any> = {
    sales: {
      title: 'Ventas B2B & Prospección SDR',
      badge: 'SALES & REVENUE',
      headline: 'Acelera el Pipeline y Multiplica tus Agendamientos',
      description:
        'Automatiza el primer contacto telefónico y por WhatsApp en menos de 5 segundos. Califica presupuesto, autoridad y tiempo de compra antes de pasar la llamada al ejecutivo.',
      metrics: ['+340% Conversión de Leads', '< 5 seg Tiempo de Respuesta', '24/7 Cobertura Total'],
      features: [
        'Agentes de voz para llamadas entrantes y salientes',
        'Cualificación con lógica BANT / MEDDIC en tiempo real',
        'Sincronización instantánea a CRM y Google Calendar',
      ],
    },
    ops: {
      title: 'Operaciones & Eficiencia',
      badge: 'OPERATIONS',
      headline: 'Elimina Tareas Administrativas Repetitivas',
      description:
        'Conecta llamadas y chats directamente con tus bases de datos, sistemas de tickets y herramientas de gestión sin intervención manual.',
      metrics: ['-70% Trabajo Manual', '100% Precisión de Datos', '300+ Integraciones'],
      features: [
        'Automatización de flujos de trabajo multi-paso',
        'Transcripción y generación de resúmenes estructurados',
        'Alertas en tiempo real vía Slack y Webhooks',
      ],
    },
    marketing: {
      title: 'Marketing & Nutrición de Campañas',
      badge: 'MARKETING',
      headline: 'Convierte el Tráfico Pagado en Citas Confirmadas',
      description:
        'Reemplaza páginas de destino estáticas con experiencias conversacionales por WhatsApp y llamadas instantáneas que maximizan el ROI de tu pauta publicitaria.',
      metrics: ['21x Contactabilidad', '+45% Retorno de Ad Spend', 'Atribución Completa de Leads'],
      features: [
        'Integración con Meta Ads y Google Ads Webhooks',
        'Campañas salientes de reactivación por WhatsApp y SMS',
        'Segmentación dinámica según respuestas del prospecto',
      ],
    },
    hr: {
      title: 'Recursos Humanos & Selección',
      badge: 'HUMAN RESOURCES',
      headline: 'Filtra y Entrevista Candidatos en Piloto Automático',
      description:
        'Aplica entrevistas telefónicas preliminares de voz para validar disponibilidad, pretensiones salariales y competencias antes de la entrevista técnica.',
      metrics: ['-80% Tiempo de Screening', 'Evaluación Estandarizada', 'Actualización de ATS'],
      features: [
        'Llamadas automatizadas de preselección a postulantes',
        'Preguntas estructuradas con puntuación automática',
        'Envío automático de enlaces para entrevistas finales',
      ],
    },
    collections: {
      title: 'Cobranzas & Gestión de Cartera',
      badge: 'DEBT COLLECTIONS',
      headline: 'Recupera Cartera Vencida con un Enfoque Amable',
      description:
        'Realiza llamadas de recordatorio y gestión de pago empáticas, ofreciendo opciones de cuotas y enviando links de pago seguros por SMS de inmediato.',
      metrics: ['+35% Tasa de Recuperación', 'Atención Respetuosa y Empática', 'Soporte 24/7'],
      features: [
        'Negociación de convenios de pago dentro de políticas fijadas',
        'Generación de enlaces de pago vía Stripe o pasarela bancaria',
        'Registro de auditoría y grabación de cada acuerdo',
      ],
    },
  };

  const industrySolutions: Record<string, any> = {
    education: {
      title: 'Educación & Universidades',
      badge: 'HIGHER EDUCATION',
      headline: 'Aumenta tus Matrículas e Inscripciones Estudiantiles',
      description:
        'Atiende consultas de postulantes 24/7, responde dudas de planes de estudio y agenda entrevistas con asesores académicos al instante.',
      metrics: ['+50% Agendamientos (Miami Tech Univ)', 'Respuestas 24/7', 'Nutrición de Inscripciones'],
      features: [
        'Orientación de carreras y costos por WhatsApp y Voz',
        'Seguimiento automático del proceso de admisión',
        'Recordatorios de fechas límite y pagos de matrícula',
      ],
    },
    saas: {
      title: 'SaaS & Software B2B',
      badge: 'SAAS & TECH',
      headline: 'Convierte Usuarios Freemium y Trials en Clientes de Pago',
      description:
        'Guía la adopción del producto, responde dudas de API y agenda demostraciones personalizadas con ejecutivos de cuenta.',
      metrics: ['+28% Conversión Trial a Paid', 'Soporte Técnico RAG', 'Integración MCP'],
      features: [
        'Agente entrenado en documentación técnica y endpoints',
        'Demostraciones interactivas guiadas',
        'Detección de cuentas Enterprise de alto valor',
      ],
    },
    legal: {
      title: 'Firmas Legales & Abogados',
      badge: 'LAW FIRMS',
      headline: 'Atiende Cada Llamada de Urgencia Legal 24/7',
      description:
        'Recepciona casos de accidentes, laborales o civiles sin perder llamadas fuera de horario de oficina, registrando el intake de inmediato.',
      metrics: ['0% Llamadas Perdidas', 'Intake Estructurado', 'Confidencialidad Total'],
      features: [
        'Cualificación del tipo de caso y jurisdicción',
        'Asignación inmediata al abogado de guardia',
        'Aislamiento de expedientes con seguridad Supabase RLS',
      ],
    },
    realestate: {
      title: 'Bienes Raíces (Real Estate)',
      badge: 'REAL ESTATE',
      headline: 'Cualifica Compradores y Agenda Visitas a Inmuebles',
      description:
        'Filtra compradores serios con presupuesto verificado y agenda recorridos físicos o virtuales directo en la agenda del agente inmobiliario.',
      metrics: ['+40% Citas Confirmadas', 'Calificación de Presupuesto', 'Catálogo por WhatsApp'],
      features: [
        'Envío de fichas técnicas y fotos por WhatsApp',
        'Filtro por zona geográfica y rango de inversión',
        'Sincronización con CRM inmobiliario',
      ],
    },
    home: {
      title: 'Servicios del Hogar (HVAC, Plomería, Obras)',
      badge: 'HOME SERVICES',
      headline: 'Llena tu Agenda de Trabajos y Visitas Técnicas',
      description:
        'Responde llamadas de emergencia técnica al instante, toma la dirección y agenda la visita del técnico sin perder clientes.',
      metrics: ['+60% Reservas Rápidas', 'Atención en Emergencias', 'Menos Carga Administrativa'],
      features: [
        'Captura de dirección y tipo de avería',
        'Asignación por zona y disponibilidad del técnico',
        'Confirmación por SMS al cliente',
      ],
    },
  };

  const currentDict = activeTab === 'team' ? teamSolutions : industrySolutions;
  const currentItem = currentDict[selectedSubTab] || Object.values(currentDict)[0];

  return (
    <div className="relative min-h-screen bg-[#090a0f] text-slate-100 selection:bg-blue-500/30 selection:text-blue-200">
      <DaptaNavbar />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16 sm:pb-24">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-3.5 py-1.5 font-mono text-[11px] sm:text-xs text-blue-400 border border-blue-500/20">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Soluciones Hechas a la Medida</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Agentes de IA Adaptados a tu{' '}
            <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">
              Industria y Operación
            </span>
          </h1>

          <p className="text-xs sm:text-sm md:text-base text-slate-300">
            Descubre cómo las empresas automatizan sus flujos de ventas y atención al cliente con Capta AI.
          </p>

          {/* Main Category Tabs (By Team vs By Industry) */}
          <div className="pt-4 sm:pt-6 flex flex-wrap justify-center gap-2 sm:gap-3 font-mono text-xs">
            <button
              onClick={() => {
                setActiveTab('team');
                setSelectedSubTab('sales');
              }}
              className={`rounded-xl px-4 py-2 sm:px-5 sm:py-2.5 transition-all ${
                activeTab === 'team'
                  ? 'bg-blue-600 text-white font-bold shadow-lg shadow-blue-600/30'
                  : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              Soluciones por Equipo
            </button>
            <button
              onClick={() => {
                setActiveTab('industry');
                setSelectedSubTab('education');
              }}
              className={`rounded-xl px-4 py-2 sm:px-5 sm:py-2.5 transition-all ${
                activeTab === 'industry'
                  ? 'bg-blue-600 text-white font-bold shadow-lg shadow-blue-600/30'
                  : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              Soluciones por Industria
            </button>
          </div>
        </div>

        {/* Sub-Tabs Pills */}
        <div className="mt-8 sm:mt-10 flex overflow-x-auto pb-2 sm:pb-0 sm:flex-wrap sm:justify-center gap-2 font-mono text-xs -mx-2 px-2 sm:mx-0 sm:px-0">
          {Object.keys(currentDict).map((key) => (
            <button
              key={key}
              onClick={() => setSelectedSubTab(key)}
              className={`shrink-0 rounded-xl px-3.5 py-2 sm:px-4 sm:py-2 transition-all ${
                selectedSubTab === key
                  ? 'bg-slate-800 text-blue-400 border border-blue-500/40 font-bold'
                  : 'bg-slate-950/60 text-slate-400 hover:bg-slate-900 hover:text-white border border-white/[0.05]'
              }`}
            >
              {currentDict[key].title}
            </button>
          ))}
        </div>

        {/* Selected Solution Showcase Bento */}
        <div className="mt-12">
          <Card3DTilt maxTilt={6} className="border-white/[0.1] bg-slate-950/80 p-8 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <span className="rounded-full bg-blue-500/20 px-3 py-1 font-mono text-xs text-blue-300 font-bold">
                  {currentItem.badge}
                </span>

                <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                  {currentItem.headline}
                </h2>

                <p className="text-sm leading-relaxed text-slate-300">
                  {currentItem.description}
                </p>

                <div className="space-y-2.5 pt-2">
                  {currentItem.features.map((feat: string, i: number) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-slate-200">
                      <Check className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-xs font-semibold text-white shadow-lg shadow-blue-600/30 hover:from-blue-500 hover:to-indigo-500 transition-all"
                  >
                    <span>Implementar para {currentItem.title}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Metrics Column */}
              <div className="lg:col-span-5 space-y-4">
                <div className="rounded-2xl border border-white/[0.08] bg-slate-900/80 p-6 space-y-4">
                  <div className="font-mono text-xs text-blue-400 font-bold uppercase">
                    Resultados Clave Medibles
                  </div>

                  {currentItem.metrics.map((metric: string, idx: number) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 rounded-xl bg-slate-950 p-3.5 border border-white/[0.05]"
                    >
                      <TrendingUp className="h-5 w-5 text-emerald-400 shrink-0" />
                      <span className="font-mono text-sm font-bold text-white">{metric}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card3DTilt>
        </div>
      </main>

      <DaptaFooter />
    </div>
  );
}
