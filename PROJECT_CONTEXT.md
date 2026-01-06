# Manifiesto Técnico: Carga360

## 1. Visión General
Carga360 es un SaaS de logística inteligente (Enterprise Grade) diseñado para el mercado latinoamericano. Gestiona el ciclo completo de transporte: desde el cumplimiento normativo (RNDC/DIAN) hasta el rastreo en tiempo real y la auditoría de riesgos (LA/FT).

## 2. Función Social y Objetivos
Más allá de ser una herramienta comercial, Carga360 tiene como objetivo generar un impacto social positivo en el ecosistema de transporte de América Latina:

- **Formalización del Sector:** Facilitar el cumplimiento de las normativas gubernamentales (DIAN, RNDC) para transportistas de todos los tamaños, reduciendo la informalidad y mejorando la seguridad y la recaudación fiscal.
- **Democratización Tecnológica:** Ofrecer a pequeñas y medianas empresas de transporte acceso a tecnología de grado corporativo (SaaS), nivelando el campo de juego y permitiéndoles competir con grandes operadores.
- **Seguridad Vial:** Contribuir a la reducción de la siniestralidad mediante el monitoreo de vehículos, alertas de mantenimiento proactivas y seguimiento de los hábitos de conducción.
- **Eficiencia y Sostenibilidad:** Optimizar la logística para reducir costos, tiempos de entrega y el consumo de combustible, disminuyendo así la huella de carbono del sector.
- **Transparencia y Lucha Contra el Crimen:** Proveer trazabilidad total de la carga y herramientas como el módulo LA/FT para prevenir el uso de la logística en actividades ilícitas, aumentando la confianza y seguridad en la cadena de suministro.

## 3. Stack Tecnológico Core
- **Framework:** Next.js (App Router, version >=14).
- **Lenguaje:** TypeScript (Strict Mode).
- **Estilos:** Tailwind CSS con una paleta "Petróleo & Naranja".
- **Backend/BaaS:** Supabase (Auth, PostgreSQL, Realtime, Storage).
- **IA:** Google Gemini (Flash/Pro) mediante `@google/genai`.
- **Mapas:** Leaflet.js con tiles de CartoDB (Dark Matter).

## 4. Arquitectura de Datos Híbrida (Crítico)
Para manejar miles de conductores sin saturar la base de datos, usamos un modelo de **Ingesta vía Proxy**:
1. **Entrada:** Las Apps móviles (iOS/Android - Flutter) envían GPS al Route Handler `/api/proxy/gps`.
2. **Validación:** El servidor valida lógica de negocio (exceso de velocidad, geofencing).
3. **Difusión:** Se usa `Supabase Broadcast` (WebSockets) para mover los iconos en el Dashboard del administrador con latencia <100ms.
4. **Persistencia:** Solo se hace `INSERT` en la DB si hay un cambio significativo o evento legal.

## 5. Módulos y Rutas Principales
La aplicación se organiza en torno a un layout principal (`src/app/dashboard/layout.tsx`) que da acceso a los siguientes módulos:

| Módulo | Ruta | Archivo Principal | Descripción |
| :--- | :--- | :--- | :--- |
| **Dashboard** | `/dashboard` | `page.tsx` | Vista general y KPIs. |
| **Asistente AI** | `/dashboard/assistant` | `assistant/page.tsx` | Interfaz de chat para control por IA. |
| **Manifiestos** | `/dashboard/manifests` | `manifests/page.tsx` | Gestión de manifiestos de carga (RNDC). |
| **Remesas** | `/dashboard/remesas` | `remesas/page.tsx` | Administración de remesas y guías. |
| **Costos de Viaje**| `/dashboard/costs` | `costs/page.tsx` | Registro y control de costos operativos. |
| **Facturación** | `/dashboard/invoicing` | `invoicing/page.tsx` | Integración con DIAN (UBL 2.1). |
| **Cartera** | `/dashboard/wallet` | `wallet/page.tsx` | Gestión de cartera y recaudos. |
| **RR.HH.** | `/dashboard/hr` | `hr/page.tsx` | Administración de personal. |
| **Reportes** | `/dashboard/reportes` | `reportes/page.tsx` | Exportación de datos en formato CSV. |
| **Conductores** | `/dashboard/drivers` | `drivers/page.tsx` | Base de datos de conductores. |
| **Vehículos** | `/dashboard/vehicles` | `vehicles/page.tsx` | Gestión de la flota vehicular. |
| **Rutas** | `/dashboard/routes` | `routes/page.tsx` | Planificación y gestión de rutas. |
| **Mantenimiento** | `/dashboard/maintenance` | `maintenance/page.tsx` | Control de mantenimientos preventivos. |
| **Compliance LA/FT**| `/dashboard/compliance`| `compliance/page.tsx`| Módulo para consulta en listas restrictivas. |
| **Configuración** | `/dashboard/settings` | `settings/page.tsx` | Ajustes globales, RNDC y módulos avanzados. |

## 6. Lógica de Negocio Clave
- **Compliance (LA/FT):** Es un sistema de "Gatekeeper". Si un conductor/vehículo tiene un reporte en `compliance_checks` con nivel "Crítico", el servicio en `src/lib/services/manifests.ts` bloquea automáticamente la creación de nuevos manifiestos para esa entidad.
- **Asistente AI:** El núcleo en `assistant/page.tsx` usa **Function Calling**. Puede leer la flota, registrar gastos y auditar rutas conectándose a los servicios definidos en `src/lib/ai/tools.ts`.

## 7. Estructura de Archivos Clave
- `src/app/dashboard/layout.tsx`: El layout principal que contiene la navegación y la estructura de la página.
- `src/app/dashboard/settings/page.tsx`: La página de configuración que ahora sirve como punto de entrada para módulos especializados.
- `src/lib/services/`: Lógica de comunicación con Supabase y lógica de negocio desacoplada de la UI.
- `src/app/api/proxy/`: Endpoints de alta frecuencia para telemetría.
- `src/lib/ai/tools.ts`: Definición de funciones que la IA puede ejecutar.
- `src/components/maps/`: Componentes para la visualización de telemetría en vivo.
- `src/components/ui/`: Componentes de UI reutilizables y de bajo nivel.

## 8. Cambios Recientes
- **Refactorización de UI (Q4 2025):** El **"Módulo LA/FT"** se movió desde la barra de navegación principal a la sección de **Configuración -> Sistema**. Esto se hizo para limpiar la interfaz principal, reservándola para operaciones diarias y moviendo los módulos de consulta especializada a una sección de configuración avanzada, ya que no es cotidiano y posiblemente en un futuro se remueva el Módulo LA/FT por inconsistencia con el software tipo operativo. El acceso al módulo se encuentra ahora en la ruta `/dashboard/settings`.
