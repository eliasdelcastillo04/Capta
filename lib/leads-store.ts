'use client';

import { Lead, LeadPriority, LeadStatus } from './types/database.types';
import { createClient } from './supabase/client';

const STORAGE_KEY = 'leadai_leads_cache_v1';
export const LEAD_CREATED_EVENT = 'leadai:lead_created';
export const LEAD_UPDATED_EVENT = 'leadai:lead_updated';

export const INITIAL_DEMO_LEADS: Lead[] = [
  {
    id: 'lead-demo-1',
    tenant_id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    name: 'Carlos Mendoza',
    phone: '+56 9 8765 4321',
    budget: '$15,000 USD',
    priority: 'media',
    ai_summary:
      'Director de Operaciones en Fintech. Busca automatizar la calificación de leads para su equipo de ventas B2B de 20 personas.',
    status: 'nuevo',
    notes: 'Primer contacto vía SDR virtual. Interesado en integración con Salesforce.',
    created_at: new Date(Date.now() - 1000 * 60 * 20).toISOString(),
  },
  {
    id: 'lead-demo-2',
    tenant_id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    name: 'Valeria Rojas',
    phone: '+54 9 11 2345 6789',
    budget: '$25,000 USD',
    priority: 'alta',
    ai_summary:
      'VP de Marketing en SaaS de Logística. Requiere captura multicanal en tiempo real con alta tasa de conversión.',
    status: 'contactado',
    notes: 'Contactada por email. Solicitó presentación ejecutiva para comité técnico.',
    created_at: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
  },
  {
    id: 'lead-demo-3',
    tenant_id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    name: 'Andrés Silva',
    phone: '+57 300 123 4567',
    budget: '$50,000 USD',
    priority: 'alta',
    ai_summary:
      'Director Comercial con presupuesto corporativo aprobado. Requiere demostración técnica con el equipo de TI.',
    status: 'reunion',
    notes: 'Reunión agendada para el jueves 15:00 hrs. Asistirán VP y CTO.',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
  },
  {
    id: 'lead-demo-4',
    tenant_id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    name: 'Mariana Torres',
    phone: '+52 55 9876 5432',
    budget: '$30,000 USD',
    priority: 'alta',
    ai_summary:
      'Contrato anual formalizado para captura y calificación en 3 filiales de Latinoamérica.',
    status: 'cerrado',
    notes: 'Firma de contrato completada. Onboarding inicia el próximo lunes.',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
  },
];

/**
 * Obtiene los leads desde Supabase o desde el almacenamiento local persistente
 */
export async function fetchLeads(tenantId?: string): Promise<Lead[]> {
  const supabase = createClient();

  try {
    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false });

    if (data && data.length > 0 && !error) {
      saveLocalLeads(data as Lead[]);
      return data as Lead[];
    }
  } catch (err) {
    // Modo fallback local
  }

  return getLocalLeads();
}

/**
 * Obtiene los leads almacenados en el navegador
 */
export function getLocalLeads(): Lead[] {
  if (typeof window === 'undefined') return INITIAL_DEMO_LEADS;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DEMO_LEADS));
      return INITIAL_DEMO_LEADS;
    }
    return JSON.parse(stored);
  } catch {
    return INITIAL_DEMO_LEADS;
  }
}

/**
 * Guarda los leads en almacenamiento local y emite evento
 */
export function saveLocalLeads(leads: Lead[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
  } catch {}
}

/**
 * Inserta un nuevo lead y propaga el evento a todas las vistas abiertas
 */
export async function persistNewLead(newLead: Lead): Promise<void> {
  // 1. Guardar localmente
  const current = getLocalLeads();
  const updated = [newLead, ...current.filter((l) => l.id !== newLead.id)];
  saveLocalLeads(updated);

  // 2. Transmitir evento a ventanas/componentes
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(LEAD_CREATED_EVENT, { detail: newLead }));
  }

  // 3. Persistir en Supabase si está disponible
  try {
    const supabase = createClient();
    await supabase.from('leads').insert({
      id: newLead.id,
      tenant_id: newLead.tenant_id,
      name: newLead.name,
      phone: newLead.phone,
      budget: newLead.budget,
      ai_summary: newLead.ai_summary,
      status: newLead.status,
    });
  } catch {}
}

/**
 * Actualiza el estado de un lead
 */
export async function persistLeadStatus(leadId: string, newStatus: LeadStatus): Promise<void> {
  const current = getLocalLeads();
  const updated = current.map((l) => (l.id === leadId ? { ...l, status: newStatus } : l));
  saveLocalLeads(updated);

  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent(LEAD_UPDATED_EVENT, { detail: { leadId, status: newStatus } })
    );
  }

  try {
    const supabase = createClient();
    await supabase.from('leads').update({ status: newStatus }).eq('id', leadId);
  } catch {}
}

/**
 * Restablece los datos de demostración
 */
export function resetDemoData(): Lead[] {
  saveLocalLeads(INITIAL_DEMO_LEADS);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(LEAD_CREATED_EVENT, { detail: null }));
  }
  return INITIAL_DEMO_LEADS;
}
