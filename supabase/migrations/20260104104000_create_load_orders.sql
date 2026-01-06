-- Parte 1: Creación de la tabla ordenes_carga
-- Esta tabla es la entidad central para el nuevo flujo de despachos, representando
-- el acuerdo comercial y operativo previo a la generación del manifiesto.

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
  empresa_id uuid NOT NULL REFERENCES empresas(id),

  -- Partes Involucradas
  remitente_id uuid NOT NULL REFERENCES clientes(id),
  destinatario_id uuid NOT NULL REFERENCES clientes(id),
  transportadora_id uuid REFERENCES transportadoras(id),

  -- Datos Operativos
  tipo_operacion TEXT NOT NULL,
  origen JSONB NOT NULL,
  destino JSONB NOT NULL,
  ventana_cargue_inicio TIMESTAMPTZ,
  ventana_cargue_fin TIMESTAMPTZ,
  ventana_entrega_inicio TIMESTAMPTZ,
  ventana_entrega_fin TIMESTAMPTZ,

  -- Detalles de la Carga
  tipo_mercancia TEXT,
  descripcion_detallada TEXT NOT NULL,
  peso_kg NUMERIC,
  volumen_m3 NUMERIC,
  unidades INTEGER,
  mercancia_peligrosa BOOLEAN DEFAULT FALSE,
  observaciones_manipulacion TEXT,

  -- Asignación Preliminar
  tipo_vehiculo_requerido TEXT,
  vehiculo_id uuid REFERENCES vehiculos(id),
  conductor_id uuid REFERENCES conductores(id),

  -- Condiciones Comerciales
  valor_flete NUMERIC NOT NULL,
  valor_anticipo NUMERIC DEFAULT 0,
  forma_pago TEXT,
  observaciones_comerciales TEXT,

  -- Auditoría y Versionado
  version INTEGER NOT NULL DEFAULT 1
);

COMMENT ON TABLE ordenes_carga IS 'Entidad central para la gestión de órdenes de carga, el acuerdo comercial y operativo previo al manifiesto.';

-- Parte 2: Relación con la tabla de manifiestos
-- Se añade una clave foránea en `manifiestos` para vincularla a su orden de carga de origen,
-- estableciendo una relación clara y auditable.

ALTER TABLE manifiestos
ADD COLUMN orden_carga_id uuid REFERENCES ordenes_carga(id);

COMMENT ON COLUMN manifiestos.orden_carga_id IS 'Vincula el manifiesto a la orden de carga que lo originó, creando una cadena de custodia digital.';
