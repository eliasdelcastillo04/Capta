'use client';

import React, { useState } from 'react';
import { Lead, LeadStatus } from '@/lib/types/database.types';
import { LeadCard } from './LeadCard';
import { STATUS_LABELS } from '@/lib/utils';
import { Plus } from 'lucide-react';

interface KanbanColumnProps {
  status: LeadStatus;
  leads: Lead[];
  onDragStart: (e: React.DragEvent, leadId: string) => void;
  onDrop: (e: React.DragEvent, targetStatus: LeadStatus) => void;
  onLeadClick: (lead: Lead) => void;
  onQuickAdd?: (status: LeadStatus) => void;
}

export function KanbanColumn({
  status,
  leads,
  onDragStart,
  onDrop,
  onLeadClick,
  onQuickAdd,
}: KanbanColumnProps) {
  const [isOver, setIsOver] = useState(false);
  const config = STATUS_LABELS[status] || STATUS_LABELS.nuevo;

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!isOver) setIsOver(true);
  };

  const handleDragLeave = () => {
    setIsOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsOver(false);
    onDrop(e, status);
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`flex flex-col h-full min-h-[580px] rounded-2xl border transition-all duration-200 ${
        isOver
          ? 'border-primary ring-2 ring-primary/30 bg-primary/5 shadow-glow'
          : 'border-border/70 bg-muted/20 dark:bg-zinc-950/40 dark:border-zinc-800/80'
      }`}
    >
      {/* Column Header */}
      <div className="flex items-center justify-between border-b border-border/70 p-4 dark:border-zinc-800/80">
        <div className="flex items-center gap-2">
          <span className={`h-2.5 w-2.5 rounded-full ${config.dot}`} />
          <h3 className="text-sm font-bold text-foreground tracking-tight">
            {config.label}
          </h3>
        </div>

        <div className="flex items-center gap-1.5">
          <span
            className={`flex h-5 min-w-[20px] items-center justify-center rounded-full px-2 text-[11px] font-bold ${config.bg} ${config.text}`}
          >
            {leads.length}
          </span>
          {onQuickAdd && (
            <button
              onClick={() => onQuickAdd(status)}
              className="rounded-lg p-1 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
              title={`Añadir prospecto en ${config.label}`}
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Cards List */}
      <div className="flex-1 space-y-3.5 p-3 overflow-y-auto">
        {leads.length === 0 ? (
          <div className="flex h-36 flex-col items-center justify-center rounded-xl border border-dashed border-border/70 text-xs text-muted-foreground p-4 text-center">
            <span>Arrastra un prospecto a esta columna</span>
          </div>
        ) : (
          leads.map((lead) => (
            <LeadCard
              key={lead.id}
              lead={lead}
              onDragStart={onDragStart}
              onClick={onLeadClick}
            />
          ))
        )}
      </div>
    </div>
  );
}
