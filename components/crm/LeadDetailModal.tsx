'use client';

import React, { useState } from 'react';
import {
  X,
  Phone,
  DollarSign,
  Calendar,
  Bot,
  MessageCircle,
  Copy,
  Check,
  Trash2,
  FileText,
  User,
  History,
  Send,
  Building2,
} from 'lucide-react';
import { Lead, LeadStatus } from '@/lib/types/database.types';
import { formatDate, getWhatsAppLink, STATUS_LABELS } from '@/lib/utils';

interface LeadDetailModalProps {
  lead: Lead | null;
  isOpen: boolean;
  onClose: () => void;
  onStatusChange: (leadId: string, newStatus: LeadStatus) => void;
  onDelete?: (leadId: string) => void;
  onUpdateNotes?: (leadId: string, notes: string) => void;
}

export function LeadDetailModal({
  lead,
  isOpen,
  onClose,
  onStatusChange,
  onDelete,
  onUpdateNotes,
}: LeadDetailModalProps) {
  const [activeTab, setActiveTab] = useState<'details' | 'notes' | 'history'>('details');
  const [copied, setCopied] = useState(false);
  const [noteInput, setNoteInput] = useState('');
  const [notesList, setNotesList] = useState<string[]>([]);

  if (!isOpen || !lead) return null;

  const currentStatus = STATUS_LABELS[lead.status] || STATUS_LABELS.nuevo;

  const handleCopyLeadInfo = () => {
    const text = `Prospecto: ${lead.name}\nTeléfono: ${lead.phone}\nPresupuesto: ${lead.budget || 'N/A'}\nResumen: ${lead.ai_summary || 'N/A'}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    const newNote = `${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - ${noteInput.trim()}`;
    setNotesList((prev) => [newNote, ...prev]);
    if (onUpdateNotes) {
      onUpdateNotes(lead.id, newNote);
    }
    setNoteInput('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 animate-fade-in">
      <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 animate-scale-in">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-border px-6 py-4 dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">
              {lead.name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-foreground">{lead.name}</h3>
                <span
                  className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${currentStatus.bg} ${currentStatus.text} ${currentStatus.border}`}
                >
                  {currentStatus.label}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">ID: {lead.id}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-xl p-2 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-border px-6 bg-muted/20 dark:border-zinc-800">
          <button
            onClick={() => setActiveTab('details')}
            className={`flex items-center gap-2 border-b-2 py-3 px-3 text-xs font-semibold transition-all ${
              activeTab === 'details'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            <User className="h-3.5 w-3.5" />
            <span>Datos & Calificación</span>
          </button>

          <button
            onClick={() => setActiveTab('notes')}
            className={`flex items-center gap-2 border-b-2 py-3 px-3 text-xs font-semibold transition-all ${
              activeTab === 'notes'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Notas de Seguimiento ({notesList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`flex items-center gap-2 border-b-2 py-3 px-3 text-xs font-semibold transition-all ${
              activeTab === 'history'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            <History className="h-3.5 w-3.5" />
            <span>Conversación IA</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 max-h-[60vh] overflow-y-auto">
          {activeTab === 'details' && (
            <div className="space-y-5">
              {/* Contact info grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="rounded-xl border border-border/80 bg-muted/40 p-3.5 dark:bg-zinc-900/60">
                  <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 text-primary" />
                      <span>Teléfono de Contacto</span>
                    </span>
                    <a
                      href={getWhatsAppLink(lead.phone, lead.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
                    >
                      <MessageCircle className="h-3 w-3" /> WhatsApp
                    </a>
                  </div>
                  <p className="mt-1 text-base font-bold text-foreground">
                    <a href={`tel:${lead.phone}`} className="hover:underline">
                      {lead.phone}
                    </a>
                  </p>
                </div>

                <div className="rounded-xl border border-border/80 bg-muted/40 p-3.5 dark:bg-zinc-900/60">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <DollarSign className="h-3.5 w-3.5 text-emerald-500" />
                    <span>Presupuesto Estimado</span>
                  </span>
                  <p className="mt-1 text-base font-bold text-emerald-600 dark:text-emerald-400">
                    {lead.budget || 'No especificado'}
                  </p>
                </div>
              </div>

              {/* AI Summary Box */}
              <div className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-4.5 dark:border-blue-500/30">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-blue-600 dark:text-blue-400">
                    <Bot className="h-4 w-4" />
                    <span>Resumen Ejecutivo Generado por el SDR IA</span>
                  </div>
                  <button
                    onClick={handleCopyLeadInfo}
                    className="flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? 'Copiado' : 'Copiar'}</span>
                  </button>
                </div>
                <p className="text-sm leading-relaxed text-foreground/90">
                  {lead.ai_summary || 'Prospecto calificado automáticamente por el agente conversacional.'}
                </p>
              </div>

              {/* Estado Selector */}
              <div className="space-y-2 pt-2">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Mover de Estado en Pipeline:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['nuevo', 'contactado', 'reunion', 'cerrado'] as LeadStatus[]).map((status) => {
                    const cfg = STATUS_LABELS[status];
                    const isSelected = lead.status === status;
                    return (
                      <button
                        key={status}
                        onClick={() => onStatusChange(lead.id, status)}
                        className={`rounded-xl border p-2.5 text-xs font-semibold capitalize transition-all ${
                          isSelected
                            ? 'border-primary bg-primary text-primary-foreground shadow-md scale-[1.02]'
                            : 'border-border bg-card text-muted-foreground hover:bg-accent hover:text-foreground'
                        }`}
                      >
                        {cfg.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notes' && (
            <div className="space-y-4">
              <form onSubmit={handleAddNote} className="flex gap-2">
                <input
                  type="text"
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder="Escribe una nota rápida (ej. Llamar el viernes a las 10am)..."
                  className="flex-1 rounded-xl border border-input bg-background px-3.5 py-2 text-xs text-foreground focus:ring-2 focus:ring-primary/40"
                />
                <button
                  type="submit"
                  disabled={!noteInput.trim()}
                  className="flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-40"
                >
                  <Send className="h-3 w-3" />
                  <span>Añadir</span>
                </button>
              </form>

              <div className="space-y-2.5">
                {notesList.length === 0 ? (
                  <p className="text-xs text-muted-foreground py-6 text-center">
                    Aún no hay notas registradas para este prospecto.
                  </p>
                ) : (
                  notesList.map((note, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-border/70 bg-muted/40 p-3 text-xs text-foreground"
                    >
                      {note}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'history' && (
            <div className="space-y-3 font-sans text-xs">
              <div className="rounded-xl bg-muted/30 p-3 text-muted-foreground border border-border/50">
                <span className="font-semibold text-foreground">SDR IA:</span> ¡Hola! Bienvenido a LeadAI. ¿Qué tipo de solución buscas para tu empresa?
              </div>
              <div className="rounded-xl bg-primary/10 p-3 text-foreground border border-primary/20">
                <span className="font-semibold text-primary">Prospecto ({lead.name}):</span> Hola, nos interesa una solución para calificar leads y automatizar ventas B2B.
              </div>
              <div className="rounded-xl bg-muted/30 p-3 text-muted-foreground border border-border/50">
                <span className="font-semibold text-foreground">SDR IA:</span> Excelente. ¿Cuál es tu presupuesto estimado y teléfono de contacto para que un asesor te muestre una demo?
              </div>
              <div className="rounded-xl bg-primary/10 p-3 text-foreground border border-primary/20">
                <span className="font-semibold text-primary">Prospecto ({lead.name}):</span> Mi teléfono es {lead.phone} y contamos con {lead.budget || '$15,000 USD'}.
              </div>
              <div className="rounded-xl bg-emerald-500/10 p-3 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-medium">
                ✓ Extracción completada. Lead calificado e insertado en el CRM.
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between border-t border-border bg-muted/20 px-6 py-3.5 dark:border-zinc-800">
          {onDelete ? (
            <button
              onClick={() => {
                if (confirm(`¿Eliminar prospecto "${lead.name}"?`)) {
                  onDelete(lead.id);
                  onClose();
                }
              }}
              className="flex items-center gap-1.5 text-xs font-semibold text-destructive hover:underline"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Eliminar Lead</span>
            </button>
          ) : (
            <div />
          )}

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="rounded-xl bg-secondary px-4 py-2 text-xs font-semibold text-secondary-foreground hover:bg-secondary/80 transition-colors"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
