# Documentación de Servicios Web (API REST)
**Evidencia:** GA7-220501096-AA5-EV03 – Diseño y desarrollo de servicios web – proyecto  
**Programa:** Análisis y Desarrollo de Software (SENA)  
**URL Base:** `http://localhost:3000/api/v1`  
**Formato de intercambio:** `application/json`

---

## 1. Módulo de Usuarios (`/api/v1/usuarios`)

### 1.1 Listar todos los usuarios
* **Método:** `GET`
* **Ruta:** `/api/v1/usuarios`
* **Respuesta exitosa (`200 OK`):**
```json
{
  "estado": "ok",
  "total": 2,
  "datos": [
    {
      "id": 1,
      "nombre": "Leidy Muñoz",
      "correo": "leidy.munoz@ejemplo.com",
      "rol": "administrador",
      "activo": true,
      "creadoEn": "2026-11-29T10:00:00.000Z"
    }
  ]
}
```

### 1.2 Consultar usuario por ID
* **Método:** `GET`
* **Ruta:** `/api/v1/usuarios/:id`
* **Parámetros de ruta:** `id` (entero positivo)
* **Respuesta exitosa (`200 OK`):** Devuelve el objeto del usuario solicitado.
* **Respuestas de error:**
  * `400 Bad Request`: Si `id` no es un entero positivo.
  * `404 Not Found`: Si no existe un usuario con el `id` indicado.

### 1.3 Crear un nuevo usuario
* **Método:** `POST`
* **Ruta:** `/api/v1/usuarios`
* **Cuerpo de la petición (`JSON`):**
```json
{
  "nombre": "Ana Gómez",
  "correo": "ana.gomez@ejemplo.com",
  "rol": "operador",
  "activo": true
}
```
* **Validaciones:**
  * `nombre`: obligatorio, mínimo 3 caracteres.
  * `correo`: obligatorio, formato de correo electrónico válido y único.
  * `rol`: opcional (`administrador`, `cliente`, `operador`). Por defecto: `cliente`.
* **Respuesta exitosa (`201 Created`):** Devuelve el usuario creado con su `id` asignado.
* **Respuestas de error:** `400 Bad Request` (validación fallida) o `409 Conflict` (correo duplicado).

### 1.4 Actualizar usuario existente
* **Método:** `PUT`
* **Ruta:** `/api/v1/usuarios/:id`
* **Cuerpo de la petición (`JSON`):** Igual estructura que en `POST`.
* **Respuesta exitosa (`200 OK`):** Devuelve el usuario actualizado.
* **Respuestas de error:** `400 Bad Request`, `404 Not Found` o `409 Conflict`.

### 1.5 Eliminar usuario
* **Método:** `DELETE`
* **Ruta:** `/api/v1/usuarios/:id`
* **Respuesta exitosa (`200 OK`):** Confirma la eliminación y devuelve el registro eliminado.
* **Respuestas de error:** `400 Bad Request` o `404 Not Found`.

---

## 2. Módulo de Servicios (`/api/v1/servicios`)

### 2.1 Listar todos los servicios
* **Método:** `GET`
* **Ruta:** `/api/v1/servicios`
* **Respuesta exitosa (`200 OK`):** Listado completo de servicios registrados.

### 2.2 Consultar servicio por ID
* **Método:** `GET`
* **Ruta:** `/api/v1/servicios/:id`
* **Respuesta exitosa (`200 OK`):** Objeto del servicio encontrado.
* **Respuestas de error:** `400 Bad Request` o `404 Not Found`.

### 2.3 Registrar nuevo servicio
* **Método:** `POST`
* **Ruta:** `/api/v1/servicios`
* **Cuerpo de la petición (`JSON`):**
```json
{
  "codigo": "SRV-003",
  "nombre": "Auditoría de Sistemas",
  "descripcion": "Evaluación técnica de seguridad y arquitectura.",
  "precio": 450000,
  "disponible": true
}
```
* **Validaciones:**
  * `codigo`: obligatorio, mínimo 3 caracteres, único.
  * `nombre`: obligatorio, mínimo 3 caracteres.
  * `precio`: obligatorio, numérico mayor o igual a `0`.
* **Respuesta exitosa (`201 Created`):** Devuelve el servicio creado.
* **Respuestas de error:** `400 Bad Request` o `409 Conflict` (código duplicado).

### 2.4 Actualizar servicio
* **Método:** `PUT`
* **Ruta:** `/api/v1/servicios/:id`
* **Respuesta exitosa (`200 OK`):** Devuelve el servicio actualizado.

### 2.5 Eliminar servicio
* **Método:** `DELETE`
* **Ruta:** `/api/v1/servicios/:id`
* **Respuesta exitosa (`200 OK`):** Confirma la eliminación del servicio.
