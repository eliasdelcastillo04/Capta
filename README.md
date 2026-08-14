# Sistema B2B de Captura de Leads con IA y Mini-CRM Multitenant

MVP modular, escalable y de alta eficiencia desarrollado con **Next.js (App Router)**, **Supabase (PostgreSQL + RLS)**, **OpenAI** y **Tailwind CSS**.

---

## 🚀 Arquitectura del Sistema

El sistema implementa una arquitectura desacoplada de 3 capas:

1. **Capa Pública de Captura (Widget SDR IA)**:
   - Componente flotante React aislado (`components/widget/ChatWidget.tsx`).
   - Route Handler Serverless (`/api/chat`) con streaming.
   - System Prompt especializado en calificar prospectos solicitando **Nombre**, **Teléfono** y **Presupuesto**.
   - Detección automática de JSON estructurado e inserción directa en Supabase en el `tenant_id` objetivo.

2. **Capa de Persistencia y Seguridad (Supabase + RLS)**:
   - Esquema PostgreSQL con tablas `tenants`, `profiles` y `leads`.
   - Enum estricto `lead_status` (`'nuevo'`, `'contactado'`, `'reunion'`, `'cerrado'`).
   - Políticas de **Row Level Security (RLS)** que aíslan los datos por tenant basándose en la sesión autenticada.

3. **Capa Privada de Gestión (Mini-CRM Dashboard)**:
   - Tablero Kanban interactivo con soporte de **Drag & Drop**.
   - 4 columnas sincronizadas con los estados de la base de datos.
   - Tarjetas informativas con Nombre, Teléfono, Presupuesto y Resumen Ejecutivo de IA (`ai_summary`).
   - Panel de métricas superiores (Leads Totales, Leads Nuevos y ROI Estimado).

---

## 🛠️ Stack Tecnológico

- **Frontend**: Next.js 14 (App Router), React 18, Tailwind CSS, Lucide Icons.
- **Backend / DB**: Supabase (PostgreSQL 15), `@supabase/ssr`, RLS.
- **Inteligencia Artificial**: OpenAI API (`gpt-4o-mini` / Streaming Serverless).
- **Despliegue**: Optimizado para Vercel.

---

## 📁 Estructura del Proyecto

```text
├── README.md
├── supabase/
│   └── schema.sql                  # Esquema SQL completo con RLS, Enum, Tablas y Triggers
├── app/
│   ├── layout.tsx                  # Root layout y configuración de fuentes/tema
│   ├── page.tsx                    # Landing de presentación con Widget flotante integrado
│   ├── globals.css                 # Tokens de diseño y utilidades de Tailwind
│   ├── login/
│   │   └── page.tsx                # Autenticación con Supabase Auth (Login/Signup)
│   ├── dashboard/
│   │   ├── layout.tsx              # Layout protegido del CRM
│   │   └── page.tsx                # Mini-CRM: Métricas + Tablero Kanban Drag & Drop
│   └── api/
│       └── chat/
│           └── route.ts            # Route Handler: Streaming IA + Inserción de Lead
├── components/
│   ├── ui/                         # Componentes base (Button, Card, Badge, Input)
│   ├── widget/
│   │   └── ChatWidget.tsx          # Widget flotante interactivo de captura con IA
│   ├── crm/
│   │   ├── MetricsHeader.tsx       # 3 métricas del Dashboard (Totales, Nuevos, ROI)
│   │   ├── KanbanBoard.tsx         # Tablero Kanban con Drag & Drop
│   │   ├── KanbanColumn.tsx        # Columna de estado ('nuevo', 'contactado', etc.)
│   │   ├── LeadCard.tsx            # Tarjeta de Lead (Nombre, Tel, Presupuesto, Resumen IA)
│   │   └── LeadDetailModal.tsx     # Modal de inspección y edición de leads
│   └── auth/
│       └── AuthForm.tsx            # Formulario de autenticación
├── lib/
│   ├── supabase/
│   │   ├── client.ts               # Cliente Browser (CSR)
│   │   ├── server.ts               # Cliente Server (SSR / Server Actions)
│   │   └── admin.ts                # Cliente Service Role (para inserción pública segura)
│   ├── types/
│   │   └── database.types.ts       # Tipos TypeScript
│   └── utils.ts                    # Helpers y utilidades
├── middleware.ts                   # Middleware de autenticación de Supabase
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── .env.example
```

---

## ⚡ Instalación y Puesta en Marcha

### 1. Clonar e Instalar Dependencias
```bash
npm install
```

### 2. Configurar Variables de Entorno
Crea un archivo `.env.local` basado en `.env.example`:
```bash
cp .env.example .env.local
```

Completa las credenciales:
```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key
SUPABASE_SERVICE_ROLE_KEY=tu-service-role-key
OPENAI_API_KEY=sk-...
NEXT_PUBLIC_DEFAULT_TENANT_ID=a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11
```

### 3. Ejecutar el Esquema en Supabase
Copia y ejecuta el contenido de [`supabase/schema.sql`](supabase/schema.sql) en el **SQL Editor** de tu proyecto Supabase.

### 4. Iniciar el Servidor de Desarrollo
```bash
npm run dev
```
Abre [http://localhost:3000](http://localhost:3000) para interactuar con la landing y el widget de captura con IA, o visita [http://localhost:3000/dashboard](http://localhost:3000/dashboard) para ingresar al Mini-CRM.
