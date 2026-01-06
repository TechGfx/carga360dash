-- MIGRACIÓN: Flexibilizar Órdenes de Carga en estado Borrador
-- Fecha: 2026-01-04
-- Descripción: Se modifica la tabla `ordenes_carga` para permitir valores nulos
-- en las columnas `origen` y `destino`. Esto permite la creación de un 'Borrador'
-- en el primer paso del wizard sin tener toda la información. La validación
-- de que estos campos no sean nulos se moverá a la lógica de negocio al 'Confirmar' la orden.

ALTER TABLE ordenes_carga
ALTER COLUMN origen DROP NOT NULL,
ALTER COLUMN destino DROP NOT NULL;
