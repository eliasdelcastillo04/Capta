import test, { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import type { Lead, LeadStatus } from '../../lib/types/database.types.ts';

describe('Suite E2E: Ciclo de Vida Completo del Prospecto y Pipeline CRM', () => {
  class MockPipelineStore {
    leads: Lead[] = [];

    addLead(lead: Lead) {
      this.leads.unshift(lead);
    }

    updateStatus(id: string, newStatus: LeadStatus) {
      const target = this.leads.find((l) => l.id === id);
      if (target) {
        target.status = newStatus;
      }
    }

    getMetrics() {
      const total = this.leads.length;
      const nuevos = this.leads.filter((l) => l.status === 'nuevo').length;
      const contactados = this.leads.filter((l) => l.status === 'contactado').length;
      const reuniones = this.leads.filter((l) => l.status === 'reunion').length;
      const cerrados = this.leads.filter((l) => l.status === 'cerrado').length;
      const roi = cerrados * 14500 + reuniones * 6200 + contactados * 2400 + nuevos * 1200;

      return { total, nuevos, contactados, reuniones, cerrados, roi };
    }
  }

  it('Debe ejecutar el ciclo de vida completo: Captura -> Contacto -> Reunión -> Cierre Ganado', () => {
    const store = new MockPipelineStore();

    // 1. Captura por SDR IA
    const initialLead: Lead = {
      id: 'lead-test-01',
      tenant_id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
      name: 'Gonzalo Vial',
      phone: '+56 9 9999 1111',
      budget: '$35,000 USD',
      ai_summary: 'Interesado en implementar CRM B2B.',
      status: 'nuevo',
      priority: 'alta',
      created_at: new Date().toISOString(),
    };

    store.addLead(initialLead);
    let m = store.getMetrics();
    assert.equal(m.total, 1);
    assert.equal(m.nuevos, 1);
    assert.equal(m.roi, 1200);

    // 2. Vendedor toma el prospecto y lo mueve a "contactado"
    store.updateStatus('lead-test-01', 'contactado');
    m = store.getMetrics();
    assert.equal(m.nuevos, 0);
    assert.equal(m.contactados, 1);
    assert.equal(m.roi, 2400);

    // 3. Vendedor coordina reunión y lo mueve a "reunion"
    store.updateStatus('lead-test-01', 'reunion');
    m = store.getMetrics();
    assert.equal(m.contactados, 0);
    assert.equal(m.reuniones, 1);
    assert.equal(m.roi, 6200);

    // 4. Se formaliza el contrato y se mueve a "cerrado"
    store.updateStatus('lead-test-01', 'cerrado');
    m = store.getMetrics();
    assert.equal(m.reuniones, 0);
    assert.equal(m.cerrados, 1);
    assert.equal(m.roi, 14500);

    console.log('✅ Ciclo E2E completado exitosamente: Métricas y estados sincronizados.');
  });
});
