'use client';

import React from 'react';
import {
  Phone,
  DollarSign,
  MessageCircle,
  MoreHorizontal,
  Bot,
  ExternalLink,
  Flame,
} from 'lucide-react';
import { Lead, LeadStatus } from '@/lib/types/database.types';
import { formatDate, getWhatsAppLink, PRIORITY_LABELS, STATUS_LABELS } from '@/lib/utils';

interface LeadTableViewProps {
  leads: Lead[];
  onLeadClick: (lead: Lead) => void;
  onStatusChange: (leadId: string, status: LeadStatus) => void;
}

export function LeadTableView({ leads, onLeadClick, onStatusChange }: LeadTableViewProps) {
  if (leads.length === 0) {
    return (
      <div className="flex h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-border/80 text-sm text-muted-foreground p-8 text-center bg-card/40">
        <p>No se encontraron prospectos con los filtros actuales.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-card dark:border-zinc-800/80">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border/80 bg-muted/40 text-xs font-semibold text-muted-foreground uppercase tracking-wider dark:bg-zinc-950/60">
            <tr>
              <th className="px-5 py-3.5">Prospecto</th>
              <th className="px-5 py-3.5">Contacto</th>
              <th className="px-5 py-3.5">Presupuesto</th>
              <th className="px-5 py-3.5">Resumen IA</th>
              <th className="px-5 py-3.5">Estado</th>
              <th className="px-5 py-3.5">Fecha</th>
              <th className="px-5 py-3.5 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {leads.map((lead) => {
              const statusCfg = STATUS_LABELS[lead.status] || STATUS_LABELS.nuevo;
              const priorityKey =
                lead.priority || (lead.budget && lead.budget.includes('50') ? 'alta' : 'media');
              const priorityCfg = PRIORITY_LABELS[priorityKey];

              return (
                <tr
                  key={lead.id}
                  onClick={() => onLeadClick(lead)}
                  className="group cursor-pointer hover:bg-muted/30 transition-colors"
                >
                  {/* Prospecto */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs">
                        {lead.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <span className="font-semibold text-foreground group-hover:text-primary transition-colors block">
                          {lead.name}
                        </span>
                        <span
                          className={`inline-flex items-center gap-0.5 rounded text-[10px] font-medium px-1.5 py-0.2 ${priorityCfg.bg} ${priorityCfg.text}`}
                        >
                          {priorityKey === 'alta' && <Flame className="h-2.5 w-2.5" />}
                          {priorityCfg.label}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Contacto */}
                  <td className="px-5 py-4 font-mono text-xs text-foreground/90">
                    <div className="flex items-center gap-1.5">
                      <Phone className="h-3 w-3 text-primary/70" />
                      <span>{lead.phone}</span>
                    </div>
                  </td>

                  {/* Presupuesto */}
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1 font-semibold text-xs text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md">
                      <DollarSign className="h-3 w-3" />
                      {lead.budget || 'Por definir'}
                    </span>
                  </td>

                  {/* Resumen IA */}
                  <td className="px-5 py-4 max-w-xs">
                    <p className="text-xs text-muted-foreground line-clamp-1">
                      {lead.ai_summary || 'Calificado por SDR IA.'}
                    </p>
                  </td>

                  {/* Selector de Estado */}
                  <td className="px-5 py-4" onClick={(e) => e.stopPropagation()}>
                    <select
                      value={lead.status}
                      onChange={(e) => onStatusChange(lead.id, e.target.value as LeadStatus)}
                      className={`rounded-lg border px-2.5 py-1 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-primary ${statusCfg.bg} ${statusCfg.text} ${statusCfg.border}`}
                    >
                      <option value="nuevo">Nuevo Lead</option>
                      <option value="contactado">Contactado</option>
                      <option value="reunion">Reunión</option>
                      <option value="cerrado">Cerrado / Ganado</option>
                    </select>
                  </td>

                  {/* Fecha */}
                  <td className="px-5 py-4 text-xs text-muted-foreground whitespace-nowrap">
                    {formatDate(lead.created_at)}
                  </td>

                  {/* Acciones */}
                  <td className="px-5 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-end gap-1.5">
                      <a
                        href={getWhatsAppLink(lead.phone, lead.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500 hover:text-white transition-colors"
                        title="Contactar por WhatsApp"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                      </a>
                      <button
                        onClick={() => onLeadClick(lead)}
                        className="flex h-7 w-7 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                        title="Ver detalle completo"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
