-- supabase/migrations/20251225120000_add_dispatch_and_registry.sql

-- Habilitar la extensión pgcrypto si no está habilitada
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. DEFINICIÓN DE TIPOS ENUMERADOS

CREATE TYPE despacho_estado AS ENUM (
    'planificado',
    'listo',
    'bloqueado',
    'en_transito',
    'finalizado',
    'cancelado'
);

CREATE TYPE entidad_tipo AS ENUM (
    'vehiculo',
    'conductor',
    'empresa',
    'carga'
);

CREATE TYPE fuente_verificacion AS ENUM (
    'manual',
    'api_runt',
    'api_simit',
    'soap_proveedor_x',
    'otro'
);

CREATE TYPE estado_verificacion_documento AS ENUM (
    'valido',
    'proximo_a_vencer',
    'vencido',
    'no_verificable',
    'observacion',
    'pendiente'
);


-- 2. CREACIÓN DE TABLAS

-- Tabla de Ordenes de Carga
CREATE TABLE public.ordenes_de_carga (
    id uuid DEFAULT gen_random_uuid() NOT NULL PRIMARY KEY,
    consecutivo text NOT NULL UNIQUE,
    detalles_carga jsonb,
    instrucciones_especiales text,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);
COMMENT ON TABLE public.ordenes_de_carga IS 'Documento interno corporativo que nace de un despacho autorizado.';


-- Tabla de Despachos (El Orquestador)
CREATE TABLE public.despachos (
    id uuid DEFAULT gen_random_uuid() NOT NULL PRIMARY KEY,
    orden_de_carga_id uuid REFERENCES public.ordenes_de_carga(id),
    vehiculo_id uuid NOT NULL,
    conductor_id uuid NOT NULL,
    ruta_id uuid,
    manifiesto_id uuid,
    remesa_id uuid,
    estado despacho_estado DEFAULT 'planificado' NOT NULL,
    validation_snapshot jsonb,
    observaciones_bloqueo text,
    fecha_planificada_salida timestamp with time zone,
    fecha_real_salida timestamp with time zone,
    fecha_finalizado timestamp with time zone,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);
COMMENT ON TABLE public.despachos IS 'Proceso operativo interno que orquesta la salida de una carga.';


-- Tabla de Documentos (El Registro Central)
CREATE TABLE public.documentos (
    id uuid DEFAULT gen_random_uuid() NOT NULL PRIMARY KEY,
    nombre_documento text NOT NULL,
    entidad_tipo entidad_tipo NOT NULL,
    entidad_id uuid NOT NULL,
    fecha_emision date,
    fecha_vencimiento date,
    storage_path text,
    metadata_externa jsonb,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    UNIQUE(entidad_id, nombre_documento)
);
CREATE INDEX idx_documentos_entidad ON public.documentos (entidad_id, entidad_tipo);
COMMENT ON TABLE public.documentos IS 'Registro central de todos los documentos y sus metadatos.';


-- Tabla de Validaciones de Documentos
CREATE TABLE public.documento_validaciones (
    id uuid DEFAULT gen_random_uuid() NOT NULL PRIMARY KEY,
    documento_id uuid NOT NULL REFERENCES public.documentos(id) ON DELETE CASCADE,
    fecha_verificacion timestamp with time zone DEFAULT now() NOT NULL,
    fuente_verificacion fuente_verificacion NOT NULL,
    estado_verificacion estado_verificacion_documento NOT NULL,
    resultado_verificacion jsonb,
    verificado_por uuid REFERENCES auth.users(id)
);
CREATE INDEX idx_documento_validaciones_documento_id ON public.documento_validaciones (documento_id);
COMMENT ON TABLE public.documento_validaciones IS 'Historial de verificaciones para cada documento.';


-- 3. POLÍTICAS DE SEGURIDAD (RLS)
-- Asegurarse de que RLS esté habilitado en las tablas.

-- Despachos
ALTER TABLE public.despachos ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow authenticated users to manage despachos" ON public.despachos
    FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- Ordenes de Carga
ALTER TABLE public.ordenes_de_carga ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow authenticated users to manage ordenes_de_carga" ON public.ordenes_de_carga
    FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- Documentos
ALTER TABLE public.documentos ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow authenticated users to manage documentos" ON public.documentos
    FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- Documento Validaciones
ALTER TABLE public.documento_validaciones ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow authenticated users to manage documento_validaciones" ON public.documento_validaciones
    FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- 4. RELACIÓN DESPACHO -> ORDEN DE CARGA (POST-CREACIÓN)
-- No se puede hacer con una FK directa al crear el despacho porque la orden de carga se genera DESPUÉS.
-- El campo `orden_de_carga_id` en `despachos` será `NULL` inicialmente y se actualizará
-- cuando la orden de carga sea creada y el despacho pase a 'en_transito'.
-- Se podría agregar un trigger para vincularlos, pero manejarlo a nivel de aplicación
-- da más flexibilidad.

-- Se agrega FK de orden_de_carga a despacho para mantener la relación inversa.
ALTER TABLE public.ordenes_de_carga ADD COLUMN despacho_id uuid NOT NULL REFERENCES public.despachos(id);
COMMENT ON COLUMN public.ordenes_de_carga.despacho_id IS 'Vincula la orden de carga al despacho que la originó.';
