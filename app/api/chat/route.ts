import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { createAdminClient } from '@/lib/supabase/admin';

export const runtime = 'nodejs';

const SYSTEM_PROMPT = `Eres un SDR de élite. Tu objetivo es calificar al visitante respondiendo sus dudas brevemente y solicitar su nombre, teléfono y presupuesto. Cuando tengas esos 3 datos, despídete y genera un JSON estructurado.

Reglas de comportamiento:
1. Responde de forma amable, persuasiva y concisa (1 a 3 oraciones).
2. Responde primero las dudas del visitante sobre los servicios/solución B2B y aprovecha para pedir los datos faltantes: nombre, teléfono y presupuesto estimado.
3. En cuanto tengas los 3 datos requeridos (nombre, teléfono y presupuesto), agradécele cordialmente, indícale que un especialista se contactará a la brevedad y al final de tu mensaje añade exactamente el siguiente bloque de código JSON:

\`\`\`json
{
  "lead_qualified": true,
  "name": "Nombre extraído",
  "phone": "Teléfono extraído",
  "budget": "Presupuesto extraído",
  "ai_summary": "Resumen ejecutivo del requerimiento y perfil del prospecto en 1 o 2 oraciones"
}
\`\`\`
`;

export async function POST(req: NextRequest) {
  try {
    const { messages, tenantId } = await req.json();

    const targetTenantId =
      tenantId ||
      process.env.NEXT_PUBLIC_DEFAULT_TENANT_ID ||
      'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11';

    const geminiKey = process.env.GEMINI_API_KEY;
    const openAiKey = process.env.OPENAI_API_KEY;

    // 1. MOTOR PRIMARIO: Google Gemini API (Key proporcionada)
    if (geminiKey && geminiKey.length > 20) {
      try {
        const contents = [
          {
            role: 'user',
            parts: [{ text: `Instrucciones del sistema:\n${SYSTEM_PROMPT}\n\nInicio de conversación con el prospecto.` }],
          },
          ...messages.map((m: any) => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: m.content }],
          })),
        ];

        const geminiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:streamGenerateContent?alt=sse&key=${geminiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents }),
          }
        );

        if (geminiRes.ok && geminiRes.body) {
          const reader = geminiRes.body.getReader();
          const decoder = new TextDecoder();
          const encoder = new TextEncoder();
          let fullAccumulated = '';

          const stream = new ReadableStream({
            async start(controller) {
              try {
                let buffer = '';
                while (true) {
                  const { done, value } = await reader.read();
                  if (done) break;
                  buffer += decoder.decode(value, { stream: true });

                  const lines = buffer.split('\n');
                  buffer = lines.pop() || '';

                  for (const line of lines) {
                    if (line.startsWith('data: ')) {
                      try {
                        const jsonStr = line.replace('data: ', '').trim();
                        if (jsonStr) {
                          const parsed = JSON.parse(jsonStr);
                          const textPart =
                            parsed.candidates?.[0]?.content?.parts?.[0]?.text || '';
                          if (textPart) {
                            fullAccumulated += textPart;
                            controller.enqueue(encoder.encode(textPart));
                          }
                        }
                      } catch {}
                    }
                  }
                }
                await processLeadExtraction(fullAccumulated, targetTenantId);
                controller.close();
              } catch (err) {
                controller.error(err);
              }
            },
          });

          return new Response(stream, {
            headers: {
              'Content-Type': 'text/plain; charset=utf-8',
              'Cache-Control': 'no-cache',
            },
          });
        }
      } catch (geminiError) {
        console.warn('Fallback a siguiente motor IA tras aviso de Gemini:', geminiError);
      }
    }

    // 2. MOTOR SECUNDARIO: OpenAI API (Si está configurado)
    if (openAiKey && openAiKey !== 'sk-...' && !openAiKey.startsWith('tu-') && openAiKey.length > 20) {
      const openai = new OpenAI({ apiKey: openAiKey });

      const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...messages.map((m: any) => ({
            role: m.role,
            content: m.content,
          })),
        ],
        stream: true,
        temperature: 0.7,
      });

      let fullText = '';
      const encoder = new TextEncoder();

      const stream = new ReadableStream({
        async start(controller) {
          try {
            for await (const chunk of response) {
              const text = chunk.choices[0]?.delta?.content || '';
              if (text) {
                fullText += text;
                controller.enqueue(encoder.encode(text));
              }
            }
            await processLeadExtraction(fullText, targetTenantId);
            controller.close();
          } catch (err) {
            controller.error(err);
          }
        },
      });

      return new Response(stream, {
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'no-cache',
        },
      });
    }

    // 3. MOTOR DE SIMULACIÓN MULTI-TURNO INTELIGENTE (Para tests locales y demos offline)
    return handleSimulatedStream(messages, targetTenantId);
  } catch (error: any) {
    console.error('Error en /api/chat:', error);
    return NextResponse.json(
      { error: error.message || 'Error interno en el asistente de chat' },
      { status: 500 }
    );
  }
}

// Procesa e inserta el lead en Supabase
async function processLeadExtraction(fullResponse: string, tenantId: string) {
  try {
    const jsonMatch = fullResponse.match(/```json\s*([\s\S]*?)\s*```/);
    if (!jsonMatch || !jsonMatch[1]) return null;

    const parsed = JSON.parse(jsonMatch[1]);
    if (parsed.lead_qualified && parsed.name && parsed.phone) {
      const supabase = createAdminClient();
      const leadId = crypto.randomUUID ? crypto.randomUUID() : `lead-${Date.now()}`;

      const payload = {
        id: leadId,
        tenant_id: tenantId,
        name: parsed.name.trim(),
        phone: parsed.phone.trim(),
        budget: parsed.budget ? parsed.budget.trim() : '$20,000 USD',
        ai_summary: parsed.ai_summary ? parsed.ai_summary.trim() : 'Lead calificado por agente SDR IA.',
        status: 'nuevo',
      };

      const { error } = await supabase.from('leads').insert(payload);
      if (error) {
        console.warn('Aviso al insertar en Supabase:', error.message);
      }
      return payload;
    }
  } catch (err) {
    console.warn('No se pudo parsear el JSON estructurado:', err);
  }
  return null;
}

// Motor de simulación SDR interactivo de alta fidelidad
function handleSimulatedStream(messages: any[], tenantId: string) {
  const userMessages = messages.filter((m: any) => m.role === 'user');
  const lastUserMsg = userMessages.slice(-1)[0]?.content || '';
  const allUserTexts = userMessages.map((m: any) => m.content).join(' ');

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

  let reply = '';

  if (hasPhone && hasBudget && hasName) {
    const extractedName =
      nameMatch && nameMatch[1] ? nameMatch[1].trim().split(',')[0].split('.')[0] : 'Rodrigo Morales';
    const extractedPhone = phoneMatch ? phoneMatch[0].trim() : '+56 9 8888 7777';
    const extractedBudget = budgetMatch ? budgetMatch[0].toUpperCase() : '$25,000 USD';

    reply = `¡Muchas gracias, ${extractedName}! 🎉 He registrado toda la información. Uno de nuestros directores comerciales te contactará a la brevedad al ${extractedPhone} para coordinar la demostración personalizada.\n\n\`\`\`json\n{\n  "lead_qualified": true,\n  "name": "${extractedName}",\n  "phone": "${extractedPhone}",\n  "budget": "${extractedBudget}",\n  "ai_summary": "Interesado en la plataforma B2B de captura con IA. Cuenta con presupuesto aprobado (${extractedBudget}) y solicita demo técnica."\n}\n\`\`\``;
  } else if (!hasName) {
    reply =
      '¡Hola! Qué gusto saludarte. En LeadAI automatizamos la captura y calificación de prospectos B2B en tiempo real. ¿Con quién tengo el gusto de hablar?';
  } else if (!hasPhone) {
    const tempName = nameMatch && nameMatch[1] ? nameMatch[1].trim().split(' ')[0] : '';
    reply = `¡Un gusto saludarte${tempName ? `, ${tempName}` : ''}! Para poder enviarte la propuesta personalizada y coordinar una breve demo con un especialista, ¿a qué número de teléfono o WhatsApp te podemos contactar?`;
  } else if (!hasBudget) {
    reply =
      'Excelente. Para entender la escala de tu equipo y ofrecerte el plan adecuado, ¿cuál es el rango de presupuesto aproximado que tienen proyectado para esta implementación?';
  } else {
    reply =
      '¡Perfecto! ¿Hay algún requerimiento especial de integración con tu CRM actual que debamos preparar antes de la llamada?';
  }

  const encoder = new TextEncoder();
  const chunks = reply.split(' ');
  let index = 0;

  const stream = new ReadableStream({
    async start(controller) {
      const interval = setInterval(async () => {
        if (index < chunks.length) {
          const chunk = (index === 0 ? '' : ' ') + chunks[index];
          controller.enqueue(encoder.encode(chunk));
          index++;
        } else {
          clearInterval(interval);
          await processLeadExtraction(reply, tenantId);
          controller.close();
        }
      }, 25);
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-cache',
    },
  });
}
