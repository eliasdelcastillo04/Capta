import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LeadAI | Sistema B2B de Calificación con IA & Mini-CRM Multitenant',
  description:
    'Califica prospectos en automático con un SDR de IA en tiempo real y gestiona tu pipeline con un Mini-CRM con seguridad Supabase RLS.',
  keywords: ['CRM B2B', 'IA SDR', 'Captura de Leads', 'Supabase RLS', 'Next.js 14', 'Kanban'],
  authors: [{ name: 'LeadAI Team' }],
  icons: {
    icon: '/favicon.svg',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="dark">
      <body className="min-h-screen bg-background font-sans text-foreground antialiased selection:bg-blue-600/25 selection:text-blue-400">
        {children}
      </body>
    </html>
  );
}
