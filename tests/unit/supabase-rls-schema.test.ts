import test, { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

describe('Suite: Validación Estática de Esquema SQL y Políticas RLS', () => {
  const schemaPath = path.join(process.cwd(), 'supabase/schema.sql');
  const sqlContent = fs.readFileSync(schemaPath, 'utf-8');

  it('1. Debe definir el enum lead_status con los 4 estados requeridos', () => {
    assert.ok(sqlContent.includes("CREATE TYPE public.lead_status AS ENUM ('nuevo', 'contactado', 'reunion', 'cerrado')"));
  });

  it('2. Debe crear la tabla tenants con RLS habilitado', () => {
    assert.ok(sqlContent.includes('CREATE TABLE IF NOT EXISTS public.tenants'));
    assert.ok(sqlContent.includes('ALTER TABLE public.tenants ENABLE ROW LEVEL SECURITY'));
  });

  it('3. Debe crear la tabla profiles vinculando auth.users y tenants', () => {
    assert.ok(sqlContent.includes('CREATE TABLE IF NOT EXISTS public.profiles'));
    assert.ok(sqlContent.includes('REFERENCES auth.users(id)'));
    assert.ok(sqlContent.includes('REFERENCES public.tenants(id)'));
    assert.ok(sqlContent.includes('ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY'));
  });

  it('4. Debe crear la tabla leads con clave foránea a tenants y columna ai_summary', () => {
    assert.ok(sqlContent.includes('CREATE TABLE IF NOT EXISTS public.leads'));
    assert.ok(sqlContent.includes('tenant_id UUID NOT NULL REFERENCES public.tenants(id)'));
    assert.ok(sqlContent.includes('ai_summary TEXT'));
    assert.ok(sqlContent.includes('phone TEXT NOT NULL'));
    assert.ok(sqlContent.includes('ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY'));
  });

  it('5. Debe definir la función de seguridad get_current_tenant_id()', () => {
    assert.ok(sqlContent.includes('CREATE OR REPLACE FUNCTION public.get_current_tenant_id()'));
    assert.ok(sqlContent.includes('SECURITY DEFINER'));
    assert.ok(sqlContent.includes('SELECT tenant_id'));
  });

  it('6. Debe tener políticas RLS estrictas en leads para SELECT, INSERT, UPDATE, DELETE', () => {
    assert.ok(sqlContent.includes('CREATE POLICY "Ver leads del propio tenant"'));
    assert.ok(sqlContent.includes('CREATE POLICY "Insertar leads en el propio tenant"'));
    assert.ok(sqlContent.includes('CREATE POLICY "Actualizar leads del propio tenant"'));
    assert.ok(sqlContent.includes('CREATE POLICY "Eliminar leads del propio tenant"'));
    assert.ok(sqlContent.includes('tenant_id = public.get_current_tenant_id()'));
  });

  it('7. Debe incluir trigger on_auth_user_created para provisionar perfiles automáticamente', () => {
    assert.ok(sqlContent.includes('CREATE TRIGGER on_auth_user_created'));
    assert.ok(sqlContent.includes('AFTER INSERT ON auth.users'));
  });
});
