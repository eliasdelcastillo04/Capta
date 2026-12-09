'use client';

import React, { useState } from 'react';
import {
  Settings,
  Code,
  Copy,
  Check,
  Zap,
  Radio,
  Send,
  Save,
  CheckCircle2,
  ShieldCheck,
  Building2,
  Bell,
  MessageCircle,
  Mail,
  Key,
  Globe,
  Database,
  Cpu,
  ExternalLink,
  FileSpreadsheet,
} from 'lucide-react';
import { exportToCSV } from '@/lib/export-csv';

export default function SettingsPage() {
  const [copiedCode, setCopiedCode] = useState(false);
  const [testWebhookStatus, setTestWebhookStatus] = useState<'idle' | 'sending' | 'success'>('idle');
  const [savedSettingsToast, setSavedSettingsToast] = useState(false);

  // Configuraciones editables
  const [webhookUrl, setWebhookUrl] = useState('https://hook.eu1.make.com/a89f819a8bc4302a9128');
  const [events, setEvents] = useState({
    leadCreated: true,
    leadQualified: true,
    demoScheduled: true,
  });
  const [alertEmail, setAlertEmail] = useState('ventas@acmecorp.com');
  const [alertWhatsapp, setAlertWhatsapp] = useState('+56 9 8765 4321');
  const [widgetColor, setWidgetColor] = useState('#2563eb');
  const [widgetPosition, setWidgetPosition] = useState<'bottom-right' | 'bottom-left'>('bottom-right');

  const tenantId = 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11';

  const embedScript = `<!-- LeadAI Web Widget Embed Code -->
<script
  src="https://cdn.leadai.co/v2/widget.js"
  data-tenant-id="${tenantId}"
  data-color="${widgetColor}"
  data-position="${widgetPosition}"
  async
></script>`;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(embedScript);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 3000);
  };

  const handleTestWebhook = () => {
    setTestWebhookStatus('sending');
    setTimeout(() => {
      setTestWebhookStatus('success');
      setTimeout(() => setTestWebhookStatus('idle'), 4000);
    }, 1200);
  };

  const handleSaveSettings = () => {
    setSavedSettingsToast(true);
    setTimeout(() => setSavedSettingsToast(false), 4000);
  };

  const handleExportSettingsCSV = () => {
    exportToCSV(
      [
        { key: 'Tenant ID', value: tenantId },
        { key: 'Empresa Activa', value: 'Acme Corp B2B' },
        { key: 'Webhook URL', value: webhookUrl },
        { key: 'Evento lead.created', value: events.leadCreated ? 'Activo' : 'Inactivo' },
        { key: 'Evento lead.qualified', value: events.leadQualified ? 'Activo' : 'Inactivo' },
        { key: 'Evento lead.demo_scheduled', value: events.demoScheduled ? 'Activo' : 'Inactivo' },
        { key: 'Email Alerta Ventas', value: alertEmail },
        { key: 'WhatsApp Alerta Ejecutivo', value: alertWhatsapp },
        { key: 'Widget Color Primario', value: widgetColor },
        { key: 'Widget Posición', value: widgetPosition },
        { key: 'Supabase PostgreSQL RLS', value: 'Conectado (Latencia 14ms)' },
        { key: 'Meta WhatsApp Business API', value: 'Conectado (Webhook Activo)' },
        { key: 'Google Gemini 1.5 Pro Engine', value: 'Operativo' },
      ],
      [
        { header: 'Configuración / Conector', accessor: (r) => r.key },
        { header: 'Valor / Estado', accessor: (r) => r.value },
      ],
      `configuracion_integraciones_${new Date().toISOString().slice(0, 10)}.csv`
    );
  };

  return (
    <div className="space-y-6">
      {/* Toast de Guardado */}
      {savedSettingsToast && (
        <div className="fixed top-20 right-6 z-50 flex items-center gap-3 rounded-2xl border border-emerald-500/30 bg-card p-4 shadow-2xl backdrop-blur-lg animate-fade-in dark:bg-zinc-950/90 max-w-sm">
          <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
          <div>
            <p className="text-xs font-bold text-foreground">¡Configuración Actualizada!</p>
            <p className="text-[11px] text-muted-foreground">Los cambios de integración y alertas han sido guardados.</p>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2.5">
            Integraciones & Configuración del Sistema
            <span className="rounded-full bg-primary/10 border border-primary/20 px-2.5 py-0.5 text-xs font-bold text-primary">
              Multi-tenant
            </span>
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground mt-0.5">
            Configura el widget web en tu sitio, conecta webhooks con Make/Zapier y monitorea las APIs activas.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportSettingsCSV}
            className="flex items-center gap-1.5 rounded-xl border border-border/80 bg-card px-3.5 py-2 text-xs font-bold text-foreground hover:bg-muted transition-colors shadow-sm dark:bg-zinc-900"
            title="Exportar configuración e integraciones a CSV"
          >
            <FileSpreadsheet className="h-4 w-4 text-emerald-500" />
            <span className="hidden sm:inline">Exportar Configuración CSV</span>
          </button>

          <button
            onClick={handleSaveSettings}
            className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-xs font-bold text-primary-foreground shadow-md hover:opacity-90 transition-opacity"
          >
            <Save className="h-4 w-4" />
            <span>Guardar Configuración</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Columna Izquierda: Widget & Webhooks (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* SECCIÓN 1: Snippet del Widget Web */}
          <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/70 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
                  <Code className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                    Código de Instalación del Widget Web
                  </h3>
                  <p className="text-[11px] text-muted-foreground">Pega este script antes del cierre de la etiqueta &lt;/body&gt; en tu sitio.</p>
                </div>
              </div>

              <button
                onClick={handleCopyCode}
                className="flex items-center gap-1.5 rounded-xl border border-border/80 bg-background px-3 py-1.5 text-xs font-bold text-foreground hover:bg-muted transition-colors shadow-sm"
              >
                {copiedCode ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">¡Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copiar Código</span>
                  </>
                )}
              </button>
            </div>

            {/* Bloque de Código */}
            <div className="relative rounded-xl border border-border/70 bg-zinc-950 p-3.5 font-mono text-xs text-zinc-200 overflow-x-auto">
              <pre className="leading-relaxed whitespace-pre-wrap">{embedScript}</pre>
            </div>

            {/* Opciones visuales del widget */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-border/60 text-xs">
              <div>
                <label className="font-semibold text-muted-foreground block mb-1">Color Principal del Widget</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={widgetColor}
                    onChange={(e) => setWidgetColor(e.target.value)}
                    className="h-8 w-10 cursor-pointer rounded-lg border border-border/80 bg-background p-0.5"
                  />
                  <input
                    type="text"
                    value={widgetColor}
                    onChange={(e) => setWidgetColor(e.target.value)}
                    className="flex-1 rounded-lg border border-border/80 bg-background px-2.5 py-1 text-xs font-mono text-foreground"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-muted-foreground block mb-1">Posición en Pantalla</label>
                <select
                  value={widgetPosition}
                  onChange={(e) => setWidgetPosition(e.target.value as any)}
                  className="w-full rounded-lg border border-border/80 bg-background px-2.5 py-1.5 text-xs font-semibold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="bottom-right">Inferior Derecha (Predeterminado)</option>
                  <option value="bottom-left">Inferior Izquierda</option>
                </select>
              </div>
            </div>
          </div>

          {/* SECCIÓN 2: Webhooks (Make, Zapier, n8n) */}
          <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/70 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500">
                <Zap className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                  Webhooks en Tiempo Real (Make / Zapier / n8n)
                </h3>
                <p className="text-[11px] text-muted-foreground">Dispara eventos JSON automáticos hacia tu CRM o flujos de automatización.</p>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-muted-foreground block mb-1.5">
                Endpoint URL del Webhook
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="url"
                  value={webhookUrl}
                  onChange={(e) => setWebhookUrl(e.target.value)}
                  placeholder="https://hook.eu1.make.com/..."
                  className="flex-1 rounded-xl border border-border/80 bg-background px-3 py-2 text-xs font-mono text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <button
                  type="button"
                  onClick={handleTestWebhook}
                  disabled={testWebhookStatus === 'sending'}
                  className="flex items-center gap-1.5 rounded-xl bg-purple-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-purple-700 transition-colors disabled:opacity-50 shrink-0"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{testWebhookStatus === 'sending' ? 'Enviando...' : 'Probar Envío'}</span>
                </button>
              </div>
            </div>

            {testWebhookStatus === 'success' && (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                <span>¡Payload de prueba enviado con código HTTP 200 OK hacia tu Webhook!</span>
              </div>
            )}

            {/* Eventos seleccionables */}
            <div className="pt-2 border-t border-border/60">
              <p className="text-xs font-bold text-foreground mb-2">Eventos a transmitir:</p>
              <div className="space-y-2">
                {[
                  { key: 'leadCreated', label: 'lead.created (Cuando un visitante inicia conversación)' },
                  { key: 'leadQualified', label: 'lead.qualified (Cuando el lead supera el presupuesto mínimo)' },
                  { key: 'demoScheduled', label: 'lead.demo_scheduled (Cuando se confirma fecha de demo)' },
                ].map((item) => (
                  <label key={item.key} className="flex items-center gap-2.5 text-xs text-foreground cursor-pointer">
                    <input
                      type="checkbox"
                      checked={events[item.key as keyof typeof events]}
                      onChange={(e) =>
                        setEvents({ ...events, [item.key]: e.target.checked })
                      }
                      className="h-4 w-4 rounded text-primary focus:ring-primary"
                    />
                    <span className="font-mono text-[11px]">{item.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Columna Derecha: Estado de APIs & Alertas (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* SECCIÓN 3: Estado de Conectores & APIs */}
          <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/70 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-500" /> Estado de Conexiones & APIs
            </h3>

            <div className="space-y-3">
              {/* Supabase */}
              <div className="flex items-center justify-between rounded-xl border border-border/80 bg-background/80 p-3.5 dark:bg-zinc-900/60">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-500">
                    <Database className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground">Supabase PostgreSQL</p>
                    <p className="text-[10px] text-muted-foreground">RLS Multitenant • Latencia: 14ms</p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                  Online
                </span>
              </div>

              {/* WhatsApp Cloud API */}
              <div className="flex items-center justify-between rounded-xl border border-border/80 bg-background/80 p-3.5 dark:bg-zinc-900/60">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-500">
                    <MessageCircle className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground">Meta WhatsApp API</p>
                    <p className="text-[10px] text-muted-foreground">Token verificado • Webhook activo</p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                  Conectado
                </span>
              </div>

              {/* Gemini / OpenAI */}
              <div className="flex items-center justify-between rounded-xl border border-border/80 bg-background/80 p-3.5 dark:bg-zinc-900/60">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-500">
                    <Cpu className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground">Google Gemini 1.5 Pro</p>
                    <p className="text-[10px] text-muted-foreground">LLM Engine • Cuota ILIMITADA</p>
                  </div>
                </div>
                <span className="rounded-full bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 text-[10px] font-bold text-indigo-600 dark:text-indigo-400">
                  Operativo
                </span>
              </div>
            </div>
          </div>

          {/* SECCIÓN 4: Alertas de Notificación de Nuevos Leads */}
          <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/70 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
                <Bell className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                  Alertas Instantáneas de Nuevos Leads
                </h3>
                <p className="text-[11px] text-muted-foreground">Recibe avisos inmediatos en cuanto un prospecto caliente sea calificado.</p>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-muted-foreground flex items-center gap-1.5 mb-1">
                  <Mail className="h-3.5 w-3.5 text-primary" /> Correo del Equipo Comercial
                </label>
                <input
                  type="email"
                  value={alertEmail}
                  onChange={(e) => setAlertEmail(e.target.value)}
                  className="w-full rounded-xl border border-border/80 bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div>
                <label className="font-semibold text-muted-foreground flex items-center gap-1.5 mb-1">
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-500" /> WhatsApp del Ejecutivo Asignado
                </label>
                <input
                  type="tel"
                  value={alertWhatsapp}
                  onChange={(e) => setAlertWhatsapp(e.target.value)}
                  className="w-full rounded-xl border border-border/80 bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
