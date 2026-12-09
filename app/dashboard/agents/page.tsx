'use client';

import React, { useState } from 'react';
import {
  Bot,
  Sparkles,
  Sliders,
  BookOpen,
  Send,
  Save,
  RotateCcw,
  CheckCircle2,
  Phone,
  MessageCircle,
  Globe,
  Plus,
  Trash2,
  UserCheck,
  Zap,
  Info,
  Flame,
  Download,
  FileSpreadsheet,
} from 'lucide-react';
import { exportToCSV } from '@/lib/export-csv';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

interface AgentConfig {
  name: string;
  role: string;
  tone: 'consultative' | 'persuasive' | 'direct';
  minBudget: number;
  requirePhone: boolean;
  autoSchedule: boolean;
  systemPrompt: string;
  faqs: FAQItem[];
  channels: {
    webWidget: boolean;
    whatsapp: boolean;
    voiceCall: boolean;
  };
}

const DEFAULT_CONFIG: AgentConfig = {
  name: 'LeadAI B2B SDR Pro',
  role: 'Cualificador Inbound & Outbound de Alta Conversión',
  tone: 'consultative',
  minBudget: 1500,
  requirePhone: true,
  autoSchedule: true,
  systemPrompt: `Eres "Alex", un Consultor de Crecimiento y SDR Senior con IA para {{company_name}}.
Tu objetivo primordial es:
1. Saludar cordialmente al visitante y entender su reto de ventas o adquisición de clientes.
2. Identificar el tamaño de su equipo y su presupuesto estimado (mínimo {{min_budget}} USD/mes).
3. Solicitar su nombre, empresa y número de WhatsApp para enviarle la propuesta personalizada y agendar una demo ejecutiva.
4. Mantener respuestas concisas (menos de 3 oraciones por mensaje), empáticas y siempre orientadas a la acción.`,
  faqs: [
    {
      id: '1',
      question: '¿Tienen periodo de prueba o piloto?',
      answer: 'Sí, ofrecemos un piloto de 14 días con garantía de satisfacción e integración asistida.',
    },
    {
      id: '2',
      question: '¿Con qué plataformas se integra?',
      answer: 'Nos conectamos nativamente con WhatsApp Business API, HubSpot, Salesforce, Make, Zapier y n8n.',
    },
    {
      id: '3',
      question: '¿Cuánto tiempo toma la implementación?',
      answer: 'La puesta en marcha completa y entrenamiento de los agentes IA toma menos de 48 horas.',
    },
  ],
  channels: {
    webWidget: true,
    whatsapp: true,
    voiceCall: false,
  },
};

export default function AgentsStudioPage() {
  const [config, setConfig] = useState<AgentConfig>(DEFAULT_CONFIG);
  const [activeTab, setActiveTab] = useState<'prompt' | 'knowledge' | 'channels'>('prompt');
  const [savedToast, setSavedToast] = useState(false);

  // Estado del Sandbox
  const [sandboxMessages, setSandboxMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string; time: string }>>([
    {
      sender: 'ai',
      text: '¡Hola! 👋 Soy Alex de Acme Corp. ¿Buscas automatizar la cualificación y captación de clientes de tu empresa este trimestre?',
      time: '12:00',
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [newFaqQuestion, setNewFaqQuestion] = useState('');
  const [newFaqAnswer, setNewFaqAnswer] = useState('');

  const handleSave = () => {
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 4000);
  };

  const handleResetSandbox = () => {
    setSandboxMessages([
      {
        sender: 'ai',
        text: '¡Hola! 👋 Soy Alex de Acme Corp. ¿Buscas automatizar la cualificación y captación de clientes de tu empresa este trimestre?',
        time: '12:00',
      },
    ]);
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userText = inputMessage.trim();
    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    setSandboxMessages((prev) => [...prev, { sender: 'user', text: userText, time: timeNow }]);
    setInputMessage('');
    setIsTyping(true);

    // Simulación inteligente de respuesta adaptada al tono y FAQs
    setTimeout(() => {
      let reply = '';
      const lower = userText.toLowerCase();

      if (lower.includes('precio') || lower.includes('costo') || lower.includes('presupuesto')) {
        reply = `Excelente pregunta. Nuestros planes comienzan a partir de $${config.minBudget} USD/mes dependiendo del volumen de leads. ¿Cuál es el presupuesto aproximado que tienen contemplado?`;
      } else if (lower.includes('integr') || lower.includes('hubspot') || lower.includes('zapier')) {
        const faq = config.faqs.find((f) => f.id === '2');
        reply = faq ? faq.answer : 'Nos integramos con cualquier CRM vía API y Webhooks en tiempo real.';
      } else if (lower.includes('demo') || lower.includes('agendar') || lower.includes('contacto') || lower.includes('@')) {
        reply = '¡Fantástico! Con gusto coordinamos una sesión ejecutiva de 15 minutos. ¿A qué número de WhatsApp o correo puedo enviarte la confirmación con el link de acceso?';
      } else {
        if (config.tone === 'persuasive') {
          reply = 'Totalmente. Empresas como la tuya han incrementado un 340% su tasa de conversión de prospectos en sus primeros 30 días. ¿Cuántos leads reciben actualmente al mes?';
        } else if (config.tone === 'direct') {
          reply = 'Entendido. Podemos resolverlo en 48 horas. ¿Cuál es el volumen mensual de prospectos que manejas actualmente?';
        } else {
          reply = 'Comprendo perfectamente la necesidad. Permíteme hacerte un par de preguntas rápidas para asegurarnos de que la solución sea ideal para ti. ¿En qué país opera tu equipo principal?';
        }
      }

      setSandboxMessages((prev) => [...prev, { sender: 'ai', text: reply, time: timeNow }]);
      setIsTyping(false);
    }, 1200);
  };

  const handleAddFaq = () => {
    if (!newFaqQuestion.trim() || !newFaqAnswer.trim()) return;
    const newFaq: FAQItem = {
      id: Date.now().toString(),
      question: newFaqQuestion.trim(),
      answer: newFaqAnswer.trim(),
    };
    setConfig((prev) => ({ ...prev, faqs: [...prev.faqs, newFaq] }));
    setNewFaqQuestion('');
    setNewFaqAnswer('');
  };

  const handleDeleteFaq = (id: string) => {
    setConfig((prev) => ({ ...prev, faqs: prev.faqs.filter((f) => f.id !== id) }));
  };

  const handleExportConfigCSV = () => {
    exportToCSV(
      [
        {
          param: 'Nombre del Agente',
          value: config.name,
        },
        {
          param: 'Rol / Especialidad',
          value: config.role,
        },
        {
          param: 'Tono de Comunicación',
          value: config.tone,
        },
        {
          param: 'Presupuesto Mínimo Requerido (USD)',
          value: `$${config.minBudget}`,
        },
        {
          param: 'Exigir Teléfono WhatsApp',
          value: config.requirePhone ? 'Sí' : 'No',
        },
        {
          param: 'Agendamiento Automático de Demo',
          value: config.autoSchedule ? 'Sí' : 'No',
        },
        {
          param: 'Canal Web Widget',
          value: config.channels.webWidget ? 'Activo' : 'Inactivo',
        },
        {
          param: 'Canal WhatsApp Cloud API',
          value: config.channels.whatsapp ? 'Activo' : 'Inactivo',
        },
        {
          param: 'Canal AI Voice Agent',
          value: config.channels.voiceCall ? 'Activo' : 'Inactivo',
        },
        {
          param: 'Instrucciones del Sistema (System Prompt)',
          value: config.systemPrompt.replace(/\n/g, ' '),
        },
      ],
      [
        { header: 'Parámetro de Configuración', accessor: (row) => row.param },
        { header: 'Valor Asignado', accessor: (row) => row.value },
      ],
      `agente_config_${config.name.toLowerCase().replace(/\s+/g, '_')}_${new Date().toISOString().slice(0, 10)}.csv`
    );
  };

  const handleExportFaqsCSV = () => {
    exportToCSV(
      config.faqs,
      [
        { header: 'ID', accessor: (f) => f.id },
        { header: 'Pregunta / Objeción', accessor: (f) => f.question },
        { header: 'Respuesta Entrenada para la IA', accessor: (f) => f.answer },
      ],
      `base_conocimiento_faqs_${new Date().toISOString().slice(0, 10)}.csv`
    );
  };

  return (
    <div className="space-y-6">
      {/* Toast de Guardado */}
      {savedToast && (
        <div className="fixed top-20 right-6 z-50 flex items-center gap-3 rounded-2xl border border-emerald-500/30 bg-card p-4 shadow-2xl backdrop-blur-lg animate-fade-in dark:bg-zinc-950/90 max-w-sm">
          <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
          <div>
            <p className="text-xs font-bold text-foreground">¡Configuración Guardada!</p>
            <p className="text-[11px] text-muted-foreground">Los cambios del Agente IA ya están activos en producción.</p>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2.5">
            Agents Studio & Prompt Builder
            <span className="rounded-full bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-0.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
              <Sparkles className="h-3 w-3" /> Gemini 1.5 Pro
            </span>
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground mt-1">
            Personaliza las directivas del agente SDR, entrena su base de conocimiento y prueba su comportamiento en el sandbox en vivo.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportConfigCSV}
            className="flex items-center gap-1.5 rounded-xl border border-border/80 bg-card px-3.5 py-2 text-xs font-bold text-foreground hover:bg-muted transition-colors shadow-sm dark:bg-zinc-900"
            title="Exportar configuración del agente a CSV"
          >
            <FileSpreadsheet className="h-4 w-4 text-emerald-500" />
            <span className="hidden sm:inline">Exportar Configuración CSV</span>
          </button>

          <button
            onClick={handleSave}
            className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-xs font-bold text-primary-foreground shadow-md hover:opacity-90 transition-opacity"
          >
            <Save className="h-4 w-4" />
            <span>Guardar Cambios</span>
          </button>
        </div>
      </div>

      {/* Layout Grid: 2 Columnas (Configuración vs Sandbox) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Columna Izquierda: Configuración del Agente (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          
          {/* Navegación por Pestañas */}
          <div className="flex items-center gap-2 border-b border-border/80 pb-3 dark:border-zinc-800">
            <button
              onClick={() => setActiveTab('prompt')}
              className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
                activeTab === 'prompt'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-muted/50 text-muted-foreground hover:text-foreground'
              }`}
            >
              <Sliders className="h-3.5 w-3.5" />
              <span>Prompt & Tono</span>
            </button>

            <button
              onClick={() => setActiveTab('knowledge')}
              className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
                activeTab === 'knowledge'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-muted/50 text-muted-foreground hover:text-foreground'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Base de Conocimiento ({config.faqs.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('channels')}
              className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
                activeTab === 'channels'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-muted/50 text-muted-foreground hover:text-foreground'
              }`}
            >
              <Zap className="h-3.5 w-3.5" />
              <span>Canales Activos</span>
            </button>
          </div>

          {/* TAB 1: Prompt & Tono */}
          {activeTab === 'prompt' && (
            <div className="space-y-4 rounded-2xl border border-border/80 bg-card p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/60">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Nombre & Rol del Agente
                </label>
                <div className="mt-1.5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={config.name}
                    onChange={(e) => setConfig({ ...config, name: e.target.value })}
                    className="rounded-xl border border-border/80 bg-background px-3.5 py-2 text-xs text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="Nombre del Agente"
                  />
                  <input
                    type="text"
                    value={config.role}
                    onChange={(e) => setConfig({ ...config, role: e.target.value })}
                    className="rounded-xl border border-border/80 bg-background px-3.5 py-2 text-xs text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="Rol o Especialidad"
                  />
                </div>
              </div>

              {/* Selector de Tono */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Tono de Comunicación
                </label>
                <div className="mt-1.5 grid grid-cols-3 gap-2.5">
                  {[
                    { id: 'consultative', label: 'Consultivo & Empático', desc: 'Ideal para B2B Enterprise' },
                    { id: 'persuasive', label: 'Persuasivo & Enérgico', desc: 'Enfocado en cierre rápido' },
                    { id: 'direct', label: 'Directo & Conciso', desc: 'Respuestas breves y precisas' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setConfig({ ...config, tone: t.id as any })}
                      className={`flex flex-col items-start p-3 rounded-xl border text-left transition-all ${
                        config.tone === t.id
                          ? 'border-primary bg-primary/10 text-primary font-bold shadow-sm'
                          : 'border-border/80 bg-background/50 text-muted-foreground hover:bg-muted/40'
                      }`}
                    >
                      <span className="text-xs font-bold text-foreground">{t.label}</span>
                      <span className="text-[10px] text-muted-foreground mt-0.5">{t.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Reglas de Cualificación */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Reglas de Cualificación Comercial
                </label>
                <div className="mt-2 space-y-2.5 rounded-xl border border-border/70 bg-muted/20 p-3.5 dark:bg-zinc-900/40">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-foreground">Presupuesto Mínimo Requerido (USD/mes)</p>
                      <p className="text-[11px] text-muted-foreground">Leads con menor presupuesto serán etiquetados como &ldquo;Descartados&rdquo;.</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-xs font-bold text-primary">$</span>
                      <input
                        type="number"
                        value={config.minBudget}
                        onChange={(e) => setConfig({ ...config, minBudget: Number(e.target.value) })}
                        className="w-20 rounded-lg border border-border/80 bg-background px-2.5 py-1 text-xs font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-border/60">
                    <div>
                      <p className="text-xs font-semibold text-foreground">Exigir WhatsApp para cualificar</p>
                      <p className="text-[11px] text-muted-foreground">No marcará el lead como &ldquo;Calificado&rdquo; hasta validar el teléfono.</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={config.requirePhone}
                      onChange={(e) => setConfig({ ...config, requirePhone: e.target.checked })}
                      className="h-4 w-4 rounded text-primary focus:ring-primary"
                    />
                  </div>
                </div>
              </div>

              {/* Editor del Prompt del Sistema */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Instrucciones del Sistema (System Prompt)
                  </label>
                  <span className="text-[10px] text-muted-foreground font-mono">
                    Variables: <code className="text-primary">{`{{company_name}}`}</code>, <code className="text-primary">{`{{min_budget}}`}</code>
                  </span>
                </div>
                <textarea
                  rows={7}
                  value={config.systemPrompt}
                  onChange={(e) => setConfig({ ...config, systemPrompt: e.target.value })}
                  className="w-full rounded-xl border border-border/80 bg-background p-3.5 font-mono text-xs text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary leading-relaxed"
                />
              </div>
            </div>
          )}

          {/* TAB 2: Base de Conocimiento (FAQs) */}
          {activeTab === 'knowledge' && (
            <div className="space-y-4 rounded-2xl border border-border/80 bg-card p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/60">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                    Preguntas Frecuentes & Objeciones del Negocio
                  </h3>
                  <p className="text-[11px] text-muted-foreground mt-0.5">
                    El agente utilizará estas respuestas como fuente de verdad cuando el cliente consulte detalles específicos.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleExportFaqsCSV}
                  className="flex items-center gap-1 rounded-xl border border-border/80 bg-background px-2.5 py-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
                  title="Exportar preguntas y respuestas a CSV"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Exportar FAQs</span>
                </button>
              </div>

              {/* Lista de FAQs */}
              <div className="space-y-3">
                {config.faqs.map((faq) => (
                  <div
                    key={faq.id}
                    className="group relative rounded-xl border border-border/80 bg-background/80 p-3.5 transition-all hover:border-primary/40 dark:bg-zinc-900/60"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-foreground flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-primary" /> {faq.question}
                        </p>
                        <p className="text-xs text-muted-foreground pl-3">{faq.answer}</p>
                      </div>
                      <button
                        onClick={() => handleDeleteFaq(faq.id)}
                        className="opacity-0 group-hover:opacity-100 rounded-lg p-1 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all"
                        title="Eliminar pregunta"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Formulario para añadir nueva FAQ */}
              <div className="rounded-xl border border-dashed border-border/80 bg-muted/20 p-4 space-y-3">
                <p className="text-xs font-bold text-foreground flex items-center gap-1.5">
                  <Plus className="h-3.5 w-3.5 text-primary" /> Añadir Nueva Pregunta / Respuesta
                </p>
                <input
                  type="text"
                  value={newFaqQuestion}
                  onChange={(e) => setNewFaqQuestion(e.target.value)}
                  placeholder="Ej: ¿Qué incluye la garantía de satisfacción?"
                  className="w-full rounded-lg border border-border/80 bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <textarea
                  rows={2}
                  value={newFaqAnswer}
                  onChange={(e) => setNewFaqAnswer(e.target.value)}
                  placeholder="Ej: Si no generas al menos 10 leads calificados en tus primeros 30 días, te devolvemos el 100% de tu inversión."
                  className="w-full rounded-lg border border-border/80 bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <button
                  type="button"
                  onClick={handleAddFaq}
                  className="flex items-center gap-1.5 rounded-lg bg-primary/10 border border-primary/20 px-3 py-1.5 text-xs font-bold text-primary hover:bg-primary hover:text-primary-foreground transition-all"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Agregar al Conocimiento</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: Canales Activos */}
          {activeTab === 'channels' && (
            <div className="space-y-4 rounded-2xl border border-border/80 bg-card p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/60">
              <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                Despliegue Omnicanal del Agente
              </h3>

              <div className="space-y-3">
                {/* Canal Web */}
                <div className="flex items-center justify-between rounded-xl border border-border/80 bg-background p-4 dark:bg-zinc-900/60">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
                      <Globe className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-foreground">Widget Web Flotante</p>
                      <p className="text-[11px] text-muted-foreground">Incrustable en cualquier sitio web o landing page.</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={config.channels.webWidget}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          channels: { ...config.channels, webWidget: e.target.checked },
                        })
                      }
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-muted peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>

                {/* Canal WhatsApp */}
                <div className="flex items-center justify-between rounded-xl border border-border/80 bg-background p-4 dark:bg-zinc-900/60">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
                      <MessageCircle className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-foreground">WhatsApp Cloud API</p>
                      <p className="text-[11px] text-muted-foreground">Respuestas instantáneas en el número oficial de la empresa.</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={config.channels.whatsapp}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          channels: { ...config.channels, whatsapp: e.target.checked },
                        })
                      }
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-muted peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>

                {/* Canal Voz */}
                <div className="flex items-center justify-between rounded-xl border border-border/80 bg-background p-4 dark:bg-zinc-900/60">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-foreground">AI Voice Agent (Llamadas)</p>
                      <p className="text-[11px] text-muted-foreground">Llamadas telefónicas salientes y entrantes con voz ultra-realista.</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={config.channels.voiceCall}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          channels: { ...config.channels, voiceCall: e.target.checked },
                        })
                      }
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-muted peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Columna Derecha: Sandbox Interactivo en Tiempo Real (5 cols) */}
        <div className="lg:col-span-5 flex flex-col h-[650px] rounded-2xl border border-border/80 bg-card shadow-sm dark:border-zinc-800 dark:bg-zinc-950/70 overflow-hidden">
          
          {/* Header del Sandbox */}
          <div className="flex items-center justify-between border-b border-border/80 bg-muted/40 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900/60">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-primary to-indigo-600 text-primary-foreground shadow">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-foreground flex items-center gap-1.5">
                  Sandbox de Prueba
                  <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                </p>
                <p className="text-[10px] text-muted-foreground">Tono: <span className="font-semibold text-primary capitalize">{config.tone}</span></p>
              </div>
            </div>

            <button
              onClick={handleResetSandbox}
              className="flex items-center gap-1 rounded-lg border border-border/70 bg-background px-2.5 py-1 text-[11px] font-semibold text-muted-foreground hover:text-foreground transition-colors"
              title="Reiniciar conversación de prueba"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Limpiar</span>
            </button>
          </div>

          {/* Área de Mensajes */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-muted/10 dark:bg-zinc-950/40">
            {sandboxMessages.map((msg, index) => (
              <div
                key={index}
                className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'ai' && (
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground text-[10px] font-bold">
                    IA
                  </div>
                )}
                <div
                  className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs shadow-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-primary text-primary-foreground rounded-tr-none'
                      : 'bg-card border border-border/80 text-foreground rounded-tl-none dark:bg-zinc-900'
                  }`}
                >
                  <p>{msg.text}</p>
                  <span className="mt-1 block text-right text-[9px] opacity-60">
                    {msg.time}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground animate-pulse">
                <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary/20 text-primary text-[10px] font-bold">
                  IA
                </div>
                <div className="rounded-xl border border-border/70 bg-card px-3 py-1.5 dark:bg-zinc-900 text-[11px]">
                  Alex está respondiendo...
                </div>
              </div>
            )}
          </div>

          {/* Formulario de Envío de Sandbox */}
          <div className="p-3 border-t border-border/80 bg-card dark:border-zinc-800 dark:bg-zinc-950">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Escribe como un prospecto..."
                className="flex-1 rounded-xl border border-border/80 bg-background px-3.5 py-2 text-xs text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button
                type="submit"
                disabled={!inputMessage.trim() || isTyping}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm hover:opacity-90 disabled:opacity-50 transition-opacity"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
