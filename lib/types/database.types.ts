export type LeadStatus = 'nuevo' | 'contactado' | 'reunion' | 'cerrado';
export type LeadPriority = 'alta' | 'media' | 'baja';

export interface Tenant {
  id: string;
  name: string;
  created_at: string;
}

export interface Profile {
  id: string;
  tenant_id: string;
  full_name: string | null;
  email: string | null;
  role: 'admin' | 'agent' | 'viewer';
  created_at: string;
}

export interface Lead {
  id: string;
  tenant_id: string;
  name: string;
  phone: string;
  budget: string | null;
  ai_summary: string | null;
  status: LeadStatus;
  priority?: LeadPriority;
  email?: string | null;
  company?: string | null;
  notes?: string | null;
  assigned_to?: string | null;
  created_at: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp?: number;
}

export interface LeadExtraction {
  isComplete: boolean;
  name?: string;
  phone?: string;
  budget?: string;
  ai_summary?: string;
}
