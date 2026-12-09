'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  MessageSquare,
  X,
  Send,
  Bot,
  User,
  Sparkles,
  CheckCircle2,
  ChevronDown,
  RotateCcw,
  Volume2,
  VolumeX,
  Phone,
  DollarSign,
  UserCheck,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ChatMessage, Lead } from '@/lib/types/database.types';
import { persistNewLead } from '@/lib/leads-store';

interface ChatWidgetProps {
  tenantId?: string;
  botName?: string;
  companyName?: string;
  initialMessage?: string;
  className?: string;
}

const QUICK_SUGGESTIONS = [
  'Quiero una demo de la plataforma 🚀',
  '¿Cómo funciona la captura con IA?',
  'Consultar precios y planes B2B',
];

export function ChatWidget({
  tenantId,
  botName = 'SDR IA Assistant',
  companyName = 'LeadAI Solutions',
  initialMessage = '¡Hola! 👋 Soy el asesor comercial de LeadAI. ¿Qué tipo de solución estás buscando para tu empresa hoy?',
  className,
}: ChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: initialMessage,
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isQualified, setIsQualified] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [capturedData, setCapturedData] = useState<{
    name?: string;
    phone?: string;
    budget?: string;
  }>({});

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [isOpen, messages, isLoading]);

  // Reproducir sonido sutil con Web Audio API
  const playChime = () => {
    if (!soundEnabled || typeof window === 'undefined') return;
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12); // A5
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.2);
    } catch {}
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: Date.now().toString(),
        role: 'assistant',
        content: initialMessage,
        timestamp: Date.now(),
      },
    ]);
    setIsQualified(false);
    setCapturedData({});
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: Date.now(),
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    const assistantMsgId = (Date.now() + 1).toString();
    setMessages((prev) => [
      ...prev,
      {
        id: assistantMsgId,
        role: 'assistant',
        content: '',
        timestamp: Date.now(),
      },
    ]);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages.map(({ role, content }) => ({ role, content })),
          tenantId,
        }),
      });

      if (!response.ok) {
        throw new Error('Error al conectar con el asistente');
      }

      if (!response.body) return;

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let streamedText = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        streamedText += chunk;

        // Limpiar JSON si está presente para no mostrar código crudo
        const cleanDisplay = streamedText.replace(/```json[\s\S]*?```/g, '').trim();

        if (streamedText.includes('"lead_qualified": true')) {
          setIsQualified(true);
          try {
            const match = streamedText.match(/```json\s*([\s\S]*?)\s*```/);
            if (match && match[1]) {
              const parsed = JSON.parse(match[1]);
              setCapturedData({
                name: parsed.name,
                phone: parsed.phone,
                budget: parsed.budget,
              });

              // Guardar y notificar al CRM en tiempo real
              const newLeadObj: Lead = {
                id: `lead-${Date.now()}`,
                tenant_id: tenantId || 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
                name: parsed.name,
                phone: parsed.phone,
                budget: parsed.budget || '$20,000 USD',
                ai_summary: parsed.ai_summary || 'Prospecto calificado por SDR IA.',
                status: 'nuevo',
                priority: parsed.budget && parsed.budget.includes('50') ? 'alta' : 'media',
                created_at: new Date().toISOString(),
              };
              persistNewLead(newLeadObj);
            }
          } catch {}
        }

        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantMsgId ? { ...msg, content: cleanDisplay || '...' } : msg
          )
        );
      }
      playChime();
    } catch (error) {
      console.error('Error en ChatWidget:', error);
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMsgId
            ? {
                ...msg,
                content:
                  'Ocurrió un error temporal al responder. Por favor intenta escribir tu mensaje nuevamente.',
              }
            : msg
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Cálculo de progreso de calificación (3 pasos: Nombre, Teléfono, Presupuesto)
  const stepsCount =
    (capturedData.name ? 1 : 0) +
    (capturedData.phone ? 1 : 0) +
    (capturedData.budget ? 1 : 0);
  const progressPercent = isQualified ? 100 : Math.min(Math.round((stepsCount / 3) * 100), 90);

  return (
    <div className={cn('fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-50 flex flex-col items-end', className)}>
      {/* Ventana de Chat Flotante */}
      {isOpen && (
        <div className="mb-2 sm:mb-3 flex h-[82vh] max-h-[580px] w-[390px] max-w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-2xl border border-border/90 bg-card shadow-2xl transition-all duration-300 animate-fade-in-up dark:border-zinc-800 dark:bg-zinc-950">
          {/* Header */}
          <div className="flex items-center justify-between bg-zinc-900 px-4 py-3 text-white dark:bg-zinc-950 border-b border-zinc-800">
            <div className="flex items-center space-x-3">
              <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 font-semibold text-white shadow-md">
                <Bot className="h-5 w-5" />
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-zinc-900" />
              </div>
              <div>
                <h3 className="text-sm font-semibold tracking-tight leading-none">{botName}</h3>
                <p className="mt-1 text-[11px] text-zinc-400 flex items-center gap-1">
                  <Sparkles className="h-3 w-3 text-blue-400" /> {companyName} • En línea
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 text-zinc-400">
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="rounded-lg p-1.5 hover:bg-zinc-800 hover:text-white transition-colors"
                title={soundEnabled ? 'Silenciar sonidos' : 'Activar sonidos'}
              >
                {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4 opacity-60" />}
              </button>

              <button
                onClick={handleResetChat}
                className="rounded-lg p-1.5 hover:bg-zinc-800 hover:text-white transition-colors"
                title="Reiniciar conversación"
              >
                <RotateCcw className="h-4 w-4" />
              </button>

              <button
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-1.5 hover:bg-zinc-800 hover:text-white transition-colors"
                title="Minimizar chat"
              >
                <ChevronDown className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Barra de Progreso de Calificación del Prospecto */}
          <div className="bg-muted/40 px-4 py-2 border-b border-border/60">
            <div className="flex items-center justify-between text-[11px] font-medium text-muted-foreground mb-1.5">
              <span className="flex items-center gap-1.5">
                <UserCheck className="h-3.5 w-3.5 text-primary" />
                <span>Calificación de Prospecto</span>
              </span>
              <span className="font-semibold text-foreground">{progressPercent}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-border/80">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-emerald-500 transition-all duration-500 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Banner de Lead Calificado si se completa */}
          {isQualified && (
            <div className="flex items-center gap-2 bg-emerald-500/10 border-b border-emerald-500/20 px-4 py-2.5 text-xs font-medium text-emerald-600 dark:text-emerald-400 animate-fade-in">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>¡Prospecto registrado exitosamente en el CRM!</span>
            </div>
          )}

          {/* Historial de Mensajes */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-background/50">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={cn('flex items-end gap-2', isUser ? 'justify-end' : 'justify-start')}
                >
                  {!isUser && (
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary border border-primary/20 shadow-sm">
                      <Bot className="h-4 w-4" />
                    </div>
                  )}
                  <div
                    className={cn(
                      'max-w-[82%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-sm transition-all',
                      isUser
                        ? 'rounded-br-none bg-primary text-primary-foreground font-normal'
                        : 'rounded-bl-none bg-card text-foreground border border-border/80 dark:bg-zinc-900/90 dark:border-zinc-800'
                    )}
                  >
                    {msg.content || (
                      <span className="inline-flex gap-1 items-center text-muted-foreground py-1">
                        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.3s]" />
                        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.15s]" />
                        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current" />
                      </span>
                    )}
                  </div>
                  {isUser && (
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-zinc-800 text-zinc-300 shadow-sm">
                      <User className="h-4 w-4" />
                    </div>
                  )}
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Sugerencias Rápidas de Conversación (Chips) */}
          {messages.length <= 2 && !isLoading && (
            <div className="px-3 py-2 border-t border-border/40 bg-muted/20 flex flex-wrap gap-1.5">
              {QUICK_SUGGESTIONS.map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(chip)}
                  className="rounded-lg border border-border/70 bg-card px-2.5 py-1 text-[11px] font-medium text-foreground hover:bg-primary/10 hover:border-primary/40 hover:text-primary transition-all dark:bg-zinc-900"
                >
                  {chip}
                </button>
              ))}
            </div>
          )}

          {/* Formulario de Entrada */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2 border-t border-border bg-card p-3 dark:bg-zinc-950"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribe tu consulta o datos..."
              disabled={isLoading}
              className="flex-1 rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md transition-all hover:bg-primary/90 hover:scale-105 active:scale-95 disabled:pointer-events-none disabled:opacity-40"
              aria-label="Enviar mensaje"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Botón Flotante con Tooltip Desplegable */}
      <div className="flex items-center gap-3">
        {!isOpen && (
          <div
            onClick={() => setIsOpen(true)}
            className="hidden sm:flex cursor-pointer items-center gap-2 rounded-2xl border border-border/80 bg-card px-3.5 py-2 text-xs font-medium text-foreground shadow-lg backdrop-blur hover:bg-accent transition-all animate-fade-in dark:bg-zinc-900 dark:border-zinc-800"
          >
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>¿Dudas sobre el CRM? Habla con nuestro SDR IA</span>
          </div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            'group relative flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 focus:outline-none focus:ring-4 focus:ring-primary/30',
            isOpen && 'bg-zinc-900 text-white rotate-90 dark:bg-zinc-800'
          )}
          aria-label="Abrir asistente de captura de leads con IA"
        >
          {isOpen ? (
            <X className="h-6 w-6 transition-transform" />
          ) : (
            <>
              <MessageSquare className="h-6 w-6" />
              <span className="absolute -top-1 -right-1 flex h-4 w-4">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-4 w-4 rounded-full bg-emerald-500 border-2 border-background" />
              </span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
