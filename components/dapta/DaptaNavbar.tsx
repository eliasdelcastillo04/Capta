'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Bot,
  ChevronDown,
  PhoneCall,
  MessageSquare,
  Sparkles,
  Workflow,
  Radio,
  Layers,
  ArrowRight,
  Menu,
  X,
  GraduationCap,
  Building2,
  Scale,
  Home,
  CheckCircle2,
  Users,
  Briefcase,
  Megaphone,
  CreditCard,
  HeartHandshake,
} from 'lucide-react';

export function DaptaNavbar() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState<'es' | 'en'>('es');

  return (
    <>
      {/* Top Announcement Bar - Real & Honest */}
      <div className="relative z-50 border-b border-blue-500/20 bg-gradient-to-r from-blue-950 via-slate-950 to-indigo-950 px-4 py-2 text-center text-xs text-slate-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 text-[11px] sm:text-xs">
          <div className="hidden lg:flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="font-mono font-medium text-emerald-400">FASE BETA PARA PYMES:</span>
            <span>Acompañamiento 1-1 en la configuración de tu primer agente de IA</span>
          </div>

          <div className="flex items-center gap-3 mx-auto lg:mx-0 font-medium">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 font-semibold text-blue-400 hover:text-blue-300 transition-colors"
            >
              <span>Hablar con los Fundadores</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
            <span className="text-slate-600">|</span>
            <Link
              href="/pricing"
              className="font-mono text-emerald-400 hover:underline"
            >
              Probar Gratis sin Tarjeta →
            </Link>
          </div>

          {/* Language Switcher */}
          <div className="hidden sm:flex items-center gap-2 text-[11px] font-mono">
            <button
              onClick={() => setLang('es')}
              className={`rounded px-1.5 py-0.5 ${lang === 'es' ? 'bg-blue-600 text-white font-bold' : 'text-slate-400 hover:text-white'}`}
            >
              ES
            </button>
            <span className="text-slate-600">/</span>
            <button
              onClick={() => setLang('en')}
              className={`rounded px-1.5 py-0.5 ${lang === 'en' ? 'bg-blue-600 text-white font-bold' : 'text-slate-400 hover:text-white'}`}
            >
              EN
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#090a0f]/85 px-6 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 text-white shadow-md shadow-blue-500/25 transition-transform group-hover:scale-105">
                <Bot className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-extrabold tracking-tight text-white">
                  Capta <span className="font-serif italic font-normal text-blue-400">AI</span>
                </span>
                <span className="font-mono text-[9px] text-slate-400 -mt-1 uppercase tracking-widest">
                  Automatización PyME
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 text-sm font-medium text-slate-300">
            {/* 1. PRODUCT DROPDOWN */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('product')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1.5 rounded-lg px-3 py-2 hover:bg-white/[0.05] hover:text-white transition-colors">
                <span>Producto</span>
                <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${activeDropdown === 'product' ? 'rotate-180 text-blue-400' : 'text-slate-500'}`} />
              </button>

              {activeDropdown === 'product' && (
                <div className="absolute left-0 top-full w-[650px] rounded-2xl border border-white/[0.1] bg-slate-950/95 p-6 shadow-2xl backdrop-blur-2xl animate-scale-in grid grid-cols-12 gap-6">
                  {/* Channels */}
                  <div className="col-span-6 space-y-3">
                    <div className="font-mono text-xs font-bold uppercase tracking-wider text-blue-400 flex items-center gap-2">
                      <MessageSquare className="h-3.5 w-3.5" />
                      <span>Canales de Captura</span>
                    </div>
                    <ul className="space-y-2 text-xs">
                      <li>
                        <Link href="/whatsapp-ai-agents" className="block rounded-lg p-2 hover:bg-white/[0.05] transition-colors">
                          <div className="font-semibold text-white">Agente para WhatsApp</div>
                          <div className="text-[11px] text-slate-400">Atención y calificación de prospectos 24/7</div>
                        </Link>
                      </li>
                      <li>
                        <Link href="/ai-voice-agent" className="block rounded-lg p-2 hover:bg-white/[0.05] transition-colors">
                          <div className="font-semibold text-white">Agente de Voz & Llamadas</div>
                          <div className="text-[11px] text-slate-400">Atiende llamadas entrantes y agenda citas</div>
                        </Link>
                      </li>
                      <li>
                        <Link href="/#widget-demo" className="block rounded-lg p-2 hover:bg-white/[0.05] transition-colors">
                          <div className="font-semibold text-white">Chat Widget Web</div>
                          <div className="text-[11px] text-slate-400">Incrustable en tu landing page en 1 minuto</div>
                        </Link>
                      </li>
                    </ul>
                  </div>

                  {/* Backend & CRM */}
                  <div className="col-span-6 rounded-xl bg-gradient-to-br from-blue-950/60 to-indigo-950/60 p-4 border border-blue-500/20 flex flex-col justify-between">
                    <div>
                      <span className="rounded bg-blue-500/20 px-2 py-0.5 font-mono text-[10px] text-blue-300">
                        NUESTRA PROMESA PYME
                      </span>
                      <p className="mt-3 text-xs italic text-slate-200 leading-relaxed font-serif">
                        &quot;Diseñado para negocios que no tienen tiempo que perder: cada lead que entra a tu web o WhatsApp se responde en segundos y se guarda en tu CRM.&quot;
                      </p>
                    </div>
                    <div className="mt-3 border-t border-white/[0.08] pt-2 text-[11px] text-slate-400">
                      <span className="font-semibold text-white">Soporte Humano Directo</span> • Fundadores
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 2. SOLUTIONS DROPDOWN */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('solutions')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1.5 rounded-lg px-3 py-2 hover:bg-white/[0.05] hover:text-white transition-colors">
                <span>Soluciones</span>
                <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${activeDropdown === 'solutions' ? 'rotate-180 text-blue-400' : 'text-slate-500'}`} />
              </button>

              {activeDropdown === 'solutions' && (
                <div className="absolute left-0 top-full w-[600px] rounded-2xl border border-white/[0.1] bg-slate-950/95 p-6 shadow-2xl backdrop-blur-2xl animate-scale-in grid grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-400">
                      Por Tipo de Negocio
                    </div>
                    <ul className="space-y-2 text-xs">
                      <li>
                        <Link href="/solutions?tab=home" className="block p-1.5 rounded hover:bg-white/[0.05] text-slate-300 hover:text-white">
                          <span className="font-semibold text-white">Servicios & Reparaciones:</span> Agenda visitas técnicas
                        </Link>
                      </li>
                      <li>
                        <Link href="/solutions?tab=realestate" className="block p-1.5 rounded hover:bg-white/[0.05] text-slate-300 hover:text-white">
                          <span className="font-semibold text-white">Inmobiliarias:</span> Cualifica presupuesto de compra
                        </Link>
                      </li>
                      <li>
                        <Link href="/solutions?tab=legal" className="block p-1.5 rounded hover:bg-white/[0.05] text-slate-300 hover:text-white">
                          <span className="font-semibold text-white">Consultorios & Abogados:</span> Intake y citas
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <div className="font-mono text-xs font-bold uppercase tracking-wider text-purple-400">
                      Por Necesidad
                    </div>
                    <ul className="space-y-2 text-xs">
                      <li>
                        <Link href="/solutions?tab=sales" className="block p-1.5 rounded hover:bg-white/[0.05] text-slate-300 hover:text-white">
                          <span className="font-semibold text-white">No perder llamadas fuera de hora:</span> Atención 24/7
                        </Link>
                      </li>
                      <li>
                        <Link href="/solutions?tab=ops" className="block p-1.5 rounded hover:bg-white/[0.05] text-slate-300 hover:text-white">
                          <span className="font-semibold text-white">Organizar prospectos:</span> Tablero Kanban automático
                        </Link>
                      </li>
                      <li>
                        <Link href="/solutions?tab=marketing" className="block p-1.5 rounded hover:bg-white/[0.05] text-slate-300 hover:text-white">
                          <span className="font-semibold text-white">Nutrir pauta de Facebook/Google:</span> Retorno rápido
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* Direct Links */}
            <Link href="/customers" className="rounded-lg px-3 py-2 hover:bg-white/[0.05] hover:text-white transition-colors">
              Casos Reales
            </Link>

            <Link href="/pricing" className="rounded-lg px-3 py-2 hover:bg-white/[0.05] hover:text-white transition-colors">
              Precios PyME
            </Link>

            <Link href="/integrations" className="rounded-lg px-3 py-2 hover:bg-white/[0.05] hover:text-white transition-colors">
              Integraciones
            </Link>
          </nav>

          {/* Right Action CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/login"
              className="rounded-xl border border-white/10 bg-slate-900/80 px-4 py-2 text-xs font-semibold text-slate-200 backdrop-blur-md transition-colors hover:border-blue-500/40 hover:bg-slate-800 hover:text-white"
            >
              Iniciar Sesión
            </Link>

            <Link
              href="/dashboard"
              className="relative inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-blue-600/30 transition-all duration-200 hover:from-blue-500 hover:to-indigo-500"
            >
              <span>Ver Dashboard Demo</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden rounded-lg p-2 text-slate-400 hover:text-white hover:bg-slate-800"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-white/[0.08] bg-[#090a0f] py-4 px-6 space-y-4 animate-fade-in">
            <nav className="flex flex-col space-y-2 text-sm font-medium">
              <Link
                href="/whatsapp-ai-agents"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between py-2 text-slate-200 border-b border-white/[0.05]"
              >
                <span>Agente para WhatsApp</span>
                <MessageSquare className="h-4 w-4 text-emerald-400" />
              </Link>
              <Link
                href="/ai-voice-agent"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between py-2 text-slate-200 border-b border-white/[0.05]"
              >
                <span>Agente de Voz & Llamadas</span>
                <PhoneCall className="h-4 w-4 text-blue-400" />
              </Link>
              <Link
                href="/solutions"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between py-2 text-slate-200 border-b border-white/[0.05]"
              >
                <span>Soluciones para PyMEs</span>
                <Building2 className="h-4 w-4 text-purple-400" />
              </Link>
              <Link
                href="/pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between py-2 text-slate-200 border-b border-white/[0.05]"
              >
                <span>Precios Accesibles</span>
                <CreditCard className="h-4 w-4 text-blue-400" />
              </Link>
              <Link
                href="/customers"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between py-2 text-slate-200 border-b border-white/[0.05]"
              >
                <span>Casos de Uso Reales</span>
                <CheckCircle2 className="h-4 w-4 text-teal-400" />
              </Link>
            </nav>

            <div className="flex flex-col gap-2 pt-2">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center rounded-xl border border-white/10 bg-slate-900 py-2.5 text-xs font-semibold text-white"
              >
                Iniciar Sesión
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center rounded-xl bg-blue-600 py-2.5 text-xs font-semibold text-white"
              >
                Hablar con los Fundadores
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
