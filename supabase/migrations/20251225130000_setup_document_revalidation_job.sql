-- supabase/migrations/20251225130000_setup_document_revalidation_job.sql

-- 1. Asegurarse de que pg_cron esté disponible
CREATE EXTENSION IF NOT EXISTS pg_cron;

-- 2. Crear una función PL/pgSQL para la lógica de re-validación.
-- En un escenario real, esta función podría llamar a una Edge Function
-- para realizar las llamadas a APIs externas.
-- Por ahora, simplemente registrará los documentos que necesitan atención.

CREATE OR REPLACE FUNCTION public.revalidate_documents_job()
RETURNS void
LANGUAGE plpgsql
AS $$
DECLARE
    doc_record RECORD;
BEGIN
    -- Seleccionar documentos que están a 30 días de vencer o cuya última validación fue hace más de 7 días.
    FOR doc_record IN
        SELECT d.id, d.nombre_documento, d.entidad_tipo, d.entidad_id
        FROM public.documentos d
        LEFT JOIN (
            SELECT documento_id, MAX(fecha_verificacion) as last_verification
            FROM public.documento_validaciones
            GROUP BY documento_id
        ) as dv ON d.id = dv.documento_id
        WHERE
            (d.fecha_vencimiento IS NOT NULL AND d.fecha_vencimiento BETWEEN NOW() AND NOW() + INTERVAL '30 days')
            OR
            (dv.last_verification IS NULL OR dv.last_verification < NOW() - INTERVAL '7 days')
    LOOP
        -- En una implementación real, aquí se llamaría a una Edge Function:
        -- PERFORM http_post('https://<project_ref>.supabase.co/functions/v1/revalidate-document', json_build_object('document_id', doc_record.id)::text);

        -- Por ahora, solo registramos un log para demostrar que el job funciona.
        RAISE LOG 'Re-validating document: %, ID: %', doc_record.nombre_documento, doc_record.id;
    END LOOP;
END;
$$;

-- 3. Programar el job para que se ejecute una vez al día a las 3:00 AM.
-- Usamos '0 3 * * *' como expresión cron.
-- El UNSCHEDULE es para evitar errores si el job ya existe al correr la migración de nuevo.
SELECT cron.schedule(
    'daily-document-revalidation',
    '0 3 * * *',
    $$ SELECT public.revalidate_documents_job(); $$
);

COMMENT ON FUNCTION public.revalidate_documents_job IS 'Job para encontrar y disparar la re-validación de documentos próximos a vencer o con verificaciones antiguas.';
COMMENT ON EXTENSION pg_cron IS 'Used for scheduling periodic background jobs like document re-validation.';
