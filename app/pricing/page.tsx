'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { DaptaNavbar } from '@/components/dapta/DaptaNavbar';
import { DaptaFooter } from '@/components/dapta/DaptaFooter';
import { Card3DTilt } from '@/components/ui/Card3DTilt';
import {
  Check,
  Zap,
  Sparkles,
  HelpCircle,
  ShieldCheck,
  Flame,
  ArrowRight,
  Bot,
  HeartHandshake,
} from 'lucide-react';

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  const plans = [
    {
      name: 'Gratis / Prueba',
      priceMonthly: 0,
      priceAnnual: 0,
      description: 'Ideal para probar la herramienta y ver cómo responde tu primer agente.',
      badge: 'SIN COSTO',
      features: [
        '2,000 Créditos incluidos',
        '1 Agente Web / WhatsApp',
        'Tablero CRM Kanban',
        '1 Usuario',
        'Soporte por Comunidad',
      ],
      cta: 'Probar Gratis',
      href: '/contact',
      highlighted: false,
    },
    {
      name: 'PyME Starter',
      priceMonthly: 29,
      priceAnnual: 24,
      description: 'Para pequeños negocios que quieren dejar de perder mensajes y consultas.',
      badge: 'IDEAL PARA EMPEZAR',
      features: [
        '25,000 Créditos mensuales',
        'Agente de WhatsApp + Chat Web',
        'Integración Google Calendar',
        'Tablero CRM en Tiempo Real',
        'Hasta 3 Usuarios',
        'Soporte por WhatsApp Directo',
      ],
      cta: 'Elegir Starter',
      href: '/contact',
      highlighted: false,
    },
    {
      name: 'PyME Pro 🔥',
      priceMonthly: 79,
      priceAnnual: 65,
      description: 'Con agente de llamadas telefónicas y agendamiento automático de citas.',
      badge: 'MÁS RECOMENDADO',
      features: [
        '100,000 Créditos mensuales',
        'Agente de Voz & Telefonía (Llamadas)',
        'WhatsApp Ilimitado',
        'Sincronización a HubSpot / Google Calendar',
        'Hasta 10 Usuarios',
        'Onboarding 1-1 con los Fundadores',
        'Soporte Prioritario',
      ],
      cta: 'Elegir Pro',
      href: '/contact',
      highlighted: true,
    },
    {
      name: 'Escala / Custom',
      priceMonthly: 199,
      priceAnnual: 160,
      description: 'Para empresas con alto volumen de prospectos y necesidades a la medida.',
      badge: 'CRECIMIENTO',
      features: [
        '300,000 Créditos mensuales',
        'Múltiples números telefónicos de voz',
        'Base de datos Supabase dedicada',
        'Integración con sistemas ERP / CRM propios',
        'Usuarios ilimitados',
        'Canal VIP directo con los fundadores',
      ],
      cta: 'Hablar con Nosotros',
      href: '/contact',
      highlighted: false,
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#090a0f] text-slate-100 selection:bg-blue-500/30 selection:text-blue-200">
      <DaptaNavbar />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16 sm:pb-24">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-3.5 py-1.5 font-mono text-[11px] sm:text-xs text-blue-400 border border-blue-500/20">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Precios Honestos y Transparentes</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Planes Accesibles para{' '}
            <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">
              Hacer Crecer tu PyME
            </span>
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-slate-300">
            Sin costos ocultos ni contratos anuales forzosos. Prueba gratis y escala solo cuando tu negocio lo necesite.
          </p>

          {/* Monthly / Annual Toggle */}
          <div className="pt-4 flex items-center justify-center gap-3 font-mono text-xs">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`rounded-xl px-4 py-2 transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-600/30'
                  : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              Pago Mensual
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`rounded-xl px-4 py-2 transition-all flex items-center gap-1.5 ${
                billingCycle === 'annual'
                  ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-600/30'
                  : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              <span>Pago Anual</span>
              <span className="rounded-md bg-emerald-500/20 px-1.5 py-0.5 text-[10px] text-emerald-300 font-bold">
                -20% AHORRO
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => {
            const price = billingCycle === 'annual' ? plan.priceAnnual : plan.priceMonthly;

            return (
              <Card3DTilt
                key={plan.name}
                maxTilt={8}
                className={`flex flex-col justify-between ${
                  plan.highlighted
                    ? 'border-blue-500/50 bg-slate-900/80 shadow-2xl shadow-blue-500/20'
                    : 'border-white/[0.08] bg-slate-950/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-blue-400 uppercase">
                      {plan.badge}
                    </span>
                    {plan.highlighted && (
                      <span className="rounded-full bg-blue-500/20 px-2 py-0.5 font-mono text-[10px] text-blue-300">
                        RECOMENDADO
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-xl font-bold text-white">{plan.name}</h3>
                  <div className="mt-4 flex items-baseline gap-1 font-mono">
                    <span className="text-4xl font-extrabold text-white">${price}</span>
                    <span className="text-xs text-slate-400">USD / mes</span>
                  </div>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed">{plan.description}</p>

                  <div className="mt-6 border-t border-white/[0.08] pt-6">
                    <div className="font-mono text-[11px] font-bold uppercase text-slate-400 mb-3">
                      Incluye:
                    </div>
                    <ul className="space-y-2.5 text-xs text-slate-300">
                      {plan.features.map((f, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-white/[0.08]">
                  <Link
                    href={plan.href}
                    className={`block w-full text-center rounded-xl py-3 text-xs font-semibold transition-all ${
                      plan.highlighted
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 hover:bg-blue-500'
                        : 'bg-slate-900 text-slate-200 hover:bg-slate-800 hover:text-white border border-white/[0.08]'
                    }`}
                  >
                    {plan.cta}
                  </Link>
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
