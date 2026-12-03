# Seguimiento del proyecto

## 3 de diciembre

### Trabajo en clase
- **Qué he hecho funcionar:** 
  - Configuración del entorno con Vite (`gestion-nominas`) y levantamiento de la API local con `json-server` en el puerto 3000 (`db.json` con `--id dni`).
  - Arquitectura modular en React (`Cabecera`, `ListaEmpleados`, `Empleado` y `conexion.js`).
  - Consulta asíncrona `GET /empleados` conectada al botón *Cargar datos* con control de estados (`empleados`, `cargando`, `error`), bloqueo del botón durante la espera y diferenciación entre lista vacía y error de red.
- **Cómo lo he comprobado:** 
  - Verificando en el navegador el endpoint `http://localhost:3000/empleados`.
  - Probando los tres estados en la interfaz: lista vacía inicial, carga correcta de los 4 empleados con el servidor activo y mensaje de error al detener `json-server` (`Ctrl + C`).
- **Qué queda pendiente o dónde me he atascado:** 
  - Me atasqué brevemente al olvidar el `return` y el `throw error` en `conexion.js`, lo que provocaba un `TypeError` al leer `empleados.length`. Ya está solucionado.
  - Queda pendiente para próximas sesiones integrar la gestión y consulta de `/nominas`.

### Trabajo en casa
- **Qué he añadido o corregido:** **NO APLICA** -- No se ha necesitado completar tarea en casa.
- **Cómo lo he comprobado:** **NO APLICA** -- No se ha necesitado realizar comprobaciones en casa.