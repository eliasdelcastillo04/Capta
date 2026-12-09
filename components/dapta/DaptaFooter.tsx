'use client';

import React from 'react';
import Link from 'next/link';
import {
  Bot,
  ArrowUpRight,
  PhoneCall,
  MessageSquare,
  ShieldCheck,
  HeartHandshake,
} from 'lucide-react';

export function DaptaFooter() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#06080d] text-slate-400 text-xs">
      {/* Top Pre-Footer Callout */}
      <div className="border-b border-white/[0.06] bg-slate-950/60 px-6 py-12">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs text-emerald-400 uppercase tracking-wider">
              <HeartHandshake className="h-4 w-4" />
              <span>Acompañamiento Personalizado para tu Negocio</span>
            </div>
            <h3 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
              Configura tu primer agente con nosotros en 15 minutos.
            </h3>
            <p className="mt-1 text-slate-400">
              Sin contratos forzosos. Prueba gratis con 2,000 créditos y atención directa de los fundadores.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-xs font-semibold text-white shadow-xl shadow-blue-600/30 hover:from-blue-500 hover:to-indigo-500 transition-all"
            >
              Probar Gratis
            </Link>
            <Link
              href="/contact"
              className="rounded-xl border border-white/10 bg-slate-900 px-6 py-3 text-xs font-semibold text-slate-200 hover:bg-slate-800 transition-all"
            >
              Hablar con los Fundadores
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Links Columns */}
      <div className="mx-auto max-w-7xl px-6 py-16 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10">
        {/* Brand Col */}
        <div className="col-span-2 md:col-span-4 lg:col-span-1 space-y-4">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white font-bold">
              <Bot className="h-5 w-5" />
            </div>
            <span className="text-lg font-extrabold tracking-tight text-white">
              Capta <span className="font-serif italic font-normal text-blue-400">AI</span>
            </span>
          </Link>
          <p className="text-slate-400 leading-relaxed text-xs">
            Software de agentes de IA y CRM diseñado específicamente para que negocios locales y PyMEs no pierdan oportunidades de venta.
          </p>
          <div className="flex items-center gap-2 font-mono text-[11px] text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Infraestructura Segura con Supabase RLS</span>
          </div>
        </div>

        {/* Product Col */}
        <div className="space-y-3">
          <h4 className="font-mono font-bold uppercase text-white tracking-wider text-xs">Producto</h4>
          <ul className="space-y-2">
            <li><Link href="/whatsapp-ai-agents" className="hover:text-white transition-colors">Agente de WhatsApp</Link></li>
            <li><Link href="/ai-voice-agent" className="hover:text-white transition-colors">Agente de Voz & Llamadas</Link></li>
            <li><Link href="/#widget-demo" className="hover:text-white transition-colors">Chat Widget Web</Link></li>
            <li><Link href="/dashboard" className="hover:text-white transition-colors">Mini-CRM Kanban</Link></li>
            <li><Link href="/integrations" className="hover:text-white transition-colors">Integraciones</Link></li>
          </ul>
        </div>

        {/* Solutions Col */}
        <div className="space-y-3">
          <h4 className="font-mono font-bold uppercase text-white tracking-wider text-xs">Soluciones</h4>
          <ul className="space-y-2">
            <li><Link href="/solutions?tab=home" className="hover:text-white transition-colors">Servicios del Hogar</Link></li>
            <li><Link href="/solutions?tab=realestate" className="hover:text-white transition-colors">Inmobiliarias</Link></li>
            <li><Link href="/solutions?tab=legal" className="hover:text-white transition-colors">Consultorios & Abogados</Link></li>
            <li><Link href="/solutions?tab=sales" className="hover:text-white transition-colors">Prospección 24/7</Link></li>
            <li><Link href="/solutions?tab=ops" className="hover:text-white transition-colors">Automatización de CRM</Link></li>
          </ul>
        </div>

        {/* Resources Col */}
        <div className="space-y-3">
          <h4 className="font-mono font-bold uppercase text-white tracking-wider text-xs">Recursos</h4>
          <ul className="space-y-2">
            <li><Link href="/pricing" className="hover:text-white transition-colors">Precios Claros</Link></li>
            <li><Link href="/customers" className="hover:text-white transition-colors">Casos de Uso</Link></li>
            <li><Link href="/integrations" className="hover:text-white transition-colors">Herramientas Conectadas</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Contacto Directo</Link></li>
          </ul>
        </div>

        {/* Platform & Account Col */}
        <div className="space-y-3">
          <h4 className="font-mono font-bold uppercase text-white tracking-wider text-xs">Acceso</h4>
          <ul className="space-y-2">
            <li><Link href="/login" className="hover:text-white transition-colors">Iniciar Sesión</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Solicitar Acceso</Link></li>
            <li><Link href="/dashboard" className="hover:text-white transition-colors">Panel de Control</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom Sub-Footer */}
      <div className="border-t border-white/[0.08] px-6 py-8">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-slate-500">
          <div>
            © {new Date().getFullYear()} Capta AI. Creado con dedicación para impulsar pequeñas y medianas empresas.
          </div>

          <div className="flex items-center gap-6">
            <Link href="/contact" className="hover:text-slate-300 transition-colors">Privacidad</Link>
            <Link href="/contact" className="hover:text-slate-300 transition-colors">Términos</Link>
            <Link href="/contact" className="hover:text-slate-300 transition-colors">Soporte</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
