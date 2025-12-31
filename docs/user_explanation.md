He analizado el código de creación de usuarios y te confirmo que tus suposiciones son correctas:

1.  **Sí, al crear un usuario desde el formulario, se crea un usuario en el sistema de autenticación de Supabase.** La aplicación utiliza `supabase.auth.admin.createUser` para esto.
2.  **Sí, el sistema está diseñado para la multitenencia.** Después de crear el usuario en "Auth", se le asigna a la "Empresa" (tenant) que seleccionaste. Esto se hace en una tabla intermedia `user_tenants` que relaciona a cada usuario con su empresa. Cuando un usuario inicie sesión, la lógica de la aplicación debería usar esta relación para mostrarle únicamente los datos de su empresa.

### Problema que he encontrado

He detectado un error en el proceso. La función `createUserWithTenant` intenta guardar el `nombre` y el `email` en la tabla `profiles`, pero como ya vimos, esas columnas no existen en esa tabla. Esto no hace que la creación del usuario falle (se captura el error y se ignora), pero es un error que debería corregirse.

Voy a corregir esta función para que no intente escribir en columnas que no existen.