# Sistema de Gestión de Frutas
Sistema web para el control de inventario de frutas, gestión de ventas y autenticación de usuarios mediante tokens JWT. Permite a administradores y encargados de mostrador registrar productos, consultar precios actualizados y llevar un historial de ventas vinculadas a cada vendedor.

## Tecnologías utilizadas

* **Backend:** Node.js, Express 5, Mongoose, JSON Web Tokens (`jsonwebtoken`), `bcrypt`, `dotenv`, `cors`.
* **Base de datos:** MongoDB / MongoDB Atlas.
* **Frontend:** React + Vite.

---

## Requisitos previos

* [Node.js](https://nodejs.org/) (v18 o superior recomendado)
* npm (incluido con Node.js)
* Una instancia local de MongoDB o un clúster en [MongoDB Atlas](https://www.mongodb.com/atlas)

---

## Instalación

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/202224050ramos-max/Sistema-Gestion_Frutass
   cd Sistema-Gestion_Frutass
   ```

2. **Instalar dependencias del Backend:**
   En la carpeta raíz del proyecto (`Sistema-Gestion_Frutass`), ejecuta:
   ```bash
   npm install
   ```

3. **Instalar dependencias del Frontend:**
   Entra al directorio del frontend e instala sus paquetes:
   ```bash
   cd frontend
   npm install
   cd ..
   ```
---

## Configuración de variables de entorno (`.env`)

En la carpeta raíz del backend (`Sistema-Gestion_Frutass`), crea un archivo llamado `.env` (puedes tomar como base el archivo `.env.example` si existe en el proyecto) y define las siguientes variables con tus propios valores:

```env
PUERTO=8080
MONGO_URI=mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/<nombre_base_datos>
JWT_SECRET=tu_clave_secreta_larga_y_aleatoria
JWT_EXPIRA=1h
```

* **`PUERTO`**: Puerto en el que escuchará el servidor Express (por defecto `8080`).
* **`MONGO_URI`**: Cadena de conexión a tu base de datos MongoDB.
* **`JWT_SECRET`**: Clave privada utilizada para firmar y verificar los tokens de sesión (`HS256`).
* **`JWT_EXPIRA`**: Tiempo de validez del token JWT (ej. `1h`, `24h`).

---

## Ejecución en entorno de desarrollo

Para levantar el sistema completo necesitas abrir **dos terminales** distintas:

### Terminal 1: Backend (API REST)
Desde la carpeta raíz (`Sistema-Gestion_Frutass`):
```bash
node index.js
```
*(También puedes usar `npm start` o `npm run dev` desde la raíz).*  
El servidor quedará escuchando en `http://localhost:8080`.

### Terminal 2: Frontend (React + Vite)
Entra al directorio del frontend y levanta el servidor de desarrollo:
```bash
cd frontend
npm run dev
```
Abre en tu navegador la URL local que te indique Vite en la consola (habitualmente `http://localhost:5173`).

---

## Endpoints principales de la API

* **Autenticación:**
  * `POST /registro` — Registro de nuevos usuarios (contraseña cifrada con `bcrypt`).
  * `POST /login` — Inicio de sesión y emisión de token JWT.
* **Frutas (requieren header `Authorization: Bearer <token>`):**
  * `POST /fruta/alta` — Crear una nueva fruta (`nombre`, `categoria`, `precio`).
  * `GET /fruta/buscar` — Listar todas las frutas registradas.
  * `GET /fruta/buscarEspecifico/:id` — Consultar una fruta por ID.
  * `PUT /fruta/actualizar/:id` — Actualizar datos de una fruta.
  * `DELETE /fruta/borrar/:id` — Eliminar una fruta.
* **Ventas (requieren header `Authorization: Bearer <token>`):**
  * `POST /venta/alta` — Registrar una venta calculando el total automáticamente.
  * `GET /venta/buscar` — Listar ventas con datos poblados de usuario y fruta.

---

## Auditoría de ausencia de secretos

Antes de realizar un `commit` o publicar cambios en GitHub, verifica que no existan credenciales expuestas en el historial ni en archivos rastreados:

1. **Verificar que `.env` esté ignorado por Git:**
   ```bash
   git status --ignored
   ```
   El archivo `.env` debe aparecer bajo la sección *Ignored files* y **nunca** en *Untracked files* o *Changes to be committed*.

2. **Buscar cadenas sensibles en el código rastreado:**
   Ejecuta una búsqueda rápida sobre los archivos versionados para descartar URIs de MongoDB o secretos hardcoded:
   ```bash
   git grep -iE "(mongodb\+srv://|JWT_SECRET=|password\s*=|secret\s*=)"
   ```
   *(El único lugar donde deben aparecer referencias a `MONGO_URI` o `JWT_SECRET` es en `process.env.*` o en plantillas con valores ficticios como `.env.example` y este `README.md`).*

3. **Auditoría automatizada (opcional):**
   Si cuentas con [Gitleaks](https://github.com/gitleaks/gitleaks) instalado, puedes escanear todo el repositorio ejecutando:
   ```bash
   gitleaks detect --source . -v
   ```