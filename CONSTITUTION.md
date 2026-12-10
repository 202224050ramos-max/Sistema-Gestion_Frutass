# Constitución — Sistema de Gestión de Frutería

Principios innegociables. Toda spec, plan y tarea debe cumplirlos.

1. **Stack definido y ligero**: Backend en Node.js + Express con MongoDB (Mongoose) y Frontend en React + Vite. No se agregan librerías externas ni dependencias fuera de lo establecido en `Plantec.md`.
2. **La spec manda**: ningún comportamiento o funcionalidad fuera del alcance del MVP (como control de stock, roles o reportes) se implementa si no está en `Spec.md`. Si falta una decisión, se detiene el trabajo y se consulta.
3. **Capas separadas y desacopladas**: el frontend en React es exclusivamente una capa de presentación y consumo HTTP; toda la lógica de negocio, validaciones de integridad y cálculos críticos (como `total = fruta.precio * cantidad`) residen y se ejecutan en los controladores del backend.
4. **Seguridad por diseño**: las contraseñas se almacenan siempre cifradas con `bcrypt` (10 rondas) y ocultas (`select: false`), toda ruta operativa exige un JWT válido (`HS256`) y ningún secreto (`MONGO_URI`, `JWT_SECRET`) se expone en el código o repositorio.
5. **Contratos y validación como puerta**: cada tarea termina verificando que los endpoints respondan con el contrato JSON uniforme (`200`, `400` ante errores de validación/`CastError`, `401` ante fallos de autenticación). Prohibido avanzar a `develop` o `master` con endpoints rotos o sin probar.
6. **Idioma y consistencia**: código, rutas, modelos, mensajes de error al usuario y documentación del proyecto se mantienen íntegramente en español, respetando las convenciones de nombres (`alta`, `buscar`, `actualizar`, `borrar`)[cite: 2, 3, 4, 6].