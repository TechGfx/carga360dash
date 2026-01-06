-- MIGRACIÓN CORREGIDA: Creación de Órdenes de Carga y Clientes
-- Fecha: 2026-01-04
-- Descripción: Esta migración corrige los errores de la anterior al:
-- 1. Crear la tabla `clientes` que no existía, para normalizar remitentes y destinatarios.
-- 2. Corregir las referencias a `empresas` para que apunten a la tabla correcta `tenants`.

-- Parte 1: Creación de la tabla `clientes`
-- Esta tabla es fundamental para normalizar la información de los actores en la cadena de transporte.
CREATE TABLE clientes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  nombre TEXT NOT NULL,
  identificacion TEXT NOT NULL, -- NIT o Cédula del cliente
  es_remitente BOOLEAN DEFAULT TRUE,
  es_destinatario BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ,
  UNIQUE (tenant_id, identificacion)
);
COMMENT ON TABLE clientes IS 'Almacena los clientes (remitentes, destinatarios, etc.) de cada tenant.';

-- Parte 2: Creación de la tabla ordenes_carga (Corregida)
-- Se ajustan las claves foráneas para que apunten a las tablas correctas.
CREATE TABLE ordenes_carga (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Identificación
  numero_orden TEXT UNIQUE NOT NULL,
  estado TEXT NOT NULL CHECK (estado IN (
    'Borrador',
    'Confirmada',
    'Cancelada',
    'Ejecutada'
  )) DEFAULT 'Borrador',

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ,
  created_by uuid REFERENCES auth.users(id),
  tenant_id uuid NOT NULL REFERENCES tenants(id), -- CORREGIDO

  -- Partes
  remitente_id uuid NOT NULL REFERENCES clientes(id), -- CORREGIDO
  destinatario_id uuid NOT NULL REFERENCES clientes(id), -- CORREGIDO
  transportadora_id uuid REFERENCES tenants(id), -- Asunción: La transportadora es otro tenant

  -- Operación
  tipo_operacion TEXT NOT NULL,
  origen JSONB NOT NULL,
  destino JSONB NOT NULL,
  ventana_cargue_inicio TIMESTAMPTZ,
  ventana_cargue_fin TIMESTAMPTZ,
  ventana_entrega_inicio TIMESTAMPTZ,
  ventana_entrega_fin TIMESTAMPTZ,

  -- Carga
  tipo_mercancia TEXT,
  descripcion_detallada TEXT NOT NULL,
  peso_kg NUMERIC,
  volumen_m3 NUMERIC,
  unidades INTEGER,
  mercancia_peligrosa BOOLEAN DEFAULT FALSE,
  observaciones_manipulacion TEXT,

  -- Asignación preliminar
  tipo_vehiculo_requerido TEXT,
  vehiculo_id uuid REFERENCES vehiculos(id),
  conductor_id uuid REFERENCES conductores(id),

  -- Comercial
  valor_flete NUMERIC NOT NULL,
  valor_anticipo NUMERIC DEFAULT 0,
  forma_pago TEXT,
  observaciones_comerciales TEXT,

  -- Auditoría
  version INTEGER NOT NULL DEFAULT 1
);

COMMENT ON TABLE ordenes_carga IS 'Entidad central para la gestión de órdenes de carga, el acuerdo comercial y operativo previo al manifiesto.';

-- Parte 3: Relación con la tabla de manifiestos (sin cambios)
ALTER TABLE manifiestos
ADD COLUMN orden_carga_id uuid REFERENCES ordenes_carga(id);

COMMENT ON COLUMN manifiestos.orden_carga_id IS 'Vincula el manifiesto a la orden de carga que lo originó, creando una cadena de custodia digital.';
