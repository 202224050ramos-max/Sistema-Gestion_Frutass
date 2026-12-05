# Spec

## Contexto y objetivo

Los comercios de venta de frutas suelen llevar el control de su inventario y el registro de ventas de forma manual o desorganizada, lo que dificulta conocer precios actualizados, disponibilidad y el historial de operaciones realizadas por cada vendedor. Este sistema web permite autenticar usuarios de forma segura y gestionar el catálogo de frutas y el registro de ventas vinculadas mediante una interfaz web ágil conectada a una API REST.

## Usuarios

Administradores y encargados de mostrador de frutería que operan desde un navegador web. Requieren registro e inicio de sesión individual mediante credenciales cifradas y autorización por token JWT para operar el sistema.

## Historias de usuario

* **H1:** Como usuario nuevo quiero registrarme con un nombre y contraseña para obtener una cuenta de acceso al sistema.

* **H2:** Como usuario registrado quiero iniciar sesión para recibir un token JWT que me autorice a realizar operaciones protegidas.

* **H3:** Como encargado quiero crear, consultar, actualizar y eliminar frutas (con nombre, categoría y precio) para mantener actualizado el inventario.

* **H4:** Como vendedor quiero registrar y consultar ventas vinculadas a un usuario y una fruta para calcular automáticamente el total y llevar control de las operaciones.

## Requisitos funcionales

* **RF-1:** CUANDO el usuario envíe una petición `POST /registro` con un `nombre` único y un `password` de al menos 6 caracteres, EL SISTEMA almacenará la contraseña hasheada con `bcrypt` y responderá con estado `200` devolviendo los datos no sensibles del usuario (`id`, `nombre`, `fecha_creacion`).

* **RF-2:** SI el `nombre` ya existe en la base de datos o faltan campos obligatorios o el `password` tiene menos de 6 caracteres, ENTONCES EL SISTEMA rechazará el registro con estado `400` y un mensaje descriptivo sin crear duplicados.

* **RF-3:** CUANDO el usuario envíe credenciales válidas a `POST /login`, EL SISTEMA verificará el hash almacenado, emitirá un token JWT firmado con expiración (`HS256`) y responderá con estado `200` junto con el token y la información básica del usuario.

* **RF-4:** SI el usuario no existe o la contraseña no coincide en `POST /login`, ENTONCES EL SISTEMA responderá con estado `401` (`Credenciales incorrectas`) sin revelar qué dato falló.

* **RF-5:** CUANDO se realice una petición a cualquier ruta protegida (`/fruta/*` o `/venta/*`) incluyendo el encabezado `Authorization: Bearer <token>` con un token válido y no expirado, EL SISTEMA decodificará el payload en `req.usuario` y permitirá ejecutar el controlador correspondiente.

* **RF-6:** SI una petición a una ruta protegida carece del encabezado `Authorization`, tiene formato incorrecto, firma inválida o está expirada, ENTONCES EL SISTEMA bloqueará el acceso respondiendo con estado `401`.

* **RF-7:** CUANDO un usuario autenticado envíe `POST /fruta/alta` con `nombre`, `categoria` y `precio`, EL SISTEMA guardará el registro en MongoDB y responderá con estado `200` y el documento creado.

* **RF-8:** CUANDO un usuario autenticado consulte `GET /fruta/buscar` o `GET /fruta/buscarEspecifico/:id`, EL SISTEMA devolverá el listado completo con el total de registros o el detalle de la fruta solicitada con estado `200`.

* **RF-9:** CUANDO un usuario autenticado envíe `PUT /fruta/actualizar/:id` con datos válidos o `DELETE /fruta/borrar/:id` con un ID existente, EL SISTEMA actualizará o eliminará el documento en MongoDB y responderá con estado `200`.

* **RF-10:** SI en cualquier operación de frutas faltan datos obligatorios, el formato del ID es inválido (`CastError`) o el ID no existe en la base de datos, ENTONCES EL SISTEMA responderá con estado `400` indicando el motivo.

* **RF-11:** CUANDO un usuario autenticado envíe `POST /venta/alta` con los IDs válidos de `usuario` y `fruta` junto con una cantidad mayor o igual a 1, EL SISTEMA validará la existencia de ambas referencias en MongoDB, calculará automáticamente `total = fruta.precio * cantidad`, guardará la venta y responderá con estado `200`.

* **RF-12:** CUANDO un usuario autenticado consulte `GET /venta/buscar`, EL SISTEMA devolverá todas las ventas registradas poblando (`populate`) el nombre del usuario y los datos de la fruta (`nombre`, `categoria`, `precio`) con estado `200`.

* **RF-13:** SI el `usuario` o la `fruta` especificados en una venta no existen o la `cantidad` es menor a 1, ENTONCES EL SISTEMA rechazará la operación con estado `400`.

* **RF-14:** CUANDO el usuario interactúe con el frontend en React + Vite, EL SISTEMA permitirá registrarse, iniciar sesión, almacenar el JWT en el cliente, enviarlo en cada petición protegida y ejecutar visualmente las operaciones CRUD mostrando mensajes claros ante éxitos o errores de la API.

## Requisitos no funcionales

* **Seguridad:** Las contraseñas nunca se almacenan ni se retornan en texto plano (`select: false` + `bcrypt` con 10 rondas); secretos como `JWT_SECRET` y `MONGO_URI` se gestionan exclusivamente mediante variables de entorno (`.env`).

* **Usabilidad:** Respuestas JSON estandarizadas con códigos HTTP semánticos (`200`, `400`, `401`, `500`) y mensajes claros en español.

* **Rendimiento:** Tiempos de respuesta de la API inferiores a 1 segundo en operaciones CRUD estándar contra MongoDB Atlas.

## Casos límite ya cubiertos

* Consulta de usuario sin exponer contraseña $\rightarrow$ `select: false` en `usuariosSchema` *(RF-1, RF-3)*.

* Petición protegida con token expirado o mal formado $\rightarrow$ intercepción en `decodeToken` devolviendo `401` *(RF-6)*.

* Alta de venta con ID de usuario o fruta inexistente $\rightarrow$ validación previa con `findById` antes de guardar *(RF-13)*.

* ID de MongoDB con formato corrupto en búsqueda, edición o borrado $\rightarrow$ captura de `CastError` devolviendo `400` *(RF-10)*.

* Cálculo inconsistente del total de venta desde el cliente $\rightarrow$ el servidor obtiene el precio real desde `Frutas` y calcula `total` en el backend *(RF-11)*.

## Fuera de alcance (MVP)

Control de stock o descuento automático de inventario al vender; recuperación de contraseña por correo; roles y permisos diferenciados (admin vs. cajero); reportes gráficos o exportación a PDF/Excel; pasarela de pagos.

## Criterios de finalización

* Backend Node.js + Express conectado a MongoDB con los modelos `Usuarios`, `Frutas` y `Ventas` operativos.

* Frontend React + Vite consumiendo login, registro y CRUD completo con envío de JWT.

* Pruebas funcionales verificadas para todos los RF (flujo válido, errores `400` y rechazo `401`).

* Documentación SDD (`spec.md`, `plan.md`, `tasks.md`, `README.md`) completa y versionada en GitHub sin exposición de secretos.

## Dudas abiertas

Ninguna. *(Las rutas de actualización y borrado de ventas `PUT`/`DELETE` ya están implementadas en `ventas.control.js`; para el MVP de ventas se exponen `POST /venta/alta` y `GET /venta/buscar` en `ventas.routes.js`, pudiendo habilitarse las restantes si se requieren en la interfaz).*