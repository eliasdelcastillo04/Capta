'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { DaptaNavbar } from '@/components/dapta/DaptaNavbar';
import { DaptaFooter } from '@/components/dapta/DaptaFooter';
import { Card3DTilt } from '@/components/ui/Card3DTilt';
import {
  PhoneCall,
  Mail,
  Calendar,
  MessageSquare,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Send,
  Clock,
  ShieldCheck,
  HeartHandshake,
} from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessType: 'Servicios / Oficios',
    mainChallenge: 'No alcanzo a responder todas las llamadas o WhatsApps',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="relative min-h-screen bg-[#090a0f] text-slate-100 selection:bg-blue-500/30 selection:text-blue-200">
      <DaptaNavbar />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16 sm:pb-24">
        <div className="grid gap-8 lg:gap-12 lg:grid-cols-12 items-start">
          {/* Left Column: Info & Founder Trust */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-3.5 py-1.5 font-mono text-[11px] sm:text-xs text-blue-400 border border-blue-500/20">
              <HeartHandshake className="h-3.5 w-3.5" />
              <span>Atención Directa de los Fundadores</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Hablemos y Configuremos tu Primer{' '}
              <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">
                Agente de IA
              </span>
            </h1>

            <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
              Estamos en fase de lanzamiento para las primeras PyMEs. Te ayudamos personalmente a conectar tu WhatsApp o teléfono para que veas cómo funciona en tu propio negocio.
            </p>

            {/* Real Honest Guarantees */}
            <div className="space-y-4 pt-4 border-t border-white/[0.08]">
              <div className="flex items-start gap-3 text-xs text-slate-300">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Sesión rápida de 15 minutos sin compromiso ni presiones de venta.</span>
              </div>
              <div className="flex items-start gap-3 text-xs text-slate-300">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>2,000 créditos gratis otorgados para probar de inmediato.</span>
              </div>
              <div className="flex items-start gap-3 text-xs text-slate-300">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Te dejamos el agente configurado y funcionando en la llamada.</span>
              </div>
            </div>

            {/* Direct Channel */}
            <div className="rounded-2xl border border-white/[0.08] bg-slate-900/60 p-6 space-y-3">
              <div className="font-mono text-xs text-slate-400 uppercase font-bold">Contacto Directo</div>
              <div className="flex items-center gap-3 text-xs text-slate-300">
                <Mail className="h-4 w-4 text-blue-400" />
                <span>contacto@capta.ai</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-300">
                <Clock className="h-4 w-4 text-emerald-400" />
                <span>Respondemos en menos de 15 minutos</span>
              </div>
            </div>
          </div>

          {/* Right Column: Grounded Form */}
          <div className="lg:col-span-7">
            <Card3DTilt maxTilt={6} className="border-white/[0.1] bg-slate-950/80 p-8">
              {submitted ? (
                <div className="text-center py-12 space-y-4 animate-fade-in">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 mx-auto">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">¡Recibido con éxito!</h3>
                  <p className="text-xs text-slate-300 max-w-md mx-auto">
                    Te escribiremos por WhatsApp al <b>{formData.phone}</b> o a tu correo <b>{formData.email}</b> en breve para coordinar la llamada y habilitar tus créditos gratis.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 rounded-xl bg-blue-600 px-6 py-2.5 text-xs font-semibold text-white"
                  >
                    Enviar otra consulta
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs font-mono">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-slate-400 mb-1">Tu Nombre *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Ej: Marcelo Rojas"
                        className="w-full rounded-xl border border-white/[0.08] bg-slate-900 px-3.5 py-2.5 text-white placeholder-slate-500 outline-none focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-400 mb-1">Correo Electrónico *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="marcelo@minegocio.com"
                        className="w-full rounded-xl border border-white/[0.08] bg-slate-900 px-3.5 py-2.5 text-white placeholder-slate-500 outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-slate-400 mb-1">Teléfono / WhatsApp *</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+56 9 1234 5678"
                        className="w-full rounded-xl border border-white/[0.08] bg-slate-900 px-3.5 py-2.5 text-white placeholder-slate-500 outline-none focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-400 mb-1">Tipo de Negocio o Rubro</label>
                      <select
                        value={formData.businessType}
                        onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                        className="w-full rounded-xl border border-white/[0.08] bg-slate-900 px-3.5 py-2.5 text-white outline-none focus:border-blue-500"
                      >
                        <option value="Servicios / Oficios">Servicios Técnicos / Hogar (HVAC, Obras, etc.)</option>
                        <option value="Agencia / Consultoría">Agencia de Marketing / Consultoría</option>
                        <option value="Inmobiliaria">Inmobiliaria / Corretaje</option>
                        <option value="Salud / Legal">Salud / Clínica / Abogados</option>
                        <option value="Comercio / E-commerce">Comercio / Tienda</option>
                        <option value="Otro">Otro rubro</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">¿Cuál es tu principal desafío hoy?</label>
                    <input
                      type="text"
                      value={formData.mainChallenge}
                      onChange={(e) => setFormData({ ...formData, mainChallenge: e.target.value })}
                      placeholder="Ej: Pierdo llamadas mientras trabajo o tardo en responder WhatsApp"
                      className="w-full rounded-xl border border-white/[0.08] bg-slate-900 px-3.5 py-2.5 text-white placeholder-slate-500 outline-none focus:border-blue-500"
                    />
                  </div>

                  <div className="pt-4">
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3.5 text-xs font-semibold text-white shadow-xl shadow-blue-600/30 hover:from-blue-500 hover:to-indigo-500 transition-all font-sans"
                    >
                      <Send className="h-4 w-4" />
                      <span>Hablar con los Fundadores & Obtener 2,000 Créditos</span>
                    </button>
                  </div>
                </form>
              )}
            </Card3DTilt>
          </div>
        </div>
      </main>

      <DaptaFooter />
    </div>
  );
}
