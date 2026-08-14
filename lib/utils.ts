import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { LeadPriority, LeadStatus } from './types/database.types.ts';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('es-ES', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch {
    return dateString;
  }
}

export function formatTimeAgo(dateString: string): string {
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return 'Hace un momento';
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) return `Hace ${diffInMinutes} min`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `Hace ${diffInHours} ${diffInHours === 1 ? 'hora' : 'horas'}`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `Hace ${diffInDays} ${diffInDays === 1 ? 'día' : 'días'}`;
  } catch {
    return 'Reciente';
  }
}

export function getWhatsAppLink(phone: string, leadName: string): string {
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  const message = encodeURIComponent(
    `¡Hola ${leadName}! Te contacto desde LeadAI para dar seguimiento a tu solicitud de información.`
  );
  return `https://wa.me/${cleanPhone}?text=${message}`;
}

export function formatBudget(budgetStr: string | null | undefined): string {
  if (!budgetStr) return 'Por definir';
  return budgetStr;
}

export const STATUS_LABELS: Record<
  LeadStatus,
  { label: string; bg: string; text: string; border: string; dot: string }
> = {
  nuevo: {
    label: 'Nuevo Lead',
    bg: 'bg-blue-500/10 dark:bg-blue-500/15',
    text: 'text-blue-600 dark:text-blue-400',
    border: 'border-blue-200 dark:border-blue-900/60',
    dot: 'bg-blue-500',
  },
  contactado: {
    label: 'Contactado',
    bg: 'bg-amber-500/10 dark:bg-amber-500/15',
    text: 'text-amber-600 dark:text-amber-400',
    border: 'border-amber-200 dark:border-amber-900/60',
    dot: 'bg-amber-500',
  },
  reunion: {
    label: 'Reunión Agendada',
    bg: 'bg-purple-500/10 dark:bg-purple-500/15',
    text: 'text-purple-600 dark:text-purple-400',
    border: 'border-purple-200 dark:border-purple-900/60',
    dot: 'bg-purple-500',
  },
  cerrado: {
    label: 'Cerrado / Ganado',
    bg: 'bg-emerald-500/10 dark:bg-emerald-500/15',
    text: 'text-emerald-600 dark:text-emerald-400',
    border: 'border-emerald-200 dark:border-emerald-900/60',
    dot: 'bg-emerald-500',
  },
};

export const PRIORITY_LABELS: Record<
  LeadPriority,
  { label: string; bg: string; text: string; border: string }
> = {
  alta: {
    label: 'Prioridad Alta',
    bg: 'bg-red-500/10',
    text: 'text-red-600 dark:text-red-400',
    border: 'border-red-500/20',
  },
  media: {
    label: 'Prioridad Media',
    bg: 'bg-amber-500/10',
    text: 'text-amber-600 dark:text-amber-400',
    border: 'border-amber-500/20',
  },
  baja: {
    label: 'Prioridad Normal',
    bg: 'bg-zinc-500/10',
    text: 'text-zinc-600 dark:text-zinc-400',
    border: 'border-zinc-500/20',
  },
};
