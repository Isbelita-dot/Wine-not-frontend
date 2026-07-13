# User Stories

## US-001 - Ver catálogo de vinos

**Como** cliente

**Quiero** visualizar todos los vinos disponibles

**Para** encontrar el producto que deseo comprar.

### Criterios de aceptación

- Se muestra un listado de vinos.
- Cada vino incluye imagen, nombre, bodega, precio y categoría.
- La información proviene de la API.

---

## US-002 - Consultar información de un vino

**Como** cliente

**Quiero** acceder a la información detallada de un vino

**Para** conocer sus características antes de comprar.

### Criterios de aceptación

- Se muestran todos los datos del vino.
- La información se obtiene mediante la API REST.

---

## US-003 - Buscar vinos

**Como** cliente

**Quiero** buscar vinos

**Para** encontrar un producto de forma rápida.

### Criterios de aceptación

- El catálogo puede filtrarse mediante el buscador.
- Los resultados se actualizan automáticamente.

---

## US-004 - Gestionar vinos

**Como** administrador

**Quiero** crear nuevos vinos

**Para** mantener actualizado el catálogo.

### Criterios de aceptación

- Existe un formulario de creación.
- Todos los campos obligatorios son validados.
- El vino se almacena en la base de datos.

---

## US-005 - Editar vinos

**Como** administrador

**Quiero** modificar la información de un vino

**Para** mantener los datos actualizados.

### Criterios de aceptación

- Se pueden editar todos los campos.
- Los cambios se guardan correctamente mediante la API.

---

## US-006 - Eliminar vinos

**Como** administrador

**Quiero** eliminar vinos

**Para** retirar productos del catálogo.

### Criterios de aceptación

- Existe confirmación antes de eliminar.
- El vino desaparece del catálogo tras la eliminación.

---

## US-007 - Gestionar opiniones

**Como** cliente

**Quiero** dejar una valoración

**Para** compartir mi experiencia.

### Criterios de aceptación

- El usuario puede escribir un comentario.
- Puede asignar una valoración.
- La información queda almacenada en la base de datos.

---

## US-008 - Consultar opiniones

**Como** cliente

**Quiero** leer opiniones de otros usuarios

**Para** tomar una mejor decisión de compra.

### Criterios de aceptación

- Se muestran todas las opiniones registradas.
- Cada opinión incluye autor, comentario y puntuación.

---

## US-009 - Consultar la documentación de la API

**Como** desarrollador

**Quiero** acceder a la documentación

**Para** conocer todos los endpoints disponibles.

### Criterios de aceptación

- Existe una página de documentación.
- Se proporciona acceso a Swagger UI.
- Se describen los principales recursos de la API.