import test, { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import type { Lead } from '../../lib/types/database.types.ts';

describe('Suite: Generación y Exportación de CSV de Leads', () => {
  function generateCsv(leads: Lead[]): string {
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

    return [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
  }

  it('1. Debe generar cabeceras CSV correctas', () => {
    const csv = generateCsv([]);
    assert.equal(csv, 'ID,Nombre,Telefono,Presupuesto,Estado,Resumen IA,Fecha');
  });

  it('2. Debe escapar comillas dobles y caracteres especiales en los nombres y resúmenes', () => {
    const sampleLeads: Lead[] = [
      {
        id: 'lead-101',
        tenant_id: 'tenant-1',
        name: 'Roberto "El Broker" Gomez',
        phone: '+56 9 1111 2222',
        budget: '$30,000 USD',
        ai_summary: 'Interesado en software, requiere "demo completa" urgente.',
        status: 'nuevo',
        created_at: '2026-08-13T12:00:00.000Z',
      },
    ];

    const csv = generateCsv(sampleLeads);
    const lines = csv.split('\n');
    assert.equal(lines.length, 2);
    assert.ok(lines[1].includes('"Roberto ""El Broker"" Gomez"'));
    assert.ok(lines[1].includes('"Interesado en software, requiere ""demo completa"" urgente."'));
  });

  it('3. Debe serializar múltiples leads preservando el orden', () => {
    const sampleLeads: Lead[] = [
      {
        id: '1',
        tenant_id: 't',
        name: 'Lead Uno',
        phone: '111',
        budget: '$10k',
        ai_summary: 'Sum 1',
        status: 'nuevo',
        created_at: '2026-08-13',
      },
      {
        id: '2',
        tenant_id: 't',
        name: 'Lead Dos',
        phone: '222',
        budget: '$20k',
        ai_summary: 'Sum 2',
        status: 'cerrado',
        created_at: '2026-08-13',
      },
    ];

    const csv = generateCsv(sampleLeads);
    const lines = csv.split('\n');
    assert.equal(lines.length, 3);
    assert.ok(lines[1].startsWith('1,'));
    assert.ok(lines[2].startsWith('2,'));
  });
});
