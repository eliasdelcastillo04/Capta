'use client';

import React, { useState } from 'react';
import {
  MessageSquare,
  Search,
  Filter,
  Phone,
  Mail,
  Building2,
  DollarSign,
  Sparkles,
  UserCheck,
  Send,
  User,
  Bot,
  Flame,
  Globe,
  MessageCircle,
  Clock,
  CheckCheck,
  ChevronRight,
  ShieldAlert,
  ArrowUpRight,
  ToggleLeft,
  ToggleRight,
  Plus,
  Download,
  FileSpreadsheet,
} from 'lucide-react';
import Link from 'next/link';
import { exportToCSV } from '@/lib/export-csv';

interface ChatMessage {
  id: string;
  sender: 'lead' | 'ai' | 'human';
  text: string;
  timestamp: string;
}

interface Conversation {
  id: string;
  leadName: string;
  company: string;
  phone: string;
  email: string;
  channel: 'whatsapp' | 'web';
  status: 'new' | 'qualified' | 'contacted' | 'won' | 'lost';
  budget: string;
  aiScore: number;
  aiSummary: string;
  humanTakeover: boolean;
  unreadCount: number;
  lastMessage: string;
  lastMessageTime: string;
  messages: ChatMessage[];
  notes: string[];
}

const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv-1',
    leadName: 'Matías Silva',
    company: 'Logística TransAndina SpA',
    phone: '+56 9 8765 4321',
    email: 'msilva@transandina.cl',
    channel: 'whatsapp',
    status: 'qualified',
    budget: '$3,500 USD/mes',
    aiScore: 95,
    aiSummary: 'Empresa logística de 45 camiones buscando automatizar despacho y soporte a clientes 24/7 vía WhatsApp.',
    humanTakeover: false,
    unreadCount: 1,
    lastMessage: 'Perfecto, agendemos la demo para este jueves a las 11:00 am.',
    lastMessageTime: '10:42 AM',
    messages: [
      {
        id: 'm1',
        sender: 'lead',
        text: 'Hola, vi su anuncio de agentes de IA para WhatsApp. ¿Pueden integrarlo con nuestro sistema ERP?',
        timestamp: '10:35 AM',
      },
      {
        id: 'm2',
        sender: 'ai',
        text: '¡Hola Matías! Sí, contamos con APIs y webhooks para sincronizar en tiempo real con SAP, Odoo y ERPs propietarios. ¿De qué tamaño es tu flota o volumen de envíos?',
        timestamp: '10:36 AM',
      },
      {
        id: 'm3',
        sender: 'lead',
        text: 'Tenemos 45 camiones y movemos unos 3,000 pedidos al mes. Tenemos presupuesto de unos $3,500 USD/mes para esto.',
        timestamp: '10:39 AM',
      },
      {
        id: 'm4',
        sender: 'ai',
        text: 'Excelente, encaja perfectamente en nuestro plan Scale. ¿Te gustaría coordinar una demo de 15 min este jueves a las 11:00 am con nuestro especialista de logística?',
        timestamp: '10:40 AM',
      },
      {
        id: 'm5',
        sender: 'lead',
        text: 'Perfecto, agendemos la demo para este jueves a las 11:00 am.',
        timestamp: '10:42 AM',
      },
    ],
    notes: ['Lead de alta prioridad. Pedirle el link de su ERP antes de la sesión.'],
  },
  {
    id: 'conv-2',
    leadName: 'Fernanda Morales',
    company: 'Fintech PagosYa',
    phone: '+52 55 1234 5678',
    email: 'fernanda@pagosya.com',
    channel: 'web',
    status: 'new',
    budget: '$5,000 USD/mes',
    aiScore: 88,
    aiSummary: 'Plataforma de pagos B2B evaluando sustitución de call center tradicional por Agente de Voz y WhatsApp.',
    humanTakeover: true,
    unreadCount: 0,
    lastMessage: '¿Cuál es la tasa de precisión en audio en llamadas de voz?',
    lastMessageTime: '09:15 AM',
    messages: [
      {
        id: 'm21',
        sender: 'lead',
        text: 'Buenas tardes, estamos buscando reducir costos de atención al cliente en nuestra pasarela de pagos.',
        timestamp: '09:10 AM',
      },
      {
        id: 'm22',
        sender: 'ai',
        text: '¡Hola Fernanda! Con nuestros agentes de voz y chat logramos un 82% de resolución automática con latencia inferior a 800ms. ¿Cuántos tickets o llamadas manejan al mes?',
        timestamp: '09:11 AM',
      },
      {
        id: 'm23',
        sender: 'lead',
        text: 'Aproximadamente 25,000 interacciones al mes.',
        timestamp: '09:14 AM',
      },
      {
        id: 'm24',
        sender: 'lead',
        text: '¿Cuál es la tasa de precisión en audio en llamadas de voz?',
        timestamp: '09:15 AM',
      },
    ],
    notes: ['Intervención humana solicitada. Requiere NDA previo a la demo técnica.'],
  },
  {
    id: 'conv-3',
    leadName: 'Rodrigo Gómez',
    company: 'Inmobiliaria Altavista',
    phone: '+54 9 11 9876 5432',
    email: 'rgomez@altavistaprop.com',
    channel: 'whatsapp',
    status: 'contacted',
    budget: '$1,800 USD/mes',
    aiScore: 82,
    aiSummary: 'Desarrolladora inmobiliaria buscando cualificar interesados en proyectos de pozo y agendar visitas.',
    humanTakeover: false,
    unreadCount: 0,
    lastMessage: 'Le he enviado el catálogo de desarrollos disponibles al WhatsApp.',
    lastMessageTime: 'Ayer',
    messages: [
      {
        id: 'm31',
        sender: 'lead',
        text: 'Hola! Quiero saber si el agente puede agendar visitas al showroom automáticamente.',
        timestamp: 'Ayer 15:30',
      },
      {
        id: 'm32',
        sender: 'ai',
        text: '¡Hola Rodrigo! Sí, sincronizamos con Google Calendar y calendarios de tus ejecutivos inmobiliarios para agendar de inmediato.',
        timestamp: 'Ayer 15:31',
      },
    ],
    notes: [],
  },
];

export default function InboxPage() {
  const [conversations, setConversations] = useState<Conversation[]>(INITIAL_CONVERSATIONS);
  const [selectedId, setSelectedId] = useState<string>('conv-1');
  const [filterChannel, setFilterChannel] = useState<'all' | 'whatsapp' | 'web'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [replyText, setReplyText] = useState('');
  const [newNote, setNewNote] = useState('');

  const activeConv = conversations.find((c) => c.id === selectedId) || conversations[0];

  const filteredConversations = conversations.filter((c) => {
    const matchesChannel = filterChannel === 'all' || c.channel === filterChannel;
    const matchesSearch =
      c.leadName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.phone.includes(searchQuery);
    return matchesChannel && matchesSearch;
  });

  const handleToggleTakeover = () => {
    if (!activeConv) return;
    setConversations((prev) =>
      prev.map((c) => (c.id === activeConv.id ? { ...c, humanTakeover: !c.humanTakeover } : c))
    );
  };

  const handleSendMessage = () => {
    if (!replyText.trim() || !activeConv) return;
    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: activeConv.humanTakeover ? 'human' : 'ai',
      text: replyText.trim(),
      timestamp: 'Ahora',
    };

    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === activeConv.id) {
          return {
            ...c,
            lastMessage: newMsg.text,
            lastMessageTime: 'Ahora',
            messages: [...c.messages, newMsg],
          };
        }
        return c;
      })
    );
    setReplyText('');
  };

  const handleAddNote = () => {
    if (!newNote.trim() || !activeConv) return;
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === activeConv.id) {
          return { ...c, notes: [...c.notes, newNote.trim()] };
        }
        return c;
      })
    );
    setNewNote('');
  };

  const handleUpdateStatus = (newStatus: Conversation['status']) => {
    if (!activeConv) return;
    setConversations((prev) =>
      prev.map((c) => (c.id === activeConv.id ? { ...c, status: newStatus } : c))
    );
  };

  const handleExportAllConversations = () => {
    exportToCSV(
      filteredConversations,
      [
        { header: 'ID Conversación', accessor: (c) => c.id },
        { header: 'Nombre Lead', accessor: (c) => c.leadName },
        { header: 'Empresa', accessor: (c) => c.company },
        { header: 'Teléfono', accessor: (c) => c.phone },
        { header: 'Email', accessor: (c) => c.email },
        { header: 'Canal', accessor: (c) => c.channel },
        { header: 'Estado', accessor: (c) => c.status },
        { header: 'Presupuesto', accessor: (c) => c.budget },
        { header: 'Score IA', accessor: (c) => c.aiScore },
        { header: 'Resumen IA', accessor: (c) => c.aiSummary },
        { header: 'Intervención Humana', accessor: (c) => (c.humanTakeover ? 'Sí' : 'No') },
        { header: 'Total Mensajes', accessor: (c) => c.messages.length },
        { header: 'Último Mensaje', accessor: (c) => c.lastMessage },
        { header: 'Transcripción Completa', accessor: (c) => c.messages.map((m) => `[${m.timestamp}] ${m.sender.toUpperCase()}: ${m.text}`).join(' | ') },
      ],
      `conversaciones_inbox_${new Date().toISOString().slice(0, 10)}.csv`
    );
  };

  const handleExportCurrentTranscript = () => {
    if (!activeConv) return;
    exportToCSV(
      activeConv.messages,
      [
        { header: 'ID', accessor: (m) => m.id },
        { header: 'Timestamp', accessor: (m) => m.timestamp },
        { header: 'Emisor', accessor: (m) => (m.sender === 'lead' ? activeConv.leadName : m.sender === 'ai' ? 'Agente IA (Alex)' : 'Ejecutivo Humano') },
        { header: 'Rol', accessor: (m) => m.sender },
        { header: 'Mensaje', accessor: (m) => m.text },
      ],
      `chat_${activeConv.leadName.toLowerCase().replace(/\s+/g, '_')}_${new Date().toISOString().slice(0, 10)}.csv`
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2.5">
            Inbox de Conversaciones Multicanal
            <span className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" /> En Vivo
            </span>
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground mt-0.5">
            Supervisa las interacciones en tiempo real entre los agentes IA y tus prospectos en WhatsApp y Web.
          </p>
        </div>

        <button
          onClick={handleExportAllConversations}
          className="flex items-center gap-1.5 rounded-xl border border-border/80 bg-card px-3.5 py-2 text-xs font-bold text-foreground hover:bg-muted transition-colors shadow-sm dark:bg-zinc-900"
          title="Exportar todas las conversaciones y transcripciones a CSV"
        >
          <FileSpreadsheet className="h-4 w-4 text-emerald-500" />
          <span>Exportar Todo a CSV</span>
        </button>
      </div>

      {/* Main 3-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 h-[calc(100vh-210px)] min-h-[600px]">
        
        {/* COLUMNA 1: Lista de Chats (4 cols) */}
        <div className="lg:col-span-4 flex flex-col rounded-2xl border border-border/80 bg-card shadow-sm dark:border-zinc-800 dark:bg-zinc-950/70 overflow-hidden">
          {/* Barra de Búsqueda y Filtros */}
          <div className="p-3.5 border-b border-border/80 space-y-3 bg-muted/20 dark:border-zinc-800">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Buscar prospecto o empresa..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-border/80 bg-background pl-9 pr-3 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="flex items-center gap-1.5">
              {[
                { id: 'all', label: 'Todos' },
                { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle },
                { id: 'web', label: 'Web Widget', icon: Globe },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilterChannel(tab.id as any)}
                  className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors ${
                    filterChannel === tab.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted/60 text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {tab.icon && <tab.icon className="h-3 w-3" />}
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Lista de Conversaciones */}
          <div className="flex-1 overflow-y-auto divide-y divide-border/60 dark:divide-zinc-800/60">
            {filteredConversations.map((c) => {
              const isSelected = c.id === selectedId;
              return (
                <div
                  key={c.id}
                  onClick={() => setSelectedId(c.id)}
                  className={`p-3.5 cursor-pointer transition-all hover:bg-muted/40 ${
                    isSelected
                      ? 'bg-primary/10 border-l-4 border-l-primary dark:bg-zinc-900/90'
                      : 'bg-card dark:bg-zinc-950/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xs">
                        {c.leadName.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-foreground truncate">{c.leadName}</p>
                        <p className="text-[10px] text-muted-foreground truncate">{c.company}</p>
                      </div>
                    </div>
                    <span className="text-[10px] text-muted-foreground shrink-0">{c.lastMessageTime}</span>
                  </div>

                  <p className="text-[11px] text-muted-foreground truncate mt-1">{c.lastMessage}</p>

                  <div className="mt-2.5 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      {c.channel === 'whatsapp' ? (
                        <span className="flex items-center gap-1 rounded-md bg-emerald-500/10 px-1.5 py-0.5 text-[9px] font-bold text-emerald-600 dark:text-emerald-400">
                          <MessageCircle className="h-2.5 w-2.5" /> WhatsApp
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 rounded-md bg-blue-500/10 px-1.5 py-0.5 text-[9px] font-bold text-blue-600 dark:text-blue-400">
                          <Globe className="h-2.5 w-2.5" /> Web
                        </span>
                      )}

                      {c.humanTakeover && (
                        <span className="rounded-md bg-amber-500/10 px-1.5 py-0.5 text-[9px] font-bold text-amber-600 dark:text-amber-400">
                          Humano
                        </span>
                      )}
                    </div>

                    <span className="text-[10px] font-extrabold text-foreground flex items-center gap-0.5">
                      <Flame className="h-3 w-3 text-orange-500" /> {c.aiScore}/100
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* COLUMNA 2: Visor de Chat Activo (5 cols) */}
        <div className="lg:col-span-5 flex flex-col rounded-2xl border border-border/80 bg-card shadow-sm dark:border-zinc-800 dark:bg-zinc-950/70 overflow-hidden">
          {/* Header del Chat */}
          <div className="flex items-center justify-between border-b border-border/80 bg-muted/30 px-4 py-3 dark:border-zinc-800">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-primary to-indigo-600 text-primary-foreground font-bold text-sm shadow">
                {activeConv.leadName.charAt(0)}
              </div>
              <div>
                <p className="text-xs font-bold text-foreground flex items-center gap-2">
                  {activeConv.leadName}
                  <span className="text-[10px] font-normal text-muted-foreground">• {activeConv.phone}</span>
                </p>
                <div className="flex items-center gap-2 text-[10px] mt-0.5">
                  <span className="text-muted-foreground">{activeConv.company}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleExportCurrentTranscript}
                className="flex items-center gap-1 rounded-xl border border-border/80 bg-background px-2.5 py-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
                title="Descargar transcripción de este chat en CSV"
              >
                <Download className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Exportar Chat</span>
              </button>

              {/* Switch de Human Handoff */}
              <button
                onClick={handleToggleTakeover}
                className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
                  activeConv.humanTakeover
                    ? 'bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 shadow-sm'
                    : 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400'
                }`}
                title="Pausar la IA y responder manualmente"
              >
                {activeConv.humanTakeover ? (
                  <>
                    <User className="h-3.5 w-3.5" />
                    <span>Control Humano Activo</span>
                  </>
                ) : (
                  <>
                    <Bot className="h-3.5 w-3.5 animate-pulse" />
                    <span>IA en Piloto Automático</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Banner de Estado de Intervención */}
          {activeConv.humanTakeover && (
            <div className="bg-amber-500/10 border-b border-amber-500/20 px-4 py-1.5 text-[11px] text-amber-700 dark:text-amber-300 flex items-center justify-between">
              <span className="flex items-center gap-1.5 font-medium">
                <ShieldAlert className="h-3.5 w-3.5" /> La IA está pausada en esta conversación.
              </span>
              <button
                onClick={handleToggleTakeover}
                className="font-bold underline hover:no-underline"
              >
                Reactivar IA
              </button>
            </div>
          )}

          {/* Mensajes del Chat */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-muted/10 dark:bg-zinc-950/40">
            {activeConv.messages.map((m) => {
              const isLead = m.sender === 'lead';
              const isHuman = m.sender === 'human';

              return (
                <div
                  key={m.id}
                  className={`flex gap-2.5 ${isLead ? 'justify-start' : 'justify-end'}`}
                >
                  {!isLead && (
                    <div
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[10px] font-bold text-white ${
                        isHuman ? 'bg-amber-600' : 'bg-primary'
                      }`}
                    >
                      {isHuman ? 'TÚ' : 'IA'}
                    </div>
                  )}

                  <div
                    className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-xs shadow-sm leading-relaxed ${
                      isLead
                        ? 'bg-card border border-border/80 text-foreground rounded-tl-none dark:bg-zinc-900'
                        : isHuman
                        ? 'bg-amber-600 text-white rounded-tr-none'
                        : 'bg-primary text-primary-foreground rounded-tr-none'
                    }`}
                  >
                    <p>{m.text}</p>
                    <span className="mt-1 block text-right text-[9px] opacity-70">
                      {m.timestamp}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Input de Respuesta */}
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
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder={
                  activeConv.humanTakeover
                    ? 'Escribe como ejecutivo de ventas humano...'
                    : 'Enviar mensaje manual (activará el control humano)...'
                }
                className="flex-1 rounded-xl border border-border/80 bg-background px-3.5 py-2 text-xs text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button
                type="submit"
                disabled={!replyText.trim()}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm hover:opacity-90 disabled:opacity-50 transition-opacity"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        {/* COLUMNA 3: Ficha Rápida del Lead & Notas (3 cols) */}
        <div className="lg:col-span-3 flex flex-col rounded-2xl border border-border/80 bg-card shadow-sm dark:border-zinc-800 dark:bg-zinc-950/70 p-4 overflow-y-auto space-y-4">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Ficha Inteligente del Prospecto
            </h3>
            
            {/* Score IA */}
            <div className="mt-3 rounded-xl border border-border/80 bg-muted/30 p-3 flex items-center justify-between dark:bg-zinc-900/60">
              <div>
                <p className="text-[10px] font-bold text-muted-foreground uppercase">Calificación IA</p>
                <p className="text-lg font-black text-foreground">{activeConv.aiScore}/100</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-orange-500 to-amber-500 text-white shadow">
                <Flame className="h-5 w-5" />
              </div>
            </div>
          </div>

          {/* Resumen IA */}
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-3 space-y-1">
            <p className="text-[10px] font-bold text-primary flex items-center gap-1 uppercase">
              <Sparkles className="h-3 w-3" /> Resumen Ejecutivo IA
            </p>
            <p className="text-xs text-foreground leading-relaxed">{activeConv.aiSummary}</p>
          </div>

          {/* Datos de Contacto */}
          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Presupuesto:</span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">{activeConv.budget}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Teléfono:</span>
              <a
                href={`https://wa.me/${activeConv.phone.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="font-bold text-primary flex items-center gap-1 hover:underline"
              >
                {activeConv.phone} <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Email:</span>
              <span className="font-semibold text-foreground">{activeConv.email}</span>
            </div>
          </div>

          {/* Selector de Estado en el Pipeline */}
          <div className="space-y-1.5 pt-2 border-t border-border/60">
            <label className="text-[11px] font-bold text-muted-foreground uppercase">
              Etapa en el CRM
            </label>
            <select
              value={activeConv.status}
              onChange={(e) => handleUpdateStatus(e.target.value as any)}
              className="w-full rounded-xl border border-border/80 bg-background px-3 py-2 text-xs font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="new">Nuevo Lead</option>
              <option value="qualified">Lead Calificado</option>
              <option value="contacted">En Negociación / Demo</option>
              <option value="won">Ganado / Cerrado</option>
              <option value="lost">Descartado</option>
            </select>
          </div>

          {/* Notas Internas */}
          <div className="space-y-2 pt-2 border-t border-border/60">
            <label className="text-[11px] font-bold text-muted-foreground uppercase">
              Notas del Vendedor
            </label>
            <div className="space-y-1.5">
              {activeConv.notes.map((note, idx) => (
                <div key={idx} className="rounded-lg bg-muted/40 p-2 text-xs text-foreground dark:bg-zinc-900/60">
                  {note}
                </div>
              ))}
            </div>

            <div className="flex items-center gap-1.5 mt-2">
              <input
                type="text"
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="Añadir nota interna..."
                className="flex-1 rounded-lg border border-border/80 bg-background px-2.5 py-1.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button
                type="button"
                onClick={handleAddNote}
                className="rounded-lg bg-primary px-2.5 py-1.5 text-xs font-bold text-primary-foreground shadow-sm hover:opacity-90"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
