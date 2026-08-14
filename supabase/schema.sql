-- ==============================================================================
-- FASE 1: ESQUEMA DE BASE DE DATOS SUPABASE (PostgreSQL + Row Level Security)
-- Sistema B2B de Captura de Leads con IA y Mini-CRM Multitenant
-- ==============================================================================

-- 1. TIPOS Y ENUMS
DO $$ BEGIN
    CREATE TYPE public.lead_status AS ENUM ('nuevo', 'contactado', 'reunion', 'cerrado');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- 2. TABLA: tenants (Empresas Clientes)
CREATE TABLE IF NOT EXISTS public.tenants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Habilitar RLS en tenants
ALTER TABLE public.tenants ENABLE ROW LEVEL SECURITY;

-- 3. TABLA: profiles / tenant_members (Asociación Usuario Auth <-> Tenant)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
    full_name TEXT,
    email TEXT,
    role TEXT DEFAULT 'agent' CHECK (role IN ('admin', 'agent', 'viewer')),
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Habilitar RLS en profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- 4. TABLA: leads (Prospectos capturados)
CREATE TABLE IF NOT EXISTS public.leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    budget TEXT,
    ai_summary TEXT,
    status public.lead_status DEFAULT 'nuevo'::public.lead_status NOT NULL,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Habilitar RLS en leads
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- 5. ÍNDICES PARA ALTO RENDIMIENTO
CREATE INDEX IF NOT EXISTS idx_leads_tenant_status ON public.leads (tenant_id, status);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON public.leads (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_profiles_tenant_id ON public.profiles (tenant_id);

-- 6. FUNCIÓN HELPER DE SESIÓN PARA MULTITENANCY
-- Extrae el tenant_id del usuario autenticado actual de forma segura y eficiente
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

-- 7. POLÍTICAS ROW LEVEL SECURITY (RLS)

-- --- Políticas para 'tenants' ---
DROP POLICY IF EXISTS "Los usuarios pueden ver su propio tenant" ON public.tenants;
CREATE POLICY "Los usuarios pueden ver su propio tenant"
    ON public.tenants FOR SELECT
    TO authenticated
    USING (id = public.get_current_tenant_id());

-- --- Políticas para 'profiles' ---
DROP POLICY IF EXISTS "Los usuarios pueden ver su perfil" ON public.profiles;
CREATE POLICY "Los usuarios pueden ver su perfil"
    ON public.profiles FOR SELECT
    TO authenticated
    USING (id = auth.uid() OR tenant_id = public.get_current_tenant_id());

DROP POLICY IF EXISTS "Los usuarios pueden actualizar su propio perfil" ON public.profiles;
CREATE POLICY "Los usuarios pueden actualizar su propio perfil"
    ON public.profiles FOR UPDATE
    TO authenticated
    USING (id = auth.uid());

-- --- Políticas estrictas para 'leads' (REGLA ESTRICTA DE LA ESPECIFICACIÓN) ---
-- Un usuario autenticado solo puede hacer SELECT/INSERT/UPDATE/DELETE en leads donde tenant_id coincide con su sesión

DROP POLICY IF EXISTS "Ver leads del propio tenant" ON public.leads;
CREATE POLICY "Ver leads del propio tenant"
    ON public.leads FOR SELECT
    TO authenticated
    USING (tenant_id = public.get_current_tenant_id());

DROP POLICY IF EXISTS "Insertar leads en el propio tenant" ON public.leads;
CREATE POLICY "Insertar leads en el propio tenant"
    ON public.leads FOR INSERT
    TO authenticated
    WITH CHECK (tenant_id = public.get_current_tenant_id());

DROP POLICY IF EXISTS "Actualizar leads del propio tenant" ON public.leads;
CREATE POLICY "Actualizar leads del propio tenant"
    ON public.leads FOR UPDATE
    TO authenticated
    USING (tenant_id = public.get_current_tenant_id())
    WITH CHECK (tenant_id = public.get_current_tenant_id());

DROP POLICY IF EXISTS "Eliminar leads del propio tenant" ON public.leads;
CREATE POLICY "Eliminar leads del propio tenant"
    ON public.leads FOR DELETE
    TO authenticated
    USING (tenant_id = public.get_current_tenant_id());

-- 8. TRIGGER AUTOMÁTICO: Crear perfil al registrarse nuevo usuario
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    default_tenant_id UUID;
BEGIN
    -- Busca el tenant por defecto o crea uno para la demo
    SELECT id INTO default_tenant_id FROM public.tenants LIMIT 1;
    
    IF default_tenant_id IS NULL THEN
        INSERT INTO public.tenants (name) VALUES ('Organización Demo B2B') RETURNING id INTO default_tenant_id;
    END IF;

    INSERT INTO public.profiles (id, tenant_id, full_name, email, role)
    VALUES (
        new.id,
        COALESCE((new.raw_user_meta_data->>'tenant_id')::uuid, default_tenant_id),
        COALESCE(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
        new.email,
        'agent'
    );
    RETURN new;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
