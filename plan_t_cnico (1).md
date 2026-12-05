# Plan Técnico

## Estructura de módulos

### Backend (Node.js + Express + MongoDB)
* `index.js`: Punto de entrada, carga de `.env`, conexión a MongoDB Atlas, middlewares globales (`express.json`, `cors`) y montaje de routers (`/`, `/fruta`, `/venta`).
* `Middleware/encodeToken.js`: Firma de JWT (`HS256`) con `id`, `nombre` y expiración configurable (`JWT_EXPIRA`) *(RF-3)*.
* `Middleware/decodeToken.js`: Extracción y verificación de firma/expiración en encabezado `Authorization: Bearer <token>` *(RF-5, RF-6)*.
* `modelo/usuarios.model.js`: Esquema Mongoose `Usuarios` con contraseña oculta (`select: false`) *(RF-1)*.
* `modelo/frutas.model.js`: Esquema Mongoose `Frutas` con precio `Double` y validaciones *(RF-7)*.
* `modelo/ventas.model.js`: Esquema Mongoose `Ventas` con referencias `ObjectId` a `Usuarios` y `Frutas` *(RF-11)*.
* `control/usuariocontrol.js`: Registro con hash `bcrypt` y login con verificación de credenciales *(RF-1..4)*.
* `control/frutas.control.js`: Operaciones CRUD completas (`alta`, `buscar`, `buscarEspecifico`, `actualizar`, `borrar`) *(RF-7..10)*.
* `control/ventas.control.js`: Registro de venta con cálculo automático de `total` y consulta con `.populate()` *(RF-11..13)*.
* `routers/usuarios.routes.js`: Rutas públicas (`/registro`, `/login`).
* `routers/frutas.routes.js`: Rutas protegidas con `decodeToken` (`/fruta/*`).
* `routers/ventas.routes.js`: Rutas protegidas con `decodeToken` (`/venta/*`).

### Frontend (React + Vite)
* `src/services/api.js`: Cliente HTTP (`fetch`/`axios`) que adjunta automáticamente `Authorization: Bearer <token>` y captura errores `401`.
* `src/pages/Login.jsx` y `src/pages/Registro.jsx`: Formularios de autenticación y almacenamiento del JWT en `localStorage` *(RF-1..4, RF-14)*.
* `src/pages/Frutas.jsx`: Tabla de inventario y formularios para crear, editar y eliminar frutas *(RF-7..10, RF-14)*.
* `src/pages/Ventas.jsx`: Formulario de alta de ventas y tabla de historial poblado con usuario y fruta *(RF-11..14)*.
* `src/components/RutaPrivada.jsx`: Protección de vistas del cliente cuando no existe token activo.

---

## Modelo de datos (MongoDB / Mongoose)

```json
// Colección: usuarios
{
  "_id": "ObjectId",
  "nombre": "String (required, unique, trim)",
  "password": "String (required, hash bcrypt, select: false)",
  "fecha_creacion": "Date (default: Date.now)"
}

// Colección: frutas
{
  "_id": "ObjectId",
  "nombre": "String (required, trim)",
  "categoria": "String (required, trim)",
  "precio": "Double (required)",
  "fecha_creacion": "Date (default: Date.now)"
}

// Colección: ventas (relaciona Usuarios y Frutas)
{
  "_id": "ObjectId",
  "usuario": "ObjectId -> ref: 'Usuarios' (required)",
  "fruta": "ObjectId -> ref: 'Frutas' (required)",
  "cantidad": "Number (required, min: 1)",
  "total": "Double (required, calculado en servidor)",
  "fecha_creacion": "Date (default: Date.now)"
}
```

---

## Algoritmo de autenticación y cálculo de venta (RF-3..6, RF-11)
* **Validación JWT:** Extraer `<token>` de `Authorization: Bearer <token>` $\rightarrow$ ejecutar `jwt.verify(token, JWT_SECRET)` $\rightarrow$ si falla o expira devolver `401`; si es válido adjuntar `req.usuario` y continuar.
* **Cálculo de venta:** Verificar existencia de usuario y fruta mediante `findById` $\rightarrow$ si alguno no existe devolver `400`.
* Obtener `fruta.precio` desde MongoDB y calcular $\text{total} = \text{fruta.precio} \times \text{Number(cantidad)}$ antes de guardar.

---

## Decisiones técnicas
* Express + Mongoose sobre Node.js con variables de entorno en `.env` (`MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRA`) para proteger secretos.
* **Seguridad de contraseñas:** Cifrado con `bcrypt` (10 rondas) al registrar y `select: false` en `usuariosSchema` para ocultar el hash en consultas *(RF-1)*.
* **Cálculo del total en el servidor:** Se ignora cualquier total enviado por el cliente; se deriva directamente de `fruta.precio` en la base de datos *(RF-11)*.
* **Control de errores estandarizado:** Captura de `ValidationError` y `CastError` devolviendo código `400` con mensajes en español *(RF-10, RF-13)*.

---

## Contrato API REST

### Públicas
* `POST /registro` | `POST /login` $\rightarrow$ JSON con código HTTP `200` (éxito) o `400`/`401` (error).

### Protegidas (`Authorization: Bearer <token>`)
* `POST /fruta/alta` | `GET /fruta/buscar` | `GET /fruta/buscarEspecifico/:id` | `PUT /fruta/actualizar/:id` | `DELETE /fruta/borrar/:id`
* `POST /venta/alta` | `GET /venta/buscar`
* Respuestas JSON uniformes (`{ mensaje, ...datos }`) con códigos `200`, `400`, `401` y `500` según spec.

---

## Estrategia de tests
* Pruebas de API (Postman / Thunder Client) verificando login válido ($200 + \text{JWT}$), credenciales erróneas (`401`) y bloqueo de rutas protegidas sin token o con token expirado/inválido (`401`).
* Pruebas de CRUD de frutas y ventas validando errores `400` (campos faltantes, `CastError`, IDs inexistentes) y cálculo automático de total.
* Pruebas funcionales en React + Vite comprobando persistencia del JWT, envío de encabezados autorizados y flujo completo de pantallas.