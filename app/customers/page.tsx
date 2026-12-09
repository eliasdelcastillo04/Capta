'use client';

import React from 'react';
import Link from 'next/link';
import { DaptaNavbar } from '@/components/dapta/DaptaNavbar';
import { DaptaFooter } from '@/components/dapta/DaptaFooter';
import { Card3DTilt } from '@/components/ui/Card3DTilt';
import {
  Award,
  TrendingUp,
  Quote,
  ArrowRight,
  Sparkles,
  GraduationCap,
  Scale,
  Home,
  Briefcase,
  HeartHandshake,
} from 'lucide-react';

export default function CustomersPage() {
  const caseStudies = [
    {
      company: 'Empresa de Climatización & Reparaciones (HVAC)',
      location: 'Negocio de Servicios Técnicos',
      icon: Home,
      color: 'from-amber-600 to-orange-600',
      headline: 'Dejó de perder clientes mientras los técnicos estaban en terreno trabajando.',
      story:
        'El problema recurrente: mientras el dueño o los técnicos estaban subidos al techo instalando un equipo, sonaba el teléfono y se perdían 4 de cada 5 clientes que llamaban con urgencia. Con Capta AI, el agente contesta en 3 segundos, toma la dirección y el tipo de problema, y les deja la visita agendada en su calendario.',
      metrics: [
        { label: 'Llamadas Atendidas al Instante', value: '100%' },
        { label: 'Tiempo Ahorrado al Día', value: '3.5 hrs' },
        { label: 'Aumento en Visitas Agendadas', value: '+45%' },
      ],
      quote: 'Antes perdía trabajos porque no podía atender con las manos ocupadas. Ahora el cliente queda agendado automáticamente.',
      author: 'Dueño de Empresa de Climatización',
    },
    {
      company: 'Agencia de Marketing & Desarrollo Web',
      location: 'Servicios Profesionales B2B',
      icon: Briefcase,
      color: 'from-blue-600 to-indigo-600',
      headline: 'Cualificación inmediata de presupuestos para evitar llamadas con curiosos.',
      story:
        'Llegaban decenas de mensajes a WhatsApp preguntando "¿cuánto cobran por una web?", pero el 70% no contaba con presupuesto real. El agente de Capta AI saluda cordialmente, explica los rangos de servicio y pide presupuesto estimado. Solo los prospectos cualificados pasan al calendario del director.',
      metrics: [
        { label: 'Tiempo de Filtrado Ahorrado', value: '15 hrs/sem' },
        { label: 'Tasa de Cierre en Reuniones', value: '2.5x' },
        { label: 'Respuesta en WhatsApp', value: '< 5 seg' },
      ],
      quote: 'Nos quitó horas de contestar mensajes repetitivos y nos llena la agenda solo con clientes que sí pueden pagar el servicio.',
      author: 'Fundador de Agencia Digital',
    },
    {
      company: 'Corredor de Propiedades Inmobiliarias',
      location: 'Bienes Raíces',
      icon: Scale,
      color: 'from-purple-600 to-indigo-600',
      headline: 'Atención 24/7 de prospectos que navegan de noche buscando departamentos.',
      story:
        'La mayoría de compradores busca propiedades después de su jornada laboral (entre 8pm y 11pm). El agente atiende sus dudas, envía la ficha técnica por WhatsApp y agenda el recorrido para el fin de semana.',
      metrics: [
        { label: 'Atención Fuera de Horario', value: '24/7' },
        { label: 'Recorridos Agendados', value: '+30%' },
        { label: 'Fichas Enviadas en Automático', value: '100%' },
      ],
      quote: 'Duermo tranquilo sabiendo que quien me escriba a las 11 de la noche recibe la información y su visita programada.',
      author: 'Corredor Inmobiliario Independiente',
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#090a0f] text-slate-100 selection:bg-blue-500/30 selection:text-blue-200">
      <DaptaNavbar />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16 sm:pb-24">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-3.5 py-1.5 font-mono text-[11px] sm:text-xs text-blue-400 border border-blue-500/20">
            <HeartHandshake className="h-3.5 w-3.5" />
            <span>Casos de Uso Reales para PyMEs</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Cómo Ayudamos a Negocios Reales a{' '}
            <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">
              No Perder Clientes
            </span>
          </h1>

          <p className="text-xs sm:text-sm md:text-base text-slate-300">
            Ejemplos prácticos y cotidianos de cómo pequeños negocios ahorran tiempo y aumentan sus ventas con agentes de IA.
          </p>
        </div>

        {/* Featured Case Studies */}
        <div className="mt-16 space-y-12">
          {caseStudies.map((cs, idx) => {
            const Icon = cs.icon;

            return (
              <Card3DTilt
                key={idx}
                maxTilt={4}
                className="border-white/[0.1] bg-slate-950/80 p-8 lg:p-12"
              >
                <div className="grid gap-8 lg:grid-cols-12 items-center">
                  <div className="lg:col-span-7 space-y-6">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${cs.color} text-white shadow-lg`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-lg">{cs.company}</h3>
                        <span className="font-mono text-xs text-slate-400">🏢 {cs.location}</span>
                      </div>
                    </div>

                    <h2 className="text-2xl font-bold text-white sm:text-3xl leading-snug">
                      {cs.headline}
                    </h2>

                    <p className="text-sm leading-relaxed text-slate-300">{cs.story}</p>

                    {/* Quote Box */}
                    <div className="rounded-2xl bg-slate-900/80 p-4 border border-white/[0.05] flex gap-3">
                      <Quote className="h-6 w-6 text-blue-400 shrink-0" />
                      <div>
                        <p className="text-xs italic text-slate-200 font-serif leading-relaxed">
                          &quot;{cs.quote}&quot;
                        </p>
                        <span className="mt-1 block text-[11px] font-mono text-slate-400">
                          — {cs.author}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Metrics Box */}
                  <div className="lg:col-span-5 space-y-4">
                    <div className="rounded-2xl border border-white/[0.08] bg-slate-900/80 p-6 space-y-4">
                      <div className="font-mono text-xs text-emerald-400 font-bold uppercase">
                        Beneficio Práctico
                      </div>

                      {cs.metrics.map((m, mIdx) => (
                        <div
                          key={mIdx}
                          className="rounded-xl bg-slate-950 p-4 border border-white/[0.05]"
                        >
                          <div className="font-mono text-3xl font-extrabold text-white">
                            {m.value}
                          </div>
                          <div className="text-xs text-slate-400 mt-0.5">{m.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card3DTilt>
            );
          })}
        </div>
      </main>

      <DaptaFooter />
    </div>
  );
}
