# Manifiesto Técnico: Carga360

## 1. Visión General
Carga360 es un SaaS de logística inteligente (Enterprise Grade) diseñado para el mercado latinoamericano. Gestiona el ciclo completo de transporte: desde el cumplimiento normativo (RNDC/DIAN) hasta el rastreo en tiempo real y la auditoría de riesgos (LA/FT).

## 2. Stack Tecnológico Core
- **Framework:** Next.js 16 (App Router).
- **Lenguaje:** TypeScript (Strict Mode).
- **Estilos:** Tailwind CSS con una paleta "Petróleo & Naranja".
- **Backend/BaaS:** Supabase (Auth, PostgreSQL, Realtime, Storage).
- **IA:** Google Gemini 3 (Flash/Pro) mediante `@google/genai`.
- **Mapas:** Leaflet.js con tiles de CartoDB (Dark Matter).

## 3. Arquitectura de Datos Híbrida (Crítico)
Para manejar miles de conductores sin saturar la base de datos, usamos un modelo de **Ingesta vía Proxy**:
1. **Entrada:** Las Apps móviles (iOS/Android - Flutter) envían GPS al Route Handler `/api/proxy/gps`.
2. **Validación:** El servidor valida lógica de negocio (exceso de velocidad, geofencing).
3. **Difusión:** Se usa `Supabase Broadcast` (WebSockets) para mover los iconos en el Dashboard del administrador con latencia <100ms.
4. **Persistencia:** Solo se hace `INSERT` en la DB si hay un cambio significativo o evento legal.

## 4. Módulos y Lógica de Negocio
- **Manifiestos:** Integración con RNDC (Proceso 4). Generación de XML UBL para el Ministerio.
- **Facturación:** Integración con DIAN (UBL 2.1). Firma digital y CUFE.
- **Compliance (SARLAFT):** Sistema de "Gatekeeper". Si un conductor/vehículo tiene un reporte en `compliance_checks` con nivel "Crítico", el servicio de `manifests.ts` bloquea automáticamente el despacho.
- **Asistente AI:** Núcleo en `assistant/page.tsx` que usa **Function Calling**. Puede leer la flota, registrar gastos y auditar rutas conectándose a los servicios en `src/lib/services`.

## 5. Estructura de Archivos Clave
- `src/lib/services/`: Lógica de comunicación con Supabase y lógica de negocio.
- `src/app/api/proxy/`: Endpoints de alta frecuencia para telemetría.
- `src/lib/ai/tools.ts`: Definición de funciones que la IA puede ejecutar.
- `src/components/maps/`: Visualización de telemetría en vivo.

## 6. Reglas de Desarrollo
- **Seguridad:** Usar siempre RLS (Row Level Security).
- **UI:** Mantener estética minimalista, profesional y oscura para el monitor de flota.
- **IA:** No exponer llaves. Usar `process.env.API_KEY`.
