-- ==============================================================================
-- MIGRACIÓN 00: ESQUEMA COMPLETO ENTERPRISE MULTITENANT (SUPABASE + RLS)
-- Sistema B2B de Captura de Leads con IA y Mini-CRM
-- ==============================================================================

-- 1. LIMPIEZA TOTAL PREVIA (DROP TABLES IF EXISTS PARA RESET LIMPIO)
DROP TABLE IF EXISTS public.leads CASCADE;
DROP TABLE IF EXISTS public.profiles CASCADE;
DROP TABLE IF EXISTS public.tenants CASCADE;
DROP TYPE IF EXISTS public.lead_status CASCADE;
DROP TYPE IF EXISTS public.lead_priority CASCADE;

-- 2. ENUMS DE BASE DE DATOS
CREATE TYPE public.lead_status AS ENUM ('nuevo', 'contactado', 'reunion', 'cerrado');
CREATE TYPE public.lead_priority AS ENUM ('alta', 'media', 'baja');

-- 3. TABLA: tenants (Empresas / Organizaciones)
CREATE TABLE public.tenants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    plan TEXT DEFAULT 'enterprise',
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Habilitar RLS
ALTER TABLE public.tenants ENABLE ROW LEVEL SECURITY;

-- 4. TABLA: profiles (Asociación Usuario de Supabase Auth <-> Tenant)
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
    full_name TEXT,
    email TEXT,
    role TEXT DEFAULT 'agent' CHECK (role IN ('director', 'agent', 'viewer')),
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Habilitar RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- 5. TABLA: leads (Prospectos calificados)
CREATE TABLE public.leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    budget TEXT,
    ai_summary TEXT,
    status public.lead_status DEFAULT 'nuevo'::public.lead_status NOT NULL,
    priority public.lead_priority DEFAULT 'media'::public.lead_priority NOT NULL,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Habilitar RLS
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- 6. ÍNDICES DE ALTO RENDIMIENTO
CREATE INDEX idx_leads_tenant_status ON public.leads (tenant_id, status);
CREATE INDEX idx_leads_created_at ON public.leads (created_at DESC);
CREATE INDEX idx_profiles_tenant_id ON public.profiles (tenant_id);

-- 7. FUNCIÓN HELPER DE SESIÓN PARA MULTITENANCY
CREATE OR REPLACE FUNCTION public.get_current_tenant_id()
RETURNS UUID
LANGUAGE sql
SECURITY DEFINER
STABLE
SET search_path = public
AS $$
    SELECT tenant_id 
    FROM public.profiles 
    WHERE id = auth.uid() 
    LIMIT 1;
$$;

-- 8. POLÍTICAS ROW LEVEL SECURITY (RLS)

-- Políticas tenants
CREATE POLICY "Tenants: Ver organizacion propia"
    ON public.tenants FOR SELECT
    TO authenticated
    USING (id = public.get_current_tenant_id());

-- Políticas profiles
CREATE POLICY "Profiles: Ver perfiles del mismo tenant"
    ON public.profiles FOR SELECT
    TO authenticated
    USING (id = auth.uid() OR tenant_id = public.get_current_tenant_id());

CREATE POLICY "Profiles: Actualizar propio perfil"
    ON public.profiles FOR UPDATE
    TO authenticated
    USING (id = auth.uid());

-- Políticas leads (Aislamiento Estricto)
CREATE POLICY "Leads: Ver leads del propio tenant"
    ON public.leads FOR SELECT
    TO authenticated
    USING (tenant_id = public.get_current_tenant_id());

CREATE POLICY "Leads: Insertar leads en el propio tenant"
    ON public.leads FOR INSERT
    TO authenticated
    WITH CHECK (tenant_id = public.get_current_tenant_id());

CREATE POLICY "Leads: Actualizar leads del propio tenant"
    ON public.leads FOR UPDATE
    TO authenticated
    USING (tenant_id = public.get_current_tenant_id())
    WITH CHECK (tenant_id = public.get_current_tenant_id());

CREATE POLICY "Leads: Eliminar leads del propio tenant"
    ON public.leads FOR DELETE
    TO authenticated
    USING (tenant_id = public.get_current_tenant_id());

-- Política para inserción anónima / pública desde el Route Handler seguro
CREATE POLICY "Leads: Insercion publica validada"
    ON public.leads FOR INSERT
    TO anon
    WITH CHECK (true);

-- 9. TENANT POR DEFECTO PARA DEMOSTRACIONES
INSERT INTO public.tenants (id, name, plan)
VALUES ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'Acme B2B Enterprise', 'enterprise')
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name;
