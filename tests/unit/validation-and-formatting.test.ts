import test, { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  formatDate,
  formatTimeAgo,
  getWhatsAppLink,
  formatBudget,
  STATUS_LABELS,
  PRIORITY_LABELS,
} from '../../lib/utils.ts';

describe('Suite: Validaciones y Funciones de Formato UI', () => {
  it('1. formatBudget debe manejar cadenas nulas, indefinidas o válidas', () => {
    assert.equal(formatBudget(null), 'Por definir');
    assert.equal(formatBudget(undefined), 'Por definir');
    assert.equal(formatBudget(''), 'Por definir');
    assert.equal(formatBudget('$20,000 USD'), '$20,000 USD');
  });

  it('2. getWhatsAppLink debe sanitizar teléfonos y generar enlace codificado', () => {
    const rawPhone = '+56 9 8765 4321';
    const name = 'Esteban Morales';
    const link = getWhatsAppLink(rawPhone, name);

    assert.ok(link.startsWith('https://wa.me/56987654321'));
    assert.ok(link.includes(encodeURIComponent('¡Hola Esteban Morales!')));
  });

  it('3. formatTimeAgo debe computar tiempos relativos correctamente', () => {
    const now = new Date();
    const tenMinAgo = new Date(now.getTime() - 10 * 60 * 1000).toISOString();
    const twoHoursAgo = new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString();

    assert.equal(formatTimeAgo(tenMinAgo), 'Hace 10 min');
    assert.equal(formatTimeAgo(twoHoursAgo), 'Hace 2 horas');
  });

  it('4. STATUS_LABELS debe contener los 4 estados obligatorios del enum', () => {
    const requiredStatuses = ['nuevo', 'contactado', 'reunion', 'cerrado'];
    for (const st of requiredStatuses) {
      assert.ok((STATUS_LABELS as any)[st], `Falta estado ${st}`);
      assert.ok((STATUS_LABELS as any)[st].label, `Falta label para ${st}`);
      assert.ok((STATUS_LABELS as any)[st].bg, `Falta bg para ${st}`);
    }
  });

  it('5. PRIORITY_LABELS debe contemplar alta, media y baja', () => {
    assert.ok(PRIORITY_LABELS.alta);
    assert.ok(PRIORITY_LABELS.media);
    assert.ok(PRIORITY_LABELS.baja);
  });
});
