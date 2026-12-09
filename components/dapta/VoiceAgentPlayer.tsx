'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  Radio,
  Sparkles,
  PhoneCall,
  CheckCircle2,
  Zap,
} from 'lucide-react';

interface VoiceSample {
  id: string;
  title: string;
  role: string;
  industry: string;
  latency: string;
  dialogue: { speaker: 'AI' | 'Customer'; text: string; time: number }[];
}

const SAMPLES: VoiceSample[] = [
  {
    id: 'inbound-sales',
    title: 'Cualificación de Ventas Inbound B2B',
    role: 'SDR de Voz',
    industry: 'SaaS / Enterprise',
    latency: '240ms',
    dialogue: [
      { speaker: 'AI', text: '¡Hola! Gracias por llamar a TechCloud. Soy Andrea, asesora de IA. ¿Cómo puedo ayudarte hoy con la migración a la nube?', time: 0 },
      { speaker: 'Customer', text: 'Hola Andrea, estamos evaluando soluciones para migrar 50 servidores y necesitamos presupuesto antes del viernes.', time: 3 },
      { speaker: 'AI', text: 'Excelente. Puedo ayudarte con eso ahora mismo. ¿Qué volumen de almacenamiento manejan actualmente y cuál es tu rango de presupuesto estimado?', time: 7 },
      { speaker: 'Customer', text: 'Aproximadamente 40 Terabytes y tenemos $30,000 USD asignados.', time: 12 },
      { speaker: 'AI', text: 'Perfecto, eso encaja con nuestro plan Enterprise. He agendado una llamada con nuestro Arquitecto Principal para mañana a las 10:00 AM. ¿Te envío la confirmación por WhatsApp y correo?', time: 16 },
    ],
  },
  {
    id: 'law-firm',
    title: 'Recepción & Intake de Caso Legal',
    role: 'Asistente Legal',
    industry: 'Colwell Law Group',
    latency: '280ms',
    dialogue: [
      { speaker: 'AI', text: 'Buenas tardes, se ha comunicado con el departamento de admisiones legales. ¿En qué podemos apoyarle con su consulta?', time: 0 },
      { speaker: 'Customer', text: 'Hola, tuve un accidente laboral hace 3 días y la aseguradora no responde mis llamadas.', time: 4 },
      { speaker: 'AI', text: 'Lamento mucho lo sucedido. No se preocupe, tomaremos sus datos de inmediato para que un abogado laboralista revise su caso hoy mismo. ¿Cuál es su nombre completo y número de contacto?', time: 8 },
      { speaker: 'Customer', text: 'Me llamo Carlos Mendoza y mi teléfono es +52 55 4912 3890.', time: 13 },
      { speaker: 'AI', text: 'Gracias Sr. Mendoza. He registrado la urgencia y transferido el expediente prioritario a nuestro equipo de litigios.', time: 17 },
    ],
  },
  {
    id: 'debt-collection',
    title: 'Gestión Amable de Cobranza & Acuerdos',
    role: 'Agente Financiero',
    industry: 'Fintech / Crédito',
    latency: '210ms',
    dialogue: [
      { speaker: 'AI', text: 'Hola Martín, te contacto de CrediPlus respecto a tu saldo pendiente de este mes. Queremos ofrecerte opciones flexibles de pago.', time: 0 },
      { speaker: 'Customer', text: 'Hola, sí, se me complicó el pago esta quincena. ¿Tienen algún descuento si pago esta semana?', time: 5 },
      { speaker: 'AI', text: 'Claro que sí, puedo aplicarte una condonación del 100% de intereses moratorios si abonamos el capital hoy con tarjeta o transferencia.', time: 9 },
      { speaker: 'Customer', text: '¡Excelente! Envíame el link de pago por SMS ahora mismo.', time: 14 },
      { speaker: 'AI', text: 'Listo Martín, enlace de pago seguro enviado con éxito. ¡Muchas gracias por tu compromiso!', time: 17 },
    ],
  },
];

export function VoiceAgentPlayer() {
  const [selectedSample, setSelectedSample] = useState<VoiceSample>(SAMPLES[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const totalDuration = 22; // segundos de muestra

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= totalDuration) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleSelectSample = (sample: VoiceSample) => {
    setSelectedSample(sample);
    setIsPlaying(false);
    setProgress(0);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setProgress(0);
  };

  // Filtrar diálogo según el segundo actual
  const currentLines = selectedSample.dialogue.filter((d) => d.time <= progress);

  return (
    <div className="rounded-3xl border border-white/[0.1] bg-slate-950/80 p-4 sm:p-6 md:p-8 shadow-2xl backdrop-blur-2xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-3 py-1 font-mono text-xs text-blue-400 border border-blue-500/20">
            <Radio className="h-3.5 w-3.5 text-emerald-400 animate-pulse" />
            <span>Escucha a nuestros Agentes de Voz en Acción</span>
          </div>
          <h3 className="mt-2 text-xl sm:text-2xl font-bold text-white tracking-tight">
            Voz Ultra-Humana con Latencia de &lt; 300ms
          </h3>
        </div>

        {/* Latency & Telephony Badges */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 font-mono text-xs">
          <div className="rounded-xl bg-slate-900 px-2.5 py-1.5 sm:px-3 sm:py-2 border border-white/[0.06] text-slate-300">
            <span className="text-slate-500">Latencia:</span>{' '}
            <span className="font-bold text-emerald-400">{selectedSample.latency}</span>
          </div>
          <div className="rounded-xl bg-slate-900 px-2.5 py-1.5 sm:px-3 sm:py-2 border border-white/[0.06] text-slate-300">
            <span className="text-slate-500">Modo:</span>{' '}
            <span className="font-bold text-blue-400">Full-Duplex 24/7</span>
          </div>
        </div>
      </div>

      {/* Tabs Selector */}
      <div className="mt-6 flex overflow-x-auto pb-2 sm:pb-0 sm:flex-wrap gap-2 -mx-1 px-1 sm:mx-0 sm:px-0">
        {SAMPLES.map((sample) => (
          <button
            key={sample.id}
            onClick={() => handleSelectSample(sample)}
            className={`shrink-0 rounded-xl px-3.5 py-2 sm:px-4 sm:py-2.5 text-xs font-semibold transition-all ${
              selectedSample.id === sample.id
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 font-bold'
                : 'bg-slate-900/80 text-slate-400 hover:bg-slate-800 hover:text-white border border-white/[0.05]'
            }`}
          >
            <span>{sample.title}</span>
            <span className="ml-1.5 font-mono text-[10px] opacity-75">({sample.industry})</span>
          </button>
        ))}
      </div>

      {/* Audio Waveform & Player Console */}
      <div className="mt-6 rounded-2xl border border-white/[0.08] bg-slate-900/70 p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              onClick={togglePlay}
              className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-xl shadow-blue-500/30 hover:scale-105 transition-transform"
            >
              {isPlaying ? <Pause className="h-5 w-5 sm:h-6 sm:w-6 fill-white" /> : <Play className="h-5 w-5 sm:h-6 sm:w-6 fill-white ml-0.5" />}
            </button>

            <div>
              <div className="text-sm font-bold text-white leading-tight">{selectedSample.title}</div>
              <div className="font-mono text-[11px] sm:text-xs text-slate-400 mt-0.5">
                Rol: {selectedSample.role} • Muestra interactiva
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4 border-t border-white/[0.05] sm:border-0 pt-3 sm:pt-0">
            {/* Animated Equalizer Waveform */}
            <div className="flex items-center gap-1 h-7 sm:h-8">
              {[...Array(14)].map((_, i) => (
                <div
                  key={i}
                  style={{
                    height: isPlaying ? `${Math.max(15, Math.sin(i + progress * 2) * 100)}%` : '20%',
                    transition: 'height 0.15s ease',
                  }}
                  className={`w-1 rounded-full ${
                    isPlaying ? 'bg-gradient-to-t from-blue-500 to-indigo-400' : 'bg-slate-700'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleReset}
              className="rounded-lg p-2 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              title="Reiniciar muestra"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-6 flex items-center gap-3 font-mono text-xs text-slate-400">
          <span>0:{progress < 10 ? `0${progress}` : progress}</span>
          <div className="relative h-2 flex-1 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="absolute left-0 top-0 h-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-300"
              style={{ width: `${(progress / totalDuration) * 100}%` }}
            />
          </div>
          <span>0:{totalDuration}</span>
        </div>

        {/* Live Conversation Transcript Stream */}
        <div className="mt-6 space-y-3 max-h-60 overflow-y-auto pr-2">
          {currentLines.length === 0 ? (
            <div className="text-center py-6 text-xs text-slate-500 font-mono">
              Presiona el botón de reproducción ▶ para iniciar la llamada simulada de voz con IA.
            </div>
          ) : (
            currentLines.map((line, idx) => (
              <div
                key={idx}
                className={`flex gap-3 text-xs leading-relaxed animate-fade-in ${
                  line.speaker === 'AI' ? 'text-blue-200' : 'text-slate-300'
                }`}
              >
                <span
                  className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[10px] font-bold ${
                    line.speaker === 'AI'
                      ? 'bg-blue-600/30 text-blue-300 border border-blue-500/30'
                      : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {line.speaker === 'AI' ? 'Dapta Voice Agent' : 'Cliente'}
                </span>
                <span className="mt-0.5">{line.text}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
