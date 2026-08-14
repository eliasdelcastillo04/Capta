'use client';

import React, { useState, useEffect } from 'react';
import { Lead, LeadPriority, LeadStatus } from '@/lib/types/database.types';
import { KanbanColumn } from './KanbanColumn';
import { LeadTableView } from './LeadTableView';
import { LeadDetailModal } from './LeadDetailModal';
import { CommandPalette } from './CommandPalette';
import {
  Search,
  Plus,
  RefreshCw,
  LayoutGrid,
  List,
  Download,
  Filter,
  Flame,
  Sparkles,
  Command,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

interface KanbanBoardProps {
  initialLeads: Lead[];
  tenantId: string;
}

const COLUMNS: LeadStatus[] = ['nuevo', 'contactado', 'reunion', 'cerrado'];

export function KanbanBoard({ initialLeads, tenantId }: KanbanBoardProps) {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [viewMode, setViewMode] = useState<'kanban' | 'table'>('kanban');
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'alta' | 'media'>('all');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isCreatingLead, setIsCreatingLead] = useState(false);
  const [targetColumnStatus, setTargetColumnStatus] = useState<LeadStatus>('nuevo');
  const [newLeadForm, setNewLeadForm] = useState({
    name: '',
    phone: '',
    budget: '',
    ai_summary: '',
    priority: 'alta' as LeadPriority,
  });
  const [isRefreshing, setIsRefreshing] = useState(false);

  const supabase = createClient();

  // Escucha de atajo de teclado Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Filtrado reactivo por término de búsqueda y prioridad
  const filteredLeads = leads.filter((lead) => {
    const q = searchQuery.toLowerCase();
    const matchesQuery =
      lead.name.toLowerCase().includes(q) ||
      lead.phone.toLowerCase().includes(q) ||
      (lead.ai_summary && lead.ai_summary.toLowerCase().includes(q)) ||
      (lead.budget && lead.budget.toLowerCase().includes(q));

    if (!matchesQuery) return false;

    if (priorityFilter === 'alta') {
      return lead.priority === 'alta' || (lead.budget && lead.budget.includes('50'));
    }
    if (priorityFilter === 'media') {
      return lead.priority === 'media';
    }
    return true;
  });

  // Drag & Drop Handlers
  const handleDragStart = (e: React.DragEvent, leadId: string) => {
    e.dataTransfer.setData('text/plain', leadId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDrop = async (e: React.DragEvent, targetStatus: LeadStatus) => {
    const leadId = e.dataTransfer.getData('text/plain');
    if (!leadId) return;

    await updateLeadStatus(leadId, targetStatus);
  };

  const updateLeadStatus = async (leadId: string, newStatus: LeadStatus) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, status: newStatus } : l))
    );

    if (selectedLead && selectedLead.id === leadId) {
      setSelectedLead((prev) => (prev ? { ...prev, status: newStatus } : null));
    }

    try {
      const { error } = await supabase
        .from('leads')
        .update({ status: newStatus })
        .eq('id', leadId);

      if (error) {
        console.warn('Aviso al actualizar en Supabase:', error.message);
      }
    } catch (err) {
      console.error('Error al persistir cambio de estado:', err);
    }
  };

  const handleDeleteLead = async (leadId: string) => {
    setLeads((prev) => prev.filter((l) => l.id !== leadId));
    try {
      await supabase.from('leads').delete().eq('id', leadId);
    } catch (err) {
      console.error('Error al eliminar lead:', err);
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      const { data, error } = await supabase
        .from('leads')
        .select('*')
        .order('created_at', { ascending: false });

      if (data && !error) {
        setLeads(data as Lead[]);
      }
    } catch (err) {
      console.error('Error al refrescar:', err);
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleCreateLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLeadForm.name || !newLeadForm.phone) return;

    const newLead: Lead = {
      id: crypto.randomUUID ? crypto.randomUUID() : `lead-${Date.now()}`,
      tenant_id: tenantId,
      name: newLeadForm.name,
      phone: newLeadForm.phone,
      budget: newLeadForm.budget || '$20,000 USD',
      ai_summary: newLeadForm.ai_summary || 'Prospecto registrado manualmente desde el panel comercial.',
      status: targetColumnStatus,
      priority: newLeadForm.priority,
      created_at: new Date().toISOString(),
    };

    setLeads((prev) => [newLead, ...prev]);
    setIsCreatingLead(false);
    setNewLeadForm({ name: '', phone: '', budget: '', ai_summary: '', priority: 'alta' });

    try {
      await supabase.from('leads').insert({
        id: newLead.id,
        tenant_id: tenantId,
        name: newLead.name,
        phone: newLead.phone,
        budget: newLead.budget,
        ai_summary: newLead.ai_summary,
        status: newLead.status,
      });
    } catch (err) {
      console.warn('Inserción en modo local:', err);
    }
  };

  // Exportar leads a CSV
  const handleExportCSV = () => {
    const headers = ['ID', 'Nombre', 'Telefono', 'Presupuesto', 'Estado', 'Resumen IA', 'Fecha'];
    const rows = leads.map((l) => [
      l.id,
      `"${l.name.replace(/"/g, '""')}"`,
      `"${l.phone}"`,
      `"${l.budget || ''}"`,
      l.status,
      `"${(l.ai_summary || '').replace(/"/g, '""')}"`,
      l.created_at,
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `leads_export_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Barra de Control y Filtros */}
      <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between bg-card/60 p-3.5 rounded-2xl border border-border/80 dark:bg-zinc-950/60 dark:border-zinc-800">
        {/* Búsqueda y Shortcut */}
        <div className="relative flex-1 max-w-lg">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por nombre, teléfono o resumen..."
            className="w-full rounded-xl border border-border bg-background py-2 pl-10 pr-20 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
          <button
            onClick={() => setIsCommandOpen(true)}
            className="hidden sm:flex absolute right-2.5 top-1/2 -translate-y-1/2 items-center gap-1 rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground hover:text-foreground"
          >
            <Command className="h-3 w-3" /> K
          </button>
        </div>

        {/* Botones de Control: Vistas, Filtros, Exportar y Nuevo */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Selector de Prioridad */}
          <div className="flex items-center rounded-xl bg-muted/60 p-1 border border-border/60">
            <button
              onClick={() => setPriorityFilter('all')}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                priorityFilter === 'all'
                  ? 'bg-card text-foreground shadow-sm dark:bg-zinc-800'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Todos
            </button>
            <button
              onClick={() => setPriorityFilter('alta')}
              className={`flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                priorityFilter === 'alta'
                  ? 'bg-card text-red-500 shadow-sm dark:bg-zinc-800'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Flame className="h-3 w-3" /> Alta Prioridad
            </button>
          </div>

          {/* Toggle Vista (Kanban vs Tabla) */}
          <div className="flex items-center rounded-xl bg-muted/60 p-1 border border-border/60">
            <button
              onClick={() => setViewMode('kanban')}
              className={`rounded-lg p-1.5 transition-all ${
                viewMode === 'kanban'
                  ? 'bg-card text-primary shadow-sm dark:bg-zinc-800'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              title="Vista Tablero Kanban"
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`rounded-lg p-1.5 transition-all ${
                viewMode === 'table'
                  ? 'bg-card text-primary shadow-sm dark:bg-zinc-800'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              title="Vista Lista / Tabla"
            >
              <List className="h-4 w-4" />
            </button>
          </div>

          {/* Exportar CSV */}
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-2 text-xs font-semibold text-foreground hover:bg-accent transition-colors dark:bg-zinc-900"
            title="Exportar base de leads en CSV"
          >
            <Download className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Exportar CSV</span>
          </button>

          {/* Actualizar */}
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="rounded-xl border border-border bg-card p-2 text-foreground hover:bg-accent transition-colors dark:bg-zinc-900 disabled:opacity-50"
            title="Actualizar datos"
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>

          {/* Nuevo Lead */}
          <button
            onClick={() => {
              setTargetColumnStatus('nuevo');
              setIsCreatingLead(true);
            }}
            className="flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-bold text-primary-foreground shadow hover:bg-primary/90 transition-all hover:scale-105 active:scale-95"
          >
            <Plus className="h-4 w-4" />
            <span>Nuevo Lead</span>
          </button>
        </div>
      </div>

      {/* Renderizado de Vistas */}
      {viewMode === 'kanban' ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {COLUMNS.map((status) => (
            <KanbanColumn
              key={status}
              status={status}
              leads={filteredLeads.filter((l) => l.status === status)}
              onDragStart={handleDragStart}
              onDrop={handleDrop}
              onLeadClick={(lead) => {
                setSelectedLead(lead);
                setIsModalOpen(true);
              }}
              onQuickAdd={(st) => {
                setTargetColumnStatus(st);
                setIsCreatingLead(true);
              }}
            />
          ))}
        </div>
      ) : (
        <LeadTableView
          leads={filteredLeads}
          onLeadClick={(lead) => {
            setSelectedLead(lead);
            setIsModalOpen(true);
          }}
          onStatusChange={updateLeadStatus}
        />
      )}

      {/* Modal de Detalle / Edición */}
      <LeadDetailModal
        lead={selectedLead}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedLead(null);
        }}
        onStatusChange={updateLeadStatus}
        onDelete={handleDeleteLead}
      />

      {/* Command Palette Modal (Cmd+K) */}
      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        leads={leads}
        onSelectLead={(lead) => {
          setSelectedLead(lead);
          setIsModalOpen(true);
        }}
      />

      {/* Modal de Creación de Lead */}
      {isCreatingLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 animate-fade-in">
          <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 animate-scale-in">
            <h3 className="text-lg font-bold text-foreground mb-1">Añadir Nuevo Prospecto</h3>
            <p className="text-xs text-muted-foreground mb-4">
              Registra manualmente un lead en el estado &ldquo;{targetColumnStatus}&rdquo;
            </p>

            <form onSubmit={handleCreateLead} className="space-y-3.5">
              <div>
                <label className="text-xs font-semibold text-muted-foreground">Nombre Completo *</label>
                <input
                  type="text"
                  required
                  value={newLeadForm.name}
                  onChange={(e) => setNewLeadForm({ ...newLeadForm, name: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground focus:ring-2 focus:ring-primary/40"
                  placeholder="Ej. Rodrigo Santoro"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-muted-foreground">Teléfono de Contacto *</label>
                <input
                  type="text"
                  required
                  value={newLeadForm.phone}
                  onChange={(e) => setNewLeadForm({ ...newLeadForm, phone: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground focus:ring-2 focus:ring-primary/40"
                  placeholder="Ej. +56 9 7654 3210"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-semibold text-muted-foreground">Presupuesto</label>
                  <input
                    type="text"
                    value={newLeadForm.budget}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, budget: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground focus:ring-2 focus:ring-primary/40"
                    placeholder="$25,000 USD"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted-foreground">Prioridad</label>
                  <select
                    value={newLeadForm.priority}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, priority: e.target.value as LeadPriority })}
                    className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground focus:ring-2 focus:ring-primary/40"
                  >
                    <option value="alta">Alta</option>
                    <option value="media">Media</option>
                    <option value="baja">Normal</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-muted-foreground">Resumen de Requerimiento</label>
                <textarea
                  rows={3}
                  value={newLeadForm.ai_summary}
                  onChange={(e) => setNewLeadForm({ ...newLeadForm, ai_summary: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground focus:ring-2 focus:ring-primary/40"
                  placeholder="Necesidad comercial del cliente..."
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-border">
                <button
                  type="button"
                  onClick={() => setIsCreatingLead(false)}
                  className="rounded-xl bg-secondary px-4 py-2 text-xs font-semibold text-secondary-foreground hover:bg-secondary/80"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-primary px-4 py-2 text-xs font-bold text-primary-foreground hover:bg-primary/90"
                >
                  Guardar Prospecto
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
