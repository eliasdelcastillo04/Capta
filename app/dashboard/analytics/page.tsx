'use client';

import React, { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  Download,
  Printer,
  Calendar,
  DollarSign,
  Users,
  Flame,
  Clock,
  Sparkles,
  ArrowUpRight,
  MessageCircle,
  Globe,
  Phone,
  CheckCircle2,
  FileSpreadsheet,
} from 'lucide-react';

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d');
  const [downloading, setDownloading] = useState(false);

  // Datos simulados según el período
  const metrics = {
    '7d': {
      visitors: '2,840',
      captured: '312',
      qualified: '148',
      demos: '42',
      won: '14',
      conversionRate: '47.4%',
      avgResponseTime: '1.1s',
      pipelineValue: '$28,400',
      hoursSaved: '46 hrs',
      channels: {
        whatsapp: { count: 182, rate: '58.3%', revenue: '$16,500' },
        web: { count: 98, rate: '41.2%', revenue: '$8,900' },
        voice: { count: 32, rate: '35.0%', revenue: '$3,000' },
      },
    },
    '30d': {
      visitors: '11,450',
      captured: '1,280',
      qualified: '614',
      demos: '184',
      won: '62',
      conversionRate: '48.0%',
      avgResponseTime: '1.2s',
      pipelineValue: '$118,500',
      hoursSaved: '186 hrs',
      channels: {
        whatsapp: { count: 742, rate: '56.8%', revenue: '$68,400' },
        web: { count: 418, rate: '43.1%', revenue: '$37,100' },
        voice: { count: 120, rate: '36.6%', revenue: '$13,000' },
      },
    },
    '90d': {
      visitors: '34,200',
      captured: '3,790',
      qualified: '1,820',
      demos: '540',
      won: '186',
      conversionRate: '48.0%',
      avgResponseTime: '1.2s',
      pipelineValue: '$345,000',
      hoursSaved: '558 hrs',
      channels: {
        whatsapp: { count: 2190, rate: '57.1%', revenue: '$198,000' },
        web: { count: 1240, rate: '42.5%', revenue: '$110,000' },
        voice: { count: 360, rate: '37.2%', revenue: '$37,000' },
      },
    },
  }[timeRange];

  const handleExportCSV = () => {
    setDownloading(true);
    
    // Filas estructuradas
    const periodLabel = timeRange === '7d' ? 'Últimos 7 días' : timeRange === '30d' ? 'Últimos 30 días' : 'Último Trimestre';
    const rows = [
      ['REPORTE EJECUTIVO DE RENDIMIENTO IA & ROI - LEADAI CRM'],
      ['Período Analizado', periodLabel],
      ['Fecha de Emisión', new Date().toLocaleString()],
      [''],
      ['MÉTRICAS CLAVE DE IMPACTO', 'VALOR'],
      ['Visitantes y Mensajes Recibidos', metrics.visitors],
      ['Conversaciones Iniciadas', metrics.captured],
      ['Leads Calificados por Criterio IA', metrics.qualified],
      ['Demos Agendadas con Ventas', metrics.demos],
      ['Clientes Cerrados / Ganados (Won)', metrics.won],
      ['Tasa de Calificación Comercial', metrics.conversionRate],
      ['Tiempo Promedio de Respuesta de la IA', metrics.avgResponseTime],
      ['Valor Estimado del Pipeline Proyectado', `${metrics.pipelineValue} USD`],
      ['Horas Hombre de SDR Ahorradas', metrics.hoursSaved],
      [''],
      ['DESGLOSE COMPARATIVO POR CANAL DE ADQUISICIÓN'],
      ['Canal', 'Leads Capturados', 'Tasa de Conversión', 'Pipeline Generado'],
      ['WhatsApp Business Cloud API', metrics.channels.whatsapp.count, metrics.channels.whatsapp.rate, `${metrics.channels.whatsapp.revenue} USD`],
      ['Web Chatbot Widget', metrics.channels.web.count, metrics.channels.web.rate, `${metrics.channels.web.revenue} USD`],
      ['AI Voice Agent (Llamadas)', metrics.channels.voice.count, metrics.channels.voice.rate, `${metrics.channels.voice.revenue} USD`],
    ];

    const csvContent = '\uFEFF' + rows.map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')).join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `reporte_ejecutivo_leadai_${timeRange}_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setTimeout(() => setDownloading(false), 800);
  };

  const handlePrintReport = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header & Export Actions */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2.5">
            Analíticas & Reportes Ejecutivos
            <span className="rounded-full bg-primary/10 border border-primary/20 px-2.5 py-0.5 text-xs font-bold text-primary">
              ROI Dashboard
            </span>
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground mt-0.5">
            Monitorea el retorno de inversión, tasa de conversión por canal y descarga resúmenes ejecutivos para tu directorio.
          </p>
        </div>

        {/* Filtros de Tiempo y Botones de Exportación */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Selector de Rango */}
          <div className="flex items-center rounded-xl border border-border/80 bg-card p-1 text-xs dark:bg-zinc-900">
            {(['7d', '30d', '90d'] as const).map((r) => (
              <button
                key={r}
                onClick={() => setTimeRange(r)}
                className={`rounded-lg px-2.5 py-1 font-bold transition-all ${
                  timeRange === r
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {r === '7d' ? '7 Días' : r === '30d' ? '30 Días' : '3 Meses'}
              </button>
            ))}
          </div>

          {/* Botón Descargar CSV */}
          <button
            onClick={handleExportCSV}
            disabled={downloading}
            className="flex items-center gap-1.5 rounded-xl border border-border/80 bg-card px-3.5 py-2 text-xs font-bold text-foreground hover:bg-muted transition-colors dark:bg-zinc-900 shadow-sm"
            title="Descargar reporte en formato CSV / Excel"
          >
            <FileSpreadsheet className="h-3.5 w-3.5 text-emerald-500" />
            <span>{downloading ? 'Generando...' : 'Descargar CSV'}</span>
          </button>

          {/* Botón Imprimir / PDF */}
          <button
            onClick={handlePrintReport}
            className="flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-bold text-primary-foreground shadow-md hover:opacity-90 transition-opacity"
            title="Imprimir o guardar en PDF"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Imprimir / PDF</span>
          </button>
        </div>
      </div>

      {/* 4 KPIs de Alto Impacto */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* KPI 1: Pipeline Generado */}
        <div className="rounded-2xl border border-border/80 bg-card p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/70">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Valor del Pipeline</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
              <DollarSign className="h-4 w-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-foreground mt-2">{metrics.pipelineValue} <span className="text-xs font-medium text-muted-foreground">USD</span></p>
          <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold mt-1 flex items-center gap-1">
            <TrendingUp className="h-3 w-3" /> +28.4% vs período anterior
          </p>
        </div>

        {/* KPI 2: Tasa de Cualificación */}
        <div className="rounded-2xl border border-border/80 bg-card p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/70">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Tasa de Cualificación</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Flame className="h-4 w-4 text-orange-500" />
            </div>
          </div>
          <p className="text-2xl font-black text-foreground mt-2">{metrics.conversionRate}</p>
          <p className="text-[11px] text-muted-foreground font-medium mt-1">
            {metrics.qualified} de {metrics.captured} prospectos calificados
          </p>
        </div>

        {/* KPI 3: Tiempo Medio de Respuesta */}
        <div className="rounded-2xl border border-border/80 bg-card p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/70">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Tiempo de Respuesta</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
              <Clock className="h-4 w-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-foreground mt-2">{metrics.avgResponseTime}</p>
          <p className="text-[11px] text-blue-600 dark:text-blue-400 font-semibold mt-1 flex items-center gap-1">
            <Sparkles className="h-3 w-3" /> 99.4% más rápido que un humano
          </p>
        </div>

        {/* KPI 4: Horas de SDR Ahorradas */}
        <div className="rounded-2xl border border-border/80 bg-card p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/70">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Horas SDR Ahorradas</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500">
              <Users className="h-4 w-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-foreground mt-2">{metrics.hoursSaved}</p>
          <p className="text-[11px] text-purple-600 dark:text-purple-400 font-semibold mt-1">
            Equivalente a ~$3,200 USD en sueldos
          </p>
        </div>

      </div>

      {/* Embudo de Conversión (Funnel) y Rendimiento por Canal */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Embudo Comercial (7 cols) */}
        <div className="lg:col-span-7 rounded-2xl border border-border/80 bg-card p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/70 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-primary" /> Embudo de Conversión de Prospectos (Funnel)
            </h3>
            <span className="text-[11px] text-muted-foreground font-semibold">100% Automatizado por IA</span>
          </div>

          <div className="space-y-3 pt-2">
            {[
              { stage: '1. Visitantes & Mensajes Recibidos', count: metrics.visitors, percent: 100, color: 'bg-primary' },
              { stage: '2. Conversaciones Iniciadas', count: metrics.captured, percent: 75, color: 'bg-indigo-500' },
              { stage: '3. Leads Calificados por Criterio', count: metrics.qualified, percent: 48, color: 'bg-emerald-500' },
              { stage: '4. Demos Agendadas con Ventas', count: metrics.demos, percent: 24, color: 'bg-amber-500' },
              { stage: '5. Clientes Ganados / Cerrados', count: metrics.won, percent: 12, color: 'bg-emerald-600' },
            ].map((step, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-foreground">{step.stage}</span>
                  <span className="font-bold text-foreground font-mono">{step.count} ({step.percent}%)</span>
                </div>
                <div className="h-3 w-full rounded-full bg-muted/40 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${step.color} transition-all duration-700`}
                    style={{ width: `${step.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desglose de Rendimiento por Canal (5 cols) */}
        <div className="lg:col-span-5 rounded-2xl border border-border/80 bg-card p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/70 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
            Rendimiento por Canal de Adquisición
          </h3>

          <div className="space-y-3">
            {/* WhatsApp */}
            <div className="rounded-xl border border-border/80 bg-background/70 p-3.5 space-y-2 dark:bg-zinc-900/60">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-500">
                    <MessageCircle className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground">WhatsApp Cloud</p>
                    <p className="text-[10px] text-muted-foreground">{metrics.channels.whatsapp.count} leads capturados</p>
                  </div>
                </div>
                <span className="text-xs font-black text-emerald-600 dark:text-emerald-400">
                  {metrics.channels.whatsapp.revenue}
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-1 border-t border-border/60">
                <span>Tasa de Conversión:</span>
                <span className="font-bold text-foreground">{metrics.channels.whatsapp.rate}</span>
              </div>
            </div>

            {/* Web Widget */}
            <div className="rounded-xl border border-border/80 bg-background/70 p-3.5 space-y-2 dark:bg-zinc-900/60">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/10 text-blue-500">
                    <Globe className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground">Web Chatbot</p>
                    <p className="text-[10px] text-muted-foreground">{metrics.channels.web.count} leads capturados</p>
                  </div>
                </div>
                <span className="text-xs font-black text-blue-600 dark:text-blue-400">
                  {metrics.channels.web.revenue}
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-1 border-t border-border/60">
                <span>Tasa de Conversión:</span>
                <span className="font-bold text-foreground">{metrics.channels.web.rate}</span>
              </div>
            </div>

            {/* Voice Agent */}
            <div className="rounded-xl border border-border/80 bg-background/70 p-3.5 space-y-2 dark:bg-zinc-900/60">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-500/10 text-purple-500">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground">AI Voice Agent</p>
                    <p className="text-[10px] text-muted-foreground">{metrics.channels.voice.count} llamadas realizadas</p>
                  </div>
                </div>
                <span className="text-xs font-black text-purple-600 dark:text-purple-400">
                  {metrics.channels.voice.revenue}
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-1 border-t border-border/60">
                <span>Tasa de Conversión:</span>
                <span className="font-bold text-foreground">{metrics.channels.voice.rate}</span>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Resumen Ejecutivo de Auditoría */}
      <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/70">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-foreground flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-500" /> Resumen Ejecutivo para Directorio (Auditoría)
          </h3>
          <span className="text-[10px] font-mono text-muted-foreground">Generado: {new Date().toLocaleDateString()}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="rounded-xl bg-muted/30 p-3.5 space-y-1 dark:bg-zinc-900/50">
            <p className="font-bold text-foreground">🎯 Objetivo de Cualificación</p>
            <p className="text-muted-foreground text-[11px] leading-relaxed">
              El 94% de los prospectos calificados cumplieron con el criterio de presupuesto mínimo de $1,500 USD/mes.
            </p>
          </div>

          <div className="rounded-xl bg-muted/30 p-3.5 space-y-1 dark:bg-zinc-900/50">
            <p className="font-bold text-foreground">⚡ Ahorro de Costo Operativo</p>
            <p className="text-muted-foreground text-[11px] leading-relaxed">
              Reducción del 73% en el costo por lead calificado en comparación con agencias de prospección externa.
            </p>
          </div>

          <div className="rounded-xl bg-muted/30 p-3.5 space-y-1 dark:bg-zinc-900/50">
            <p className="font-bold text-foreground">📈 Canal con Mayor ROI</p>
            <p className="text-muted-foreground text-[11px] leading-relaxed">
              WhatsApp Cloud API genera el 57.8% del valor total del pipeline con la menor tasa de abandono (4.2%).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
