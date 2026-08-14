'use client';

import React from 'react';
import {
  Phone,
  DollarSign,
  Bot,
  GripVertical,
  MessageCircle,
  ExternalLink,
  Clock,
  Flame,
} from 'lucide-react';
import { Lead } from '@/lib/types/database.types';
import { formatTimeAgo, getWhatsAppLink, PRIORITY_LABELS } from '@/lib/utils';

interface LeadCardProps {
  lead: Lead;
  onDragStart: (e: React.DragEvent, leadId: string) => void;
  onClick: (lead: Lead) => void;
}

export function LeadCard({ lead, onDragStart, onClick }: LeadCardProps) {
  const priorityKey = lead.priority || (lead.budget && lead.budget.includes('50') ? 'alta' : 'media');
  const priorityConfig = PRIORITY_LABELS[priorityKey];

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, lead.id)}
      onClick={() => onClick(lead)}
      className="group relative cursor-grab active:cursor-grabbing rounded-2xl border border-border/80 bg-card p-4 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card-hover dark:bg-zinc-900/90 dark:border-zinc-800/90"
    >
      {/* Top row: Priority badge + Drag handle */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <span
          className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${priorityConfig.bg} ${priorityConfig.text} ${priorityConfig.border}`}
        >
          {priorityKey === 'alta' && <Flame className="h-2.5 w-2.5 text-red-500" />}
          {priorityConfig.label}
        </span>

        <div className="flex items-center gap-1 text-muted-foreground">
          <span className="opacity-0 group-hover:opacity-100 transition-opacity">
            <ExternalLink className="h-3.5 w-3.5" />
          </span>
          <GripVertical className="h-4 w-4 opacity-40 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>

      {/* Name */}
      <h4 className="font-bold text-foreground text-sm line-clamp-1 group-hover:text-primary transition-colors">
        {lead.name}
      </h4>

      {/* Contact & Budget metadata */}
      <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
        <div className="flex items-center gap-1 text-muted-foreground font-medium">
          <Phone className="h-3.5 w-3.5 text-primary/70 shrink-0" />
          <span>{lead.phone}</span>
        </div>

        {lead.budget && (
          <div className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded-md">
            <DollarSign className="h-3 w-3 shrink-0" />
            <span>{lead.budget}</span>
          </div>
        )}
      </div>

      {/* AI Summary Box */}
      <div className="mt-3 rounded-xl border border-border/60 bg-muted/40 p-2.5 dark:bg-zinc-950/60 dark:border-zinc-800/60">
        <div className="flex items-center gap-1 text-[11px] font-semibold text-blue-500 dark:text-blue-400 mb-1">
          <Bot className="h-3.5 w-3.5" />
          <span>Calificación IA:</span>
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground line-clamp-2">
          {lead.ai_summary || 'Información calificada por el agente SDR virtual.'}
        </p>
      </div>

      {/* Quick Actions & Footer */}
      <div className="mt-3 flex items-center justify-between border-t border-border/50 pt-2.5 text-[11px] text-muted-foreground">
        <span className="flex items-center gap-1">
          <Clock className="h-3 w-3" />
          <span>{formatTimeAgo(lead.created_at)}</span>
        </span>

        {/* Quick Contact Buttons (Don't bubble to card click) */}
        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
          <a
            href={getWhatsAppLink(lead.phone, lead.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500 hover:text-white transition-all shadow-sm"
            title="Contactar por WhatsApp"
          >
            <MessageCircle className="h-3.5 w-3.5" />
          </a>
          <a
            href={`tel:${lead.phone}`}
            className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all shadow-sm"
            title="Llamar directamente"
          >
            <Phone className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
