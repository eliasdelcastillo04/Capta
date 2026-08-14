import { createClient } from '@supabase/supabase-js';

// Script de Seeding para Supabase / Local Data
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://bzvmgiebcpdwsiivwmkk.supabase.co';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_5fYgG63LEnsN6v_0JBmLvA_E_7BX4GD';
const tenantId = process.env.NEXT_PUBLIC_DEFAULT_TENANT_ID || 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11';

const DEMO_LEADS = [
  {
    id: 'lead-01',
    tenant_id: tenantId,
    name: 'Carlos Mendoza',
    phone: '+56 9 8765 4321',
    email: 'carlos.mendoza@fintechlatam.com',
    budget: '$15,000 USD',
    priority: 'media',
    ai_summary: 'Director de Operaciones en Fintech. Busca automatizar la calificación de leads para su equipo comercial de 20 personas.',
    status: 'nuevo',
    notes: 'Primer contacto vía SDR virtual. Interesado en integración con Salesforce.',
    created_at: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
  },
  {
    id: 'lead-02',
    tenant_id: tenantId,
    name: 'Valeria Rojas',
    phone: '+54 9 11 2345 6789',
    email: 'vrojas@logisticsaas.io',
    budget: '$25,000 USD',
    priority: 'alta',
    ai_summary: 'VP de Marketing en SaaS de Logística. Requiere captura multicanal en tiempo real con alta tasa de conversión.',
    status: 'nuevo',
    notes: 'Contactada por email. Solicitó presentación ejecutiva para comité técnico.',
    created_at: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
  },
  {
    id: 'lead-03',
    tenant_id: tenantId,
    name: 'Andrés Silva',
    phone: '+57 300 123 4567',
    email: 'andres.silva@b2bcloud.co',
    budget: '$50,000 USD',
    priority: 'alta',
    ai_summary: 'Director Comercial con presupuesto corporativo aprobado. Requiere demostración técnica con el equipo de TI.',
    status: 'contactado',
    notes: 'Llamada inicial completada. Se acordó enviar alcance técnico.',
    created_at: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
  },
  {
    id: 'lead-04',
    tenant_id: tenantId,
    name: 'Mariana Torres',
    phone: '+52 55 9876 5432',
    email: 'mariana.torres@healthtech.mx',
    budget: '$30,000 USD',
    priority: 'alta',
    ai_summary: 'Head of Growth buscando optimizar la conversión de visitas en clientes B2B calificados.',
    status: 'contactado',
    notes: 'Reunión preliminar muy positiva. Tienen 3 sucursales para desplegar.',
    created_at: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
  },
  {
    id: 'lead-05',
    tenant_id: tenantId,
    name: 'Rodrigo Santoro',
    phone: '+55 11 98888 7777',
    email: 'rsantoro@retailenterprise.com.br',
    budget: '$45,000 USD',
    priority: 'alta',
    ai_summary: 'CTO en Retail Enterprise. Evaluando arquitectura de seguridad RLS y latencia de streaming.',
    status: 'reunion',
    notes: 'Demo técnica agendada para el jueves a las 15:00 hrs.',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
  },
  {
    id: 'lead-06',
    tenant_id: tenantId,
    name: 'Elena Benítez',
    phone: '+34 612 345 678',
    email: 'elena.b@iberiainsur.es',
    budget: '$35,000 USD',
    priority: 'media',
    ai_summary: 'Gerente de Ventas en Insurtech España. Interesada en asistente SDR con IA para captura 24/7.',
    status: 'reunion',
    notes: 'Reunión agendada con Director de Cuentas.',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
  },
  {
    id: 'lead-07',
    tenant_id: tenantId,
    name: 'Gabriel Morales',
    phone: '+56 9 7654 3210',
    email: 'gabriel@agrotechcorp.cl',
    budget: '$20,000 USD',
    priority: 'media',
    ai_summary: 'CEO de Agrotech. Busca solución llave en mano para acelerar ciclo de ventas en Q3.',
    status: 'reunion',
    notes: 'Presentación de propuesta comercial final enviada.',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 36).toISOString(),
  },
  {
    id: 'lead-08',
    tenant_id: tenantId,
    name: 'Camila Duarte',
    phone: '+54 9 11 9876 1234',
    email: 'cduarte@edutechglobal.org',
    budget: '$40,000 USD',
    priority: 'alta',
    ai_summary: 'Directora de Expansión. Contrato anual formalizado para captura omnicanal en 3 países.',
    status: 'cerrado',
    notes: 'Contrato firmado. Proceso de onboarding iniciado.',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
  },
  {
    id: 'lead-09',
    tenant_id: tenantId,
    name: 'Felipe Arismendi',
    phone: '+57 311 987 6543',
    email: 'farismendi@miningdigital.co',
    budget: '$60,000 USD',
    priority: 'alta',
    ai_summary: 'VP de Nuevos Negocios. Adquisición de paquete Enterprise multi-sucursal con soporte dedicado.',
    status: 'cerrado',
    notes: 'Pago recibido. Cuenta activada con éxito.',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
  },
  {
    id: 'lead-10',
    tenant_id: tenantId,
    name: 'Lucía Fernández',
    phone: '+52 55 4321 8765',
    email: 'lfernandez@proptechinnovations.mx',
    budget: '$18,000 USD',
    priority: 'baja',
    ai_summary: 'Co-fundadora en Proptech. Calificada por IA para plan B2B Pro.',
    status: 'nuevo',
    notes: 'Recién ingresada a través del widget de la landing page.',
    created_at: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
  },
];

export async function seedDatabase() {
  console.log('🌱 Iniciando inyección de 10 leads B2B de alta calidad...');
  const supabase = createClient(supabaseUrl, supabaseKey);

  try {
    const { error: tenantError } = await supabase
      .from('tenants')
      .upsert({ id: tenantId, name: 'Acme B2B Enterprise' });

    if (tenantError) {
      console.warn('Aviso tenant upsert:', tenantError.message);
    }

    for (const lead of DEMO_LEADS) {
      const { error } = await supabase.from('leads').upsert(lead);
      if (error) {
        console.warn(`Aviso al insertar lead ${lead.name}:`, error.message);
      } else {
        console.log(`✓ Lead insertado: ${lead.name} (${lead.status})`);
      }
    }
    console.log('🎉 Seed completado exitosamente.');
  } catch (err: any) {
    console.error('Error durante seed:', err.message);
  }
}

// Ejecutar si es llamado directamente
if (process.argv[1]?.endsWith('seed.ts')) {
  seedDatabase();
}

export { DEMO_LEADS };
