'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card3DTilt } from '@/components/ui/Card3DTilt';
import {
  PhoneCall,
  Megaphone,
  RefreshCw,
  Headphones,
  Compass,
  UserCheck,
  CreditCard,
  PlusCircle,
  Check,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface AgentRole {
  id: string;
  title: string;
  badge: string;
  icon: any;
  color: string;
  responsibilities: string[];
}

const ROLES: AgentRole[] = [
  {
    id: 'inbound-sales',
    title: 'Inbound Sales Agent',
    badge: 'VOZ & TEXTO 24/7',
    icon: PhoneCall,
    color: 'from-blue-600 to-indigo-600',
    responsibilities: [
      'Atiende cada llamada en < 1s',
      'Proporciona información de catálogo',
      'Agenda citas en calendario',
      'Actualiza automáticamente tu CRM',
    ],
  },
  {
    id: 'outbound-sdr',
    title: 'Outbound SDR Proactivo',
    badge: 'PROSPECCIÓN ACTIVA',
    icon: Megaphone,
    color: 'from-indigo-600 to-purple-600',
    responsibilities: [
      'Llama a listas de prospectos',
      'Pitch persuasivo y cualificación',
      'Filtra tomadores de decisión',
      'Transfiere en vivo llamadas calientes',
    ],
  },
  {
    id: 'follow-up',
    title: 'Follow-Up & Nutrición',
    badge: 'RE-ENGAGEMENT',
    icon: RefreshCw,
    color: 'from-purple-600 to-pink-600',
    responsibilities: [
      'Envía seguimientos por WhatsApp/SMS',
      'Nutre prospectos indecisos',
      'Reactiva leads fríos o dormidos',
      'Sincroniza notas en tiempo real',
    ],
  },
  {
    id: 'customer-support',
    title: 'Customer Support 24/7',
    badge: 'SOPORTE TÉCNICO',
    icon: Headphones,
    color: 'from-emerald-600 to-teal-600',
    responsibilities: [
      'Resuelve dudas y FAQs al instante',
      'Diagnostica incidencias técnicas',
      'Escala tickets complejos a humanos',
      'Mide satisfacción CSAT en vivo',
    ],
  },
  {
    id: 'onboarding-guide',
    title: 'Guía de Onboarding',
    badge: 'ADOPCIÓN DE PRODUCTO',
    icon: Compass,
    color: 'from-teal-600 to-cyan-600',
    responsibilities: [
      'Acompaña el primer uso del cliente',
      'Aumenta la tasa de retención',
      'Envía encuestas de progreso',
      'Notifica alertas de abandono',
    ],
  },
  {
    id: 'hr-screener',
    title: 'HR & Candidate Screener',
    badge: 'RECLUTAMIENTO',
    icon: UserCheck,
    color: 'from-amber-600 to-orange-600',
    responsibilities: [
      'Entrevista preliminar telefónica',
      'Aplica preguntas estructuradas',
      'Filtra talento según competencias',
      'Actualiza el ATS de contratación',
    ],
  },
  {
    id: 'debt-collector',
    title: 'Gestor de Cobranzas Amable',
    badge: 'RECUPERACIÓN DE CARTERA',
    icon: CreditCard,
    color: 'from-rose-600 to-red-600',
    responsibilities: [
      'Llama para recordar vencimientos',
      'Negocia planes de pago y cuotas',
      'Envía links de pago seguros por SMS',
      'Actualiza estado contable al instante',
    ],
  },
  {
    id: 'custom-employee',
    title: 'Empleado de IA 100% Personalizado',
    badge: 'SIN CÓDIGO (NO-CODE)',
    icon: PlusCircle,
    color: 'from-blue-600 via-indigo-600 to-emerald-600',
    responsibilities: [
      'Diseña tu agente describiendo tu rol',
      'Conecta APIs y bases de conocimiento',
      'Entrénalo con tus manuales de venta',
      'Listo para desplegar en 2 minutos',
    ],
  },
];

export function AiTeamGrid() {
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);

  return (
    <div className="space-y-12">
      <div className="text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-3 py-1 font-mono text-xs text-blue-400 border border-blue-500/20">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Equipos Autónomos Multi-Especialidad</span>
        </div>
        <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-5xl tracking-tight">
          Construye tu{' '}
          <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">
            Dream Team de IA
          </span>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-slate-300 leading-relaxed">
          Cada agente cuenta con su propia especialidad, memoria contextual, voz personalizada y conexión bidireccional a tus herramientas operativas.
        </p>
      </div>

      <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {ROLES.map((role) => {
          const Icon = role.icon;
          const isSelected = selectedAgent === role.id;

          return (
            <Card3DTilt
              key={role.id}
              maxTilt={10}
              depth={20}
              className={`flex flex-col justify-between transition-all ${
                isSelected
                  ? 'border-blue-500 bg-slate-900 shadow-2xl shadow-blue-500/20'
                  : 'border-white/[0.08] bg-slate-950/60'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${role.color} text-white shadow-lg`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                    {role.badge}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-bold text-white">{role.title}</h3>

                <ul className="mt-4 space-y-2 text-xs text-slate-300">
                  {role.responsibilities.map((resp, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400 mt-0.5" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.08]">
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 hover:bg-blue-600 py-2.5 text-xs font-semibold text-white border border-white/[0.08] hover:border-blue-500 transition-colors"
                >
                  <span>Contratar Agente</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Card3DTilt>
          );
        })}
      </div>
    </div>
  );
}
