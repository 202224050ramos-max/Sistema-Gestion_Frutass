# Tareas — Sistema de Gestión de Frutería (MVP)

- [ ] **T1. Configuración del entorno y esqueleto del proyecto** *(Responsables: Nat, Chris, Emir, Semiramis)*
      Configurar repositorio GitHub, tablero Jira, variables de entorno (`.env.example` con `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRA`) e inicializar `index.js` con conexión a MongoDB Atlas y middlewares globales (`express.json`, `cors`). (RF: —)
      **Hecho cuando:** Servidor Node.js + Express arranca sin errores, conecta a MongoDB Atlas y la documentación base (`spec.md`, `plan.md`, `tasks.md`) está versionada.

- [ ] **T2. Modelos de datos en Mongoose (`Usuarios`, `Frutas`, `Ventas`)** *(Responsable: Emir)*
      Implementar esquemas `modelo/usuarios.model.js` (con `select: false` en `password`), `modelo/frutas.model.js` (`precio` Double) y `modelo/ventas.model.js` (referencias `ObjectId` a `Usuarios` y `Frutas`). (RF-1, RF-7, RF-11)
      **Hecho cuando:** Los tres modelos validan tipos obligatorios, restricciones (`unique`, `min: 1`) y relaciones referenciales en MongoDB.

- [ ] **T3. Middlewares de autenticación JWT (`encodeToken` y `decodeToken`)** *(Responsable: Chris)*
      Implementar firma de tokens `HS256` con expiración en `Middleware/encodeToken.js` y verificación del encabezado `Authorization: Bearer <token>` en `Middleware/decodeToken.js` adjuntando `req.usuario`. (RF-3, RF-5, RF-6)
      **Hecho cuando:** Peticiones sin token, con formato inválido, firma alterada o expiradas son interceptadas devolviendo estado `401`.

- [ ] **T4. Controlador y rutas públicas de Usuarios (`/registro` y `/login`)** *(Responsables: Semiramis, Nat)*
      Implementar `control/usuariocontrol.js` (hash `bcrypt` de 10 rondas, validación de contraseña mínima de 6 caracteres y verificación de login) y exponer rutas en `routers/usuarios.routes.js`. (RF-1, RF-2, RF-3, RF-4)
      **Hecho cuando:** `POST /registro` devuelve `200` sin exponer hash (o `400` si hay duplicados/datos inválidos) y `POST /login` emite JWT con `200` (o `401` ante credenciales incorrectas).

- [ ] **T5. Controlador y rutas protegidas de Frutas (`/fruta/*`)** *(Responsables: Semiramis, Nat)*
      Implementar operaciones CRUD (`alta`, `buscar`, `buscarEspecifico`, `actualizar`, `borrar`) en `control/frutas.control.js` con captura de `ValidationError` y `CastError`, protegiendo `routers/frutas.routes.js` con `decodeToken`. (RF-5, RF-7, RF-8, RF-9, RF-10)
      **Hecho cuando:** Endpoints CRUD responden `200` con token válido y devuelven `400` controlado ante campos faltantes, IDs corruptos o inexistentes.

- [ ] **T6. Controlador y rutas protegidas de Ventas (`/venta/*`)** *(Responsables: Semiramis, Nat)*
      Implementar `control/ventas.control.js` validando existencia de `usuario` y `fruta` vía `findById`, calculando `total = fruta.precio * cantidad` en servidor y poblando referencias con `.populate()` en `GET /venta/buscar`. (RF-5, RF-11, RF-12, RF-13)
      **Hecho cuando:** `POST /venta/alta` ignora totales del cliente y calcula el monto real en backend; consultas devuelven datos poblados con `200` y rechazan referencias inválidas o `cantidad < 1` con `400`.

- [ ] **T7. Pruebas integrales de API Backend (Postman / Thunder Client)** *(Responsables: Nat, Chris, Emir, Semiramis)*
      Ejecutar batería de pruebas sobre todos los endpoints verificando flujos exitosos (`200`), errores de validación (`400`) y bloqueo de seguridad (`401`). (RF-1..RF-13)
      **Hecho cuando:** Todos los escenarios de prueba en Postman/Thunder Client pasan en verde en la rama `develop`.

- [ ] **T8. Configuración Frontend (React + Vite), cliente HTTP y protección de rutas** *(Responsables: Nat, Chris, Emir, Semiramis)*
      Crear proyecto `frontend/`, configurar `src/services/api.js` con inyección automática de `Authorization: Bearer <token>` e interceptor `401`, crear `Navbar`, alertas y `src/components/RutaPrivada.jsx`. (RF-6, RF-14)
      **Hecho cuando:** El cliente redirige automáticamente al login si no hay JWT en `localStorage` o si la API responde `401`.

- [ ] **T9. Vistas de Autenticación (`Login.jsx` y `Registro.jsx`)** *(Responsables: Semiramis, Chris)*
      Desarrollar formularios de registro e inicio de sesión conectados a la API, almacenando el token JWT en `localStorage` y manejando cierre de sesión (Logout). (RF-1..RF-4, RF-14)
      **Hecho cuando:** Un usuario puede registrarse, iniciar sesión, persistir su sesión y visualizar mensajes claros ante errores `400` o `401`.

- [ ] **T10. Vistas de gestión de Frutas (`Frutas.jsx`) y Ventas (`Ventas.jsx`)** *(Responsables: Emir, Semiramis, Nat)*
      Implementar tabla de inventario y formularios CRUD en `src/pages/Frutas.jsx`, y formulario de registro de ventas + tabla de historial poblado en `src/pages/Ventas.jsx`. (RF-7..RF-14)
      **Hecho cuando:** Todas las operaciones visuales CRUD de frutas y alta/consulta de ventas funcionan contra el backend mostrando retroalimentación al usuario.

- [ ] **T11. Pruebas E2E, documentación SDD final (`README.md`) y entrega** *(Responsables: Nat, Chris, Emir, Semiramis)*
      Validar flujo completo Frontend $\leftrightarrow$ Backend $\leftrightarrow$ MongoDB Atlas, redactar `README.md` con guía de instalación, auditar ausencia de secretos y generar tag `v1.0` en `master`. (Todos)
      **Hecho cuando:** Cada RF tiene prueba verificada, trazabilidad completa (Jira $\rightarrow$ `spec.md` $\rightarrow$ `tasks.md` $\rightarrow$ commits) y repositorio listo para Sprint Review.