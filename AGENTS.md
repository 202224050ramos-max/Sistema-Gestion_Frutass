# AGENTS.md — Sistema de Gestión de Frutería

## Proyecto
Aplicación web full-stack para el control de inventario de frutas, registro de ventas y autenticación de usuarios.
- **Backend:** API REST en Node.js + Express (`index.js`), persistencia en MongoDB Atlas con Mongoose (`modelo/`), lógica de negocio (`control/`), middlewares JWT (`Middleware/`) y enrutamiento (`routers/`).
- **Frontend:** SPA en React + Vite (`frontend/src/`), cliente HTTP con inyección de token (`services/api.js`), vistas (`pages/`) y protección de rutas (`components/RutaPrivada.jsx`).

## Comandos
- Instalar dependencias (Backend / Frontend): `npm install` (en raíz y en `frontend/`)
- Ejecutar Backend: `node index.js` 
- Ejecutar Frontend: `cd frontend && npm run dev`
- Pruebas de API: Colección en Postman / Thunder Client (`POST /registro`, `POST /login`, `/fruta/*`, `/venta/*`)

## Estilo y Arquitectura
- **JavaScript (ES6+ / CommonJS en backend, JSX en frontend):** Identificadores de código y rutas en español siguiendo la estructura existente (`alta`, `buscar`, `buscarEspecifico`, `actualizar`, `borrar`), mensajes de error y respuestas JSON siempre en español.
- **Seguridad:**
  - Contraseñas hasheadas con `bcrypt` (10 rondas) y ocultas en consultas mediante `select: false` en el esquema `Usuarios`.
  - Autenticación mediante JWT (`HS256`) en encabezado `Authorization: Bearer <token>`.
  - Secretos (`MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRA`) gestionados exclusivamente en `.env` (nunca hardcodeados).
- **Lógica de negocio:** El cálculo de `total = fruta.precio * cantidad` se ejecuta estrictamente en el servidor consultando el precio real en MongoDB; nunca confiar en montos enviados por el cliente.
- **Manejo de errores:** Capturar `ValidationError` y `CastError` devolviendo código HTTP `400`, fallos de autenticación/token con `401` y respuestas JSON uniformes (`{ mensaje, ...datos }`).

## Reglas
- Lee `Spec.md`, `Plantec.md` y `Tasks.md` antes de modificar o agregar código.
- No cambies los contratos de endpoints (`/registro`, `/login`, `/fruta/*`, `/venta/*`), modelos de datos ni agregues funcionalidades fuera del alcance del MVP (como descuento de stock o roles) sin actualizar primero la especificación.
- No modifiques archivos de documentación (`Spec.md`, `Plantec.md`, `Tasks.md`) ni subas archivos `.env` al repositorio salvo petición explícita.
- Respeta el flujo de ramas Git (`feature/*` $\rightarrow$ `develop` $\rightarrow$ `master`).

## Al terminar cualquier tarea
- Verifica que el servidor backend levante sin errores de conexión a MongoDB y que el frontend compile sin advertencias críticas.
- Confirma que los endpoints afectados respondan correctamente a casos válidos (`200`), errores de validación (`400`) y accesos no autorizados (`401`), indicando en tu respuesta qué criterios de aceptación de `Tasks.md` quedaron cubiertos[cite: 1, 2, 3, 4].