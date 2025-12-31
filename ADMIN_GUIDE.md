# Guía de Administración - Sistema de Tenants y Usuarios

Esta guía explica cómo usar el panel de superadministrador para gestionar empresas (tenants) y usuarios en Carga360.

---

## 🔐 Acceso al Panel de Administración

### Credenciales de Superadmin

**Email:** supremes@carga360.com.co  
**Password:** (tu contraseña configurada)  
**URL:** `/admin`

Cuando inicies sesión con estas credenciales, serás redirigido automáticamente a `/admin`.

---

## 🏢 Gestión de Empresas (Tenants)

### Ver Empresas

En el dashboard de admin (`/admin`) verás una tabla con todas las empresas registradas:
- Nombre de la empresa
- Subdominio
- Estado
- Fecha de registro

### Crear Nueva Empresa

1. En el dashboard, haz clic en **"Añadir Empresa"**
2. O navega a `/admin/empresas/nueva`
3. Completa el formulario:
   - **Nombre de la Empresa**: Nombre completo (Ej: "Transportes ABC S.A.S.")
   - **Subdominio**: Identificador único (Ej: "transportes-abc")
     - Solo letras minúsculas, números y guiones
     - Se mostrará como: `transportes-abc.carga360.com`
4. Haz clic en **"Crear Empresa"**

**Resultado:**
- Se crea un nuevo tenant con UUID único
- Aparece en la lista de empresas
- Ya puedes asignar usuarios a esta empresa

---

## 👥 Gestión de Usuarios

### Crear Nuevo Usuario

1. En el dashboard, haz clic en **"Crear Usuario"**
2. O navega a `/admin/usuarios/nuevo`
3. Completa el formulario:
   - **Nombre Completo**: (Opcional) Ej: "Juan Pérez"
   - **Email**: Correo que usará para login (Ej: "juan@empresaabc.com")
   - **Contraseña**: Mínimo 6 caracteres
   - **Confirmar Contraseña**: Debe coincidir
   - **Empresa**: Selecciona la empresa a la que pertenece
   - **Rol en la Empresa**:
     - **Admin**: Puede gestionar usuarios y datos de la empresa
     - **Member**: Usuario normal con acceso a los datos
4. Haz clic en **"Crear Usuario"**

**Resultado:**
- Se crea el usuario en auth.users
- Se crea su perfil en la tabla profiles
- Se asigna a la empresa en user_tenants
- El usuario puede iniciar sesión y ver solo los datos de su empresa

---

## 🎯 Roles en el Sistema

### Superadmin
- **Definido en:** `profiles.role = 'superadmin'`
- **Acceso:** `/admin`
- **Permisos:** 
  - ✅ Ve TODAS las empresas
  - ✅ Crea/edita/elimina empresas
  - ✅ Crea/edita/elimina usuarios
  - ✅ Asigna usuarios a empresas
- **Ejemplo:** supremes@carga360.com.co

### Admin (de empresa)
- **Definido en:** `user_tenants.role = 'admin'`
- **Acceso:** `/dashboard`
- **Permisos:**
  - ✅ Ve solo datos de SU empresa
  - ✅ Gestiona usuarios de su empresa
  - ✅ Gestiona datos operativos
- **Ejemplo:** admin@empresaabc.com

### Member (usuario normal)
- **Definido en:** `user_tenants.role = 'member'`
- **Acceso:** `/dashboard`
- **Permisos:**
  - ✅ Ve solo datos de SU empresa
  - ✅ Usa funcionalidades operativas
  - ❌ No puede gestionar usuarios
- **Ejemplo:** juan@empresaabc.com

---

## 🔒 Cómo Funciona el Multitenancy

### Separación de Datos

Cada empresa tiene un `tenant_id` único (UUID). Ejemplos:
- Empresa Demo: `00000000-0000-0000-0000-000000000001`
- Empresa ABC: `00000000-0000-0000-0000-000000000002`
- Empresa XYZ: `00000000-0000-0000-0000-000000000003`

### Filtrado Automático

**Cuando un usuario inicia sesión:**
1. Se identifica su `user_id` (auth.users)
2. Se busca su `tenant_id` en la tabla `user_tenants`
3. Las políticas RLS filtran automáticamente:
   - Solo ve conductores de su tenant
   - Solo ve vehículos de su tenant
   - Solo ve despachos de su tenant
   - etc.

**Superadmin es especial:**
- No está en `user_tenants`
- Su rol está en `profiles.role = 'superadmin'`
- Las políticas RLS incluyen `OR is_superadmin()`
- Por eso puede ver TODO

---

## 📊 Estructura de Base de Datos

### Tablas Principales

#### `tenants` (Empresas)
```sql
- id: UUID (Primary Key)
- name: TEXT (Nombre de la empresa)
- subdomain: TEXT (Identificador único)
- settings: JSONB (Configuración)
- created_at: TIMESTAMPTZ
```

#### `user_tenants` (Relación Usuario-Empresa)
```sql
- id: UUID (Primary Key)
- user_id: UUID (FK a auth.users)
- tenant_id: UUID (FK a tenants)
- role: TEXT ('admin' o 'member')
- created_at: TIMESTAMPTZ
```

#### `profiles` (Perfil de Usuario)
```sql
- id: UUID (Primary Key, FK a auth.users)
- email: TEXT
- nombre: TEXT
- role: TEXT ('superadmin', 'user', etc.)
```

### Funciones SQL Importantes

#### `get_user_tenant_id()`
Retorna el `tenant_id` del usuario autenticado.
```sql
SELECT get_user_tenant_id();
```

#### `is_superadmin()`
Verifica si el usuario actual es superadmin.
```sql
SELECT is_superadmin();
```

---

## 🚀 Flujo de Trabajo Típico

### Configurar Nueva Empresa

1. **Superadmin crea la empresa**
   - Accede a `/admin/empresas/nueva`
   - Completa: Nombre y Subdominio
   - Submit → Se crea tenant con UUID único

2. **Superadmin crea usuarios para esa empresa**
   - Accede a `/admin/usuarios/nuevo`
   - Completa datos del usuario
   - Selecciona la empresa recién creada
   - Asigna rol (admin o member)
   - Submit → Usuario creado y asignado

3. **Usuario inicia sesión**
   - Va a `/login`
   - Ingresa email y password
   - Es redirigido a `/dashboard`
   - Ve SOLO los datos de su empresa

4. **Usuario trabaja normalmente**
   - Crea conductores → se guardan con su tenant_id
   - Crea vehículos → se guardan con su tenant_id
   - Crea despachos → se guardan con su tenant_id
   - Todo es automático gracias a RLS

---

## 🛠️ Archivos Importantes

### Backend (Server Actions)
- `src/app/actions/admin/tenants.ts`
  - `createTenant()` - Crear empresa
  - `createUserWithTenant()` - Crear usuario
  - `listTenants()` - Listar empresas
  - `listAllUsers()` - Listar usuarios

### Componentes UI
- `src/components/admin/CreateTenantForm.tsx` - Formulario crear empresa
- `src/components/admin/CreateUserForm.tsx` - Formulario crear usuario
- `src/components/admin/TenantList.tsx` - Lista de empresas

### Páginas
- `src/app/(admin)/admin/page.tsx` - Dashboard principal
- `src/app/(admin)/admin/empresas/nueva/page.tsx` - Crear empresa
- `src/app/(admin)/admin/usuarios/nuevo/page.tsx` - Crear usuario

### Base de Datos
- `migrations/create_tenants_system.sql` - Script de creación completo

### Configuración
- `src/lib/tenant.ts` - Helpers para multitenancy

---

## ✅ Checklist de Verificación

Después de crear una empresa y usuarios, verifica:

- [ ] La empresa aparece en `/admin`
- [ ] Los usuarios pueden iniciar sesión
- [ ] Los usuarios son redirigidos a `/dashboard` (no a `/admin`)
- [ ] Los usuarios solo ven datos de su empresa
- [ ] Al crear un conductor, se guarda con el tenant_id correcto
- [ ] Superadmin puede ver todas las empresas
- [ ] Superadmin puede ver datos de todas las empresas

---

## 🆘 Troubleshooting

### Usuario no puede ver datos

**Problema:** Usuario inicia sesión pero no ve conductores/vehículos/etc.

**Solución:**
1. Verificar que el usuario esté en `user_tenants`:
   ```sql
   SELECT * FROM user_tenants WHERE user_id = '{user_id}';
   ```
2. Verificar que los datos tengan `tenant_id`:
   ```sql
   SELECT COUNT(*), tenant_id FROM conductores GROUP BY tenant_id;
   ```

### Superadmin no puede crear empresas

**Problema:** Error al crear empresa desde `/admin/empresas/nueva`

**Solución:**
1. Verificar que el usuario tenga `role = 'superadmin'` en `profiles`:
   ```sql
   SELECT id, email, role FROM profiles WHERE email = 'supremes@carga360.com.co';
   ```
2. Si no es superadmin:
   ```sql
   UPDATE profiles SET role = 'superadmin' WHERE email = 'supremes@carga360.com.co';
   ```

### Error "tenant not found"

**Problema:** Usuario creado pero no puede acceder

**Solución:**
1. Verificar que la empresa existe:
   ```sql
   SELECT * FROM tenants WHERE id = '{tenant_id}';
   ```
2. Verificar la relación user-tenant:
   ```sql
   SELECT * FROM user_tenants WHERE user_id = '{user_id}';
   ```

---

## 📞 Soporte

Si necesitas ayuda adicional:
1. Revisa los logs en Supabase Dashboard
2. Verifica las políticas RLS en Database → Policies
3. Revisa la consola del navegador para errores de frontend

---

**Versión:** 1.0.0  
**Última actualización:** 2024  
**Superadmin:** supremes@carga360.com.co