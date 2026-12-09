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

## 9 de diciembre

### Trabajo en clase
- **Qué he hecho funcionar:** 
  - Carga automática de la plantilla al arrancar la aplicación usando `useEffect` (con dependencias `[]` y función de limpieza) en `App.jsx`, retirando el botón de carga manual.
  - Nuevo componente `FiltroCategoria.jsx` con selector (*Todas* y categorías del 1 al 10) que filtra el estado `empleados` sin realizar nuevas peticiones al servidor.
  - Actualización de `ListaEmpleados.jsx` para mostrar los estados *«Cargando empleados…»*, aviso de error, *«No hay empleados registrados»* y *«No hay empleados en esta categoría»*.
- **Cómo lo he comprobado:** 
  - Revisando la pestaña **Red** de las DevTools al recargar la página para verificar que se lanza un único `GET /empleados` automático y que cambiar de categoría no genera nuevas peticiones.
  - Probando los distintos mensajes con `json-server` detenido, con el array de empleados vacío y filtrando por categorías con y sin resultados.
- **Qué queda pendiente o dónde me he atascado:** 
  - Sin bloqueos: el filtrado y `useEffect` funcionan.

### Trabajo en casa
- **Qué he añadido o corregido:** **NO APLICA** -- No se ha necesitado completar tarea en casa.
- **Cómo lo he comprobado:** **NO APLICA** -- No se ha necesitado realizar comprobaciones en casa.
