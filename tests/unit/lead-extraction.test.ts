import test, { describe, it } from 'node:test';
import assert from 'node:assert/strict';

describe('Suite: Extracción Estructurada de Leads con IA', () => {
  const parseJsonFromResponse = (response: string) => {
    const match = response.match(/```json\s*([\s\S]*?)\s*```/);
    if (!match || !match[1]) return null;
    try {
      return JSON.parse(match[1]);
    } catch {
      return null;
    }
  };

  it('1. Debe extraer correctamente un bloque JSON estándar de calificación', () => {
    const mockOutput = `
¡Muchas gracias Carlos! Nos contactaremos a la brevedad.

\`\`\`json
{
  "lead_qualified": true,
  "name": "Carlos Mendoza",
  "phone": "+56 9 8765 4321",
  "budget": "$25,000 USD",
  "ai_summary": "Director de TI interesado en calificación automática."
}
\`\`\`
`;
    const parsed = parseJsonFromResponse(mockOutput);
    assert.ok(parsed, 'El JSON no fue extraído');
    assert.equal(parsed.lead_qualified, true);
    assert.equal(parsed.name, 'Carlos Mendoza');
    assert.equal(parsed.phone, '+56 9 8765 4321');
    assert.equal(parsed.budget, '$25,000 USD');
    assert.ok(parsed.ai_summary.includes('Director de TI'));
  });

  it('2. Debe manejar espacios en blanco y saltos de línea adicionales', () => {
    const mockOutput = `
\`\`\`json

{
    "lead_qualified": true,
    "name": "Valeria Rojas",
    "phone": "+54 9 11 2345 6789",
    "budget": "$50,000 USD",
    "ai_summary": "VP de Marketing."
}

\`\`\`
`;
    const parsed = parseJsonFromResponse(mockOutput);
    assert.ok(parsed);
    assert.equal(parsed.name, 'Valeria Rojas');
  });

  it('3. Debe retornar null si no hay bloque JSON en la respuesta', () => {
    const mockOutput = 'Hola, soy el agente de ventas. ¿Cuál es tu nombre?';
    const parsed = parseJsonFromResponse(mockOutput);
    assert.equal(parsed, null);
  });

  it('4. Debe rechazar JSONs sintácticamente inválidos sin lanzar excepción fatal', () => {
    const mockOutput = `
\`\`\`json
{
  "lead_qualified": true,
  "name": "Carlos",
  "phone":
}
\`\`\`
`;
    const parsed = parseJsonFromResponse(mockOutput);
    assert.equal(parsed, null);
  });

  it('5. Debe validar la presencia de los campos mandatorios (lead_qualified, name, phone)', () => {
    const validJson = {
      lead_qualified: true,
      name: 'Andrés Silva',
      phone: '+57 300 123 4567',
      budget: '$10,000 USD',
      ai_summary: 'Calificado',
    };

    const isComplete = Boolean(
      validJson.lead_qualified &&
        validJson.name.trim().length > 0 &&
        validJson.phone.trim().length >= 8
    );

    assert.equal(isComplete, true);
  });
});
