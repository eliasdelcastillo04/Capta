'use client';

import React, { useState } from 'react';
import {
  MessageSquare,
  CheckCheck,
  Send,
  Calendar,
  Sparkles,
  Bot,
  User,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  time: string;
  card?: {
    title: string;
    description: string;
    action: string;
  };
}

export function WhatsAppSimulator() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'ai',
      text: '¡Hola! 👋 Soy Sofía de Dapta AI. Vi que estuviste revisando la automatización de llamadas y WhatsApp para tu equipo de ventas. ¿En qué industria operan actualmente?',
      time: '14:20',
    },
  ]);

  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const quickReplies = [
    'Operamos en Real Estate y queremos cualificar compradores.',
    'Somos una agencia SaaS y buscamos agendar demos automáticas.',
    '¿Cómo se sincroniza con HubSpot y WhatsApp?',
  ];

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputVal;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setIsTyping(true);

    setTimeout(() => {
      let replyText = '¡Excelente! Dapta automatiza la respuesta inmediata en menos de 5 segundos, califica el presupuesto del cliente y lo registra directo en tu CRM.';
      let card = undefined;

      if (text.toLowerCase().includes('real estate') || text.toLowerCase().includes('comprador')) {
        replyText = 'Para Real Estate, nuestro agente identifica el rango de inversión del comprador, la zona de interés y programa el recorrido con el broker.';
        card = {
          title: '🗓️ Recorrido Virtual Agendado',
          description: 'Sincronizado con Google Calendar & HubSpot CRM.',
          action: 'Confirmar Asistencia',
        };
      } else if (text.toLowerCase().includes('demo') || text.toLowerCase().includes('saas')) {
        replyText = 'Perfecto para SaaS. Nuestro agente envía el link de Demo interactiva y responde preguntas técnicas sobre API y seguridad.';
        card = {
          title: '⚡ Demo Técnica VIP 1-1',
          description: 'Sesión asignada con Solutions Engineer.',
          action: 'Ver Invitación',
        };
      }

      const aiReply: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        card,
      };

      setMessages((prev) => [...prev, aiReply]);
      setIsTyping(false);
    }, 1400);
  };

  return (
    <div className="mx-auto w-full max-w-[340px] xs:max-w-sm sm:max-w-md overflow-hidden rounded-3xl border border-slate-700 bg-slate-950 shadow-2xl">
      {/* Smartphone Top Notch & WhatsApp Header */}
      <div className="bg-[#0b141a] px-3.5 py-3 border-b border-white/[0.08] flex items-center justify-between text-white">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="relative flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white font-bold shadow-md">
            <Bot className="h-5 w-5" />
            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-400 border-2 border-slate-900" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 font-bold text-xs sm:text-sm">
              <span>Capta AI Sales Agent</span>
              <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-500 text-[9px] text-white">
                ✓
              </span>
            </div>
            <div className="text-[10px] sm:text-[11px] text-emerald-400 font-mono flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>en línea 24/7 (Sincronizado)</span>
            </div>
          </div>
        </div>

        <span className="hidden xs:inline-block rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] text-slate-300">
          WHATSAPP API
        </span>
      </div>

      {/* WhatsApp Chat Screen */}
      <div
        className="h-80 sm:h-96 overflow-y-auto p-3.5 sm:p-4 space-y-3 bg-[#080d11] bg-opacity-95"
        style={{
          backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      >
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'} animate-fade-in`}
          >
            <div
              className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed shadow-md ${
                m.sender === 'user'
                  ? 'bg-emerald-700 text-white rounded-br-none'
                  : 'bg-slate-900 text-slate-200 border border-white/[0.08] rounded-bl-none'
              }`}
            >
              <p>{m.text}</p>

              {/* Card Attachments inside WhatsApp */}
              {m.card && (
                <div className="mt-2.5 rounded-xl bg-slate-950 p-2.5 border border-emerald-500/30 text-white space-y-1.5">
                  <div className="font-bold text-emerald-400 text-xs">{m.card.title}</div>
                  <div className="text-[11px] text-slate-300">{m.card.description}</div>
                  <div className="pt-1">
                    <span className="inline-block w-full text-center rounded-lg bg-emerald-600 py-1 font-semibold text-[11px] text-white">
                      {m.card.action}
                    </span>
                  </div>
                </div>
              )}

              <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-slate-400 font-mono">
                <span>{m.time}</span>
                {m.sender === 'user' && <CheckCheck className="h-3.5 w-3.5 text-sky-400" />}
              </div>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-1.5 rounded-xl bg-slate-900/90 px-3 py-2 text-xs text-slate-400 w-fit border border-white/[0.05]">
            <span className="font-mono text-[10px]">Sofía está respondiendo</span>
            <span className="flex gap-0.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-bounce" />
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-bounce [animation-delay:0.2s]" />
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-bounce [animation-delay:0.4s]" />
            </span>
          </div>
        )}
      </div>

      {/* Quick Replies */}
      <div className="border-t border-white/[0.08] bg-[#0b141a] p-3 space-y-2">
        <div className="text-[10px] font-mono text-slate-400 uppercase">Respuestas Rápidas de Prueba:</div>
        <div className="flex flex-wrap gap-1.5">
          {quickReplies.map((q, i) => (
            <button
              key={i}
              onClick={() => handleSend(q)}
              className="rounded-full bg-slate-900 px-2.5 py-1 text-[11px] text-slate-300 border border-white/[0.08] hover:border-emerald-500 hover:text-white transition-colors"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="flex items-center gap-2 pt-2">
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Escribe un mensaje de prueba..."
            className="flex-1 rounded-xl bg-slate-900 px-3 py-2 text-xs text-white placeholder-slate-500 outline-none border border-white/[0.08] focus:border-emerald-500"
          />
          <button
            onClick={() => handleSend()}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white hover:bg-emerald-500 transition-colors shadow-md"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
