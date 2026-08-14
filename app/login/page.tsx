import React, { Suspense } from 'react';
import { AuthForm } from '@/components/auth/AuthForm';
import Link from 'next/link';
import { ArrowLeft, Bot, ShieldCheck, Zap, CheckCircle2, Sparkles } from 'lucide-react';

export default function LoginPage() {
  return (
    <div className="relative min-h-screen flex flex-col lg:flex-row bg-background">
      {/* Back button */}
      <div className="absolute top-6 left-6 z-20">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-xl border border-border/80 bg-card/80 px-3.5 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur hover:text-foreground hover:bg-accent transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Volver al inicio</span>
        </Link>
      </div>

      {/* Left side showcase (Desktop only) */}
      <div className="hidden lg:flex flex-1 flex-col justify-between p-12 bg-gradient-to-br from-blue-950/40 via-background to-zinc-950/60 border-r border-border/60 relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-blue-600/10 blur-[100px]" />

        <div className="pt-12">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg">
              <Bot className="h-6 w-6" />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-foreground">LeadAI B2B</span>
          </div>

          <h1 className="mt-12 text-4xl font-extrabold tracking-tight text-foreground leading-[1.2]">
            Transforma visitas anónimas en <span className="text-primary">leads calificados</span> al instante.
          </h1>

          <p className="mt-4 text-base text-muted-foreground max-w-md leading-relaxed">
            Nuestra IA actúa como tu SDR de guardia 24/7, recopilando nombre, teléfono y presupuesto antes de sincronizar el prospecto en tu Mini-CRM con seguridad Supabase RLS.
          </p>

          <div className="mt-8 space-y-3.5 max-w-md">
            {[
              'Agente SDR con streaming de alta velocidad y calificación autónoma',
              'Aislamiento estricto de datos con Row Level Security (RLS) en Supabase',
              'Tablero Kanban con Drag & Drop reactivo y actualización en tiempo real',
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-xs font-medium text-foreground/90">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial Box */}
        <div className="rounded-2xl border border-border/80 bg-card/60 p-5 backdrop-blur shadow-sm dark:bg-zinc-950/60 dark:border-zinc-800">
          <p className="text-xs italic text-muted-foreground leading-relaxed">
            &ldquo;LeadAI aumentó nuestra tasa de contacto comercial en un 340% en el primer mes. El agente califica el presupuesto antes de que el prospecto abandone la página.&rdquo;
          </p>
          <div className="mt-3 flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-500/20 text-blue-400 font-bold text-xs">
              MC
            </div>
            <div>
              <p className="text-xs font-bold text-foreground">Matías Castro</p>
              <p className="text-[10px] text-muted-foreground">Head of Growth • SaaS Solutions</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right side form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <Suspense fallback={<div className="h-96 w-full max-w-md animate-pulse rounded-2xl bg-muted/40" />}>
          <AuthForm />
        </Suspense>
      </div>
    </div>
  );
}
