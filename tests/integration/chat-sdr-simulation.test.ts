import test, { describe, it } from 'node:test';
import assert from 'node:assert/strict';

describe('Suite: Simulación Conversacional Multi-Turno del SDR IA', () => {
  // Función auxiliar de prueba de simulación
  function simulateTurn(messages: { role: string; content: string }[]) {
    const userMessages = messages.filter((m) => m.role === 'user');
    const lastUserMsg = userMessages.slice(-1)[0]?.content || '';
    const allUserTexts = userMessages.map((m) => m.content).join(' ');

    const phoneMatch = allUserTexts.match(/(\+?\d[\d -]{7,}\d)/);
    const budgetMatch = allUserTexts.match(
      /(\$\s*\d+[\d,.]*|\b\d+\s*k\b|\b\d+\s*mil\b|\b\d+\s*usd\b|\b\d+\s*d[oó]lares\b|\bpresupuesto\s*(?:de)?\s*[\$\d\w]+)/i
    );
    const nameMatch =
      allUserTexts.match(/(?:me llamo|soy|nombre es|habla)\s+([a-zA-ZáéíóúÁÉÍÓÚñÑ ]+)/i) ||
      (userMessages.length > 0 && /^[A-Z][a-z]+ [A-Z][a-z]+/.test(lastUserMsg)
        ? [null, lastUserMsg]
        : null);

    const hasPhone = Boolean(phoneMatch);
    const hasBudget = Boolean(budgetMatch);
    const hasName = Boolean(nameMatch);

    let stage = 'ask_name';
    let isComplete = false;
    let jsonBlock: any = null;

    if (hasPhone && hasBudget && hasName) {
      stage = 'complete';
      isComplete = true;
      const extractedName = nameMatch && nameMatch[1] ? nameMatch[1].trim().split(',')[0].split('.')[0] : 'Rodrigo Morales';
      const extractedPhone = phoneMatch ? phoneMatch[0].trim() : '+56 9 8888 7777';
      const extractedBudget = budgetMatch ? budgetMatch[0].toUpperCase() : '$25,000 USD';

      jsonBlock = {
        lead_qualified: true,
        name: extractedName,
        phone: extractedPhone,
        budget: extractedBudget,
        ai_summary: 'Calificado exitosamente por el SDR IA.',
      };
    } else if (!hasName) {
      stage = 'ask_name';
    } else if (!hasPhone) {
      stage = 'ask_phone';
    } else if (!hasBudget) {
      stage = 'ask_budget';
    }

    return { stage, isComplete, jsonBlock };
  }

  it('Turno 1: Visitante saluda sin dar datos -> Debe solicitar el nombre', () => {
    const messages = [{ role: 'user', content: 'Hola, quiero información sobre el CRM.' }];
    const res = simulateTurn(messages);
    assert.equal(res.stage, 'ask_name');
    assert.equal(res.isComplete, false);
  });

  it('Turno 2: Visitante da su nombre -> Debe solicitar el teléfono', () => {
    const messages = [
      { role: 'user', content: 'Hola' },
      { role: 'assistant', content: '¿Con quién tengo el gusto?' },
      { role: 'user', content: 'Me llamo Fernando Arancibia' },
    ];
    const res = simulateTurn(messages);
    assert.equal(res.stage, 'ask_phone');
    assert.equal(res.isComplete, false);
  });

  it('Turno 3: Visitante da su teléfono -> Debe solicitar el presupuesto', () => {
    const messages = [
      { role: 'user', content: 'Me llamo Fernando Arancibia' },
      { role: 'assistant', content: '¿A qué teléfono te contactamos?' },
      { role: 'user', content: 'Mi número es +56 9 9123 4567' },
    ];
    const res = simulateTurn(messages);
    assert.equal(res.stage, 'ask_budget');
    assert.equal(res.isComplete, false);
  });

  it('Turno 4: Visitante da su presupuesto -> Debe completar y generar JSON', () => {
    const messages = [
      { role: 'user', content: 'Soy Fernando Arancibia' },
      { role: 'assistant', content: '¿A qué teléfono te contactamos?' },
      { role: 'user', content: '+56 9 9123 4567' },
      { role: 'assistant', content: '¿Cuál es tu presupuesto?' },
      { role: 'user', content: 'Tenemos un presupuesto de $30,000 USD' },
    ];
    const res = simulateTurn(messages);
    assert.equal(res.stage, 'complete');
    assert.equal(res.isComplete, true);
    assert.ok(res.jsonBlock);
    assert.equal(res.jsonBlock.lead_qualified, true);
    assert.equal(res.jsonBlock.name, 'Fernando Arancibia');
    assert.equal(res.jsonBlock.phone, '+56 9 9123 4567');
  });

  it('Turno Directo: Visitante entrega todos los datos en un solo mensaje', () => {
    const messages = [
      {
        role: 'user',
        content:
          'Hola, soy Carolina Paz, mi teléfono es +54 9 11 4455 6677 y contamos con $40k de presupuesto para arrancar este mes.',
      },
    ];
    const res = simulateTurn(messages);
    assert.equal(res.isComplete, true);
    assert.equal(res.jsonBlock.name, 'Carolina Paz');
    assert.equal(res.jsonBlock.phone, '+54 9 11 4455 6677');
  });
});
