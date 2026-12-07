# Nexo Moto — Plataforma de motocicletas

Aplicación web full stack para el mundo de las motos: landing page profesional, catálogo de motos deportivas, urbanas, de alta y baja cilindrada, repuestos y accesorios, registro e inicio de sesión reales con JWT, y dashboards diferenciados para **Administrador** y **Usuario**.

El proyecto está pensado para ejecutarse localmente sin instalar una base de datos (PGlite embebido) y para desplegarse en producción con **PostgreSQL en Neon** y **Render**.

## Enlaces

| Recurso | Enlace |
| --- | --- |
| Repositorio GitHub | https://github.com/AlejoMgz/t3-React |
| Deploy en Render (Blueprint) | https://render.com/deploy?repo=https://github.com/AlejoMgz/t3-React |
| App en producción (Render) | *Pendiente de activar: crear el servicio con el botón de arriba y pegar aquí la URL pública (`https://<tu-servicio>.onrender.com`)* |
| API health check | `https://<tu-servicio>.onrender.com/api/health` |
| Base de datos | PostgreSQL en [Neon](https://neon.tech) (configurada mediante `DATABASE_URL` en Render) |

> **Nota para evaluación:** el despliegue está listo a nivel de código (`render.yaml`, esquema SQL, variables de entorno y build de producción). Para obtener la URL pública final solo falta crear el servicio en Render y conectar la cadena `DATABASE_URL` de Neon. El botón **Deploy to Render** abre el Blueprint de este repositorio directamente.

---

## Tabla de contenido

- [Características](#características)
- [Tecnologías](#tecnologías)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Instalación y ejecución local](#instalación-y-ejecución-local)
- [Base de datos PostgreSQL](#base-de-datos-postgresql)
- [Cuentas de demostración](#cuentas-de-demostración)
- [Variables de entorno](#variables-de-entorno)
- [Rutas del frontend](#rutas-del-frontend)
- [API REST](#api-rest)
- [Seguridad implementada](#seguridad-implementada)
- [Scripts disponibles](#scripts-disponibles)
- [Despliegue en Neon + Render](#despliegue-en-neon--render)
- [Imágenes y créditos](#imágenes-y-créditos)
- [Notas de diseño](#notas-de-diseño)

---

## Características

- **Landing page** con identidad motera (negro carbón + naranja de competición), hero, categorías, catálogo, repuestos y accesorios, valores de la plataforma, CTA y footer.
- **Registro e inicio de sesión reales** contra una API Express y PostgreSQL.
- **Contraseñas cifradas** con bcrypt (12 rondas) y **sesiones con JWT** almacenado en el cliente.
- **Validación de datos** en cliente (Material UI) y en servidor.
- **Dos roles con dashboards separados**:
  - `admin`: métricas, gestión de usuarios (cambio de rol y eliminación) y CRUD del catálogo.
  - `user`: resumen, catálogo filtrable, favoritos y edición de perfil.
- **Redirección automática por rol** después del login y **protección de rutas** en frontend y backend.
- **Catálogo coherente**: cada producto (moto, repuesto o accesorio) usa una fotografía acorde a su nombre y categoría.
- **Material UI exclusivamente**: no hay archivos CSS personalizados. Los estilos viven en el tema MUI y en la prop `sx`.
- **PWA** con manifest, icono y estrategia de actualización automática.

## Tecnologías

| Capa | Tecnología |
| --- | --- |
| Frontend | React 19, Vite 7, React Router 7, Material UI 7, Emotion |
| Backend | Node.js, Express 5 |
| Base de datos | PostgreSQL (Neon en producción) · PGlite embebido para desarrollo |
| Seguridad | bcryptjs, JSON Web Tokens, Helmet, CORS |
| Despliegue | Render (API + build estático) + Neon (PostgreSQL) |
| Fuentes | Inter Variable + Barlow Condensed (Fontsource, importadas como assets) |

## Estructura del proyecto

```text
t3_react/
├─ public/
│  └─ img/                    # Fotografías de motos, repuestos y equipamiento
│     ├─ CREDITS.md           # Autoría y licencia de cada imagen
│     └─ credits.json         # Créditos en formato máquina
├─ server/
│  ├─ config/db.js            # Conexión Neon (pg) o PGlite local
│  ├─ db/schema.sql           # Esquema SQL idempotente
│  ├─ data/seedData.js        # Usuarios demo y catálogo inicial
│  ├─ middleware/auth.js      # Verificación JWT y guard de administrador
│  ├─ models/User.js          # Consultas de usuarios y favoritos
│  ├─ models/Product.js       # Consultas de catálogo
│  ├─ routes/                 # auth, users, products, favorites, admin
│  ├─ utils/validation.js     # Validaciones del servidor
│  ├─ utils/seedDatabase.js   # Carga idempotente de datos demo
│  ├─ index.js                # API Express + static del build
│  └─ seed.js                 # Script manual de seed
├─ src/
│  ├─ features/
│  │  ├─ home/                # Landing y sus secciones
│  │  ├─ auth/                # Login, registro y guards de rutas
│  │  ├─ admin/               # Dashboard administrador
│  │  ├─ user/                # Dashboard usuario
│  │  └─ notfound/
│  ├─ services/               # Cliente HTTP + manejo de token
│  ├─ shared/                 # Componentes, contexto, constantes y utilidades
│  ├─ App.jsx                 # Rutas y redirecciones por rol
│  └─ main.jsx                # Tema MUI y providers
├─ .env.example
├─ render.yaml                # Blueprint de despliegue en Render
├─ vite.config.js
└─ package.json
```

## Instalación y ejecución local

Requisitos: **Node.js 20+** y npm.

```bash
npm install
npm run dev
```

- Frontend: http://localhost:5173
- API: http://localhost:4000
- Health check: http://localhost:4000/api/health

`npm run dev` levanta la API y Vite en paralelo. Vite redirige `/api` al backend según `vite.config.js`.

### Build de producción

```bash
npm run build
npm start
```

El servidor Express sirve el build de `dist/` y la API en el mismo puerto (`http://localhost:4000`), incluyendo fallback para las rutas de React Router.

## Base de datos PostgreSQL

El backend usa PostgreSQL y funciona de dos maneras:

1. **PostgreSQL externo / Neon (recomendado para producción)**
   Define `DATABASE_URL` en `.env`:
   ```env
   DATABASE_URL=postgresql://usuario:clave@ep-xxx-pooler.us-east-2.aws.neon.tech/neondb?sslmode=require
   ```
   Al iniciar, el servidor verifica la conexión y ejecuta `server/db/schema.sql` de forma idempotente.

2. **PGlite local (sin instalar nada)**
   Si `DATABASE_URL` está vacío, el backend inicia **PGlite**, un PostgreSQL embebido en WASM, y persiste los datos en `server/.data/pglite`. Es ideal para desarrollo y evaluación del proyecto; para producción se recomienda Neon.

Los datos iniciales se cargan de forma idempotente al arrancar (`SEED_DEMO=true`). También puedes ejecutarlos manualmente:

```bash
npm run seed
```

### Esquema

- `users`: id UUID, nombre, correo único, hash de contraseña, rol (`admin`/`user`), teléfono, ciudad y timestamps.
- `products`: id UUID, nombre, marca, categoría, precio, cilindrada, año, stock, imagen, descripción y destacado.
- `favorites`: relación muchos-a-muchos entre usuarios y productos con clave primaria compuesta.

## Cuentas de demostración

| Rol | Correo | Contraseña |
| --- | --- | --- |
| Administrador | `admin@nexomoto.com` | `Admin123!` |
| Usuario | `usuario@nexomoto.com` | `Usuario123!` |
| Usuario | `laura@nexomoto.com` | `Laura123!` |

El registro público **siempre crea cuentas con rol `user`**. El rol de administrador solo se asigna desde el panel de administración o mediante la cuenta semilla.

## Variables de entorno

Copia `.env.example` a `.env` si necesitas personalizar:

```env
PORT=4000
JWT_SECRET=cambia-este-secreto-en-produccion
JWT_EXPIRES_IN=7d
DATABASE_URL=
PG_POOL_MAX=5
CORS_ORIGIN=http://localhost:5173,http://localhost:4000
SEED_DEMO=true
VITE_API_URL=/api
```

| Variable | Descripción |
| --- | --- |
| `PORT` | Puerto del backend (Render lo inyecta automáticamente). |
| `JWT_SECRET` | Secreto para firmar los tokens. Obligatorio cambiarlo en producción. |
| `JWT_EXPIRES_IN` | Vigencia del token (por defecto `7d`). |
| `DATABASE_URL` | Cadena de conexión PostgreSQL/Neon. Vacío = PGlite local. |
| `PG_POOL_MAX` | Conexiones máximas del pool cuando se usa PostgreSQL externo. |
| `CORS_ORIGIN` | Orígenes permitidos, separados por coma. |
| `SEED_DEMO` | Carga usuarios y catálogo demo al iniciar (`true`/`false`). |
| `VITE_API_URL` | URL del API usada por el frontend. En producción se sirve en el mismo origen (`/api`). |

## Rutas del frontend

| Ruta | Acceso | Descripción |
| --- | --- | --- |
| `/` | Público | Landing page |
| `/login` | Invitados | Inicio de sesión |
| `/register` | Invitados | Registro de usuarios |
| `/dashboard` | Autenticados | Redirige según el rol |
| `/admin` | Solo admin | Resumen del panel de administración |
| `/admin/usuarios` | Solo admin | Gestión de usuarios y roles |
| `/admin/catalogo` | Solo admin | CRUD de productos |
| `/mi-cuenta` | Solo usuario | Resumen del usuario |
| `/mi-cuenta/catalogo` | Solo usuario | Catálogo filtrable |
| `/mi-cuenta/favoritos` | Solo usuario | Favoritos guardados |
| `/mi-cuenta/perfil` | Solo usuario | Edición de perfil |

Si un usuario intenta abrir una ruta de administrador, es redirigido a su dashboard. Si un administrador entra a una ruta de usuario, vuelve a su panel. La API también valida el rol en cada endpoint protegido.

## API REST

### Autenticación
- `POST /api/auth/register` — crear cuenta (`user`)
- `POST /api/auth/login` — validar credenciales y entregar JWT
- `GET /api/auth/me` — usuario autenticado

### Usuarios
- `PATCH /api/users/me` — actualizar nombre, teléfono y ciudad
- `GET /api/users` — listado con filtros `search` y `role` (admin)
- `PATCH /api/users/:id/role` — cambiar rol (admin)
- `DELETE /api/users/:id` — eliminar usuario (admin)

### Catálogo
- `GET /api/products` — listar con filtros `category`, `search`, `featured`, `limit`, `sort`
- `GET /api/products/:id` — detalle
- `POST /api/products` — crear (admin)
- `PUT /api/products/:id` — editar (admin)
- `DELETE /api/products/:id` — eliminar (admin)

### Favoritos
- `GET /api/favorites` — favoritos del usuario autenticado
- `POST /api/favorites/:productId` — agregar/quitar (toggle)

### Administración
- `GET /api/admin/stats` — métricas, distribución por categoría, usuarios recientes y stock bajo

### Salud
- `GET /api/health` — estado del servicio y motor de base de datos activo

## Seguridad implementada

- Contraseñas con hash bcrypt (12 rondas); nunca se devuelven en las respuestas.
- JWT firmado con `JWT_SECRET` y expiración configurable.
- El middleware de autenticación recarga el usuario desde PostgreSQL en cada petición, por lo que un cambio de rol o una cuenta eliminada surte efecto de inmediato.
- Rutas de administrador protegidas en backend con `requireAdmin`; no basta con ocultar botones en el frontend.
- Validación y normalización de correo, contraseña, datos de perfil y productos.
- Consultas parametrizadas en todas las operaciones SQL.
- Helmet con CSP compatible con MUI/Emotion y CORS configurable.
- Un administrador no puede eliminarse ni cambiarse su propio rol para evitar bloqueos.

## Scripts disponibles

| Script | Descripción |
| --- | --- |
| `npm run dev` | API + frontend en desarrollo |
| `npm run dev:client` | Solo Vite |
| `npm run dev:server` | Solo API con `node --watch` |
| `npm run seed` | Carga/verifica datos demo |
| `npm run build` | Build de producción |
| `npm start` | Sirve API + build en el puerto configurado |

## Despliegue en Neon + Render

### 1. Crear la base de datos en Neon

1. Crea una cuenta en [neon.tech](https://neon.tech) y un proyecto.
2. Copia la **connection string** del panel de Neon (incluye `sslmode=require`).
3. Guarda esa cadena: será el valor de `DATABASE_URL`.

### 2. Desplegar el backend y el frontend en Render

El repositorio incluye `render.yaml`. Puedes usar el Blueprint o crear un Web Service manual con:

- **Runtime:** Node
- **Build command:** `npm ci --include=dev && npm run build`
- **Start command:** `npm start`
- **Health check path:** `/api/health`

Variables de entorno en Render:

```env
NODE_ENV=production
JWT_SECRET=<secreto-largo-y-aleatorio>
JWT_EXPIRES_IN=7d
DATABASE_URL=<connection-string-de-neon>
CORS_ORIGIN=https://<tu-servicio>.onrender.com
SEED_DEMO=true
VITE_API_URL=/api
```

El servidor Express sirve el frontend compilado y la API en el mismo origen, así que no necesitas un segundo servicio ni configurar CORS entre dominios.

### 3. Verificar

- `https://<tu-servicio>.onrender.com/api/health` debe responder `status: ok` y `database: Neon PostgreSQL`.
- Inicia sesión con las cuentas demo o registra un usuario nuevo.

> Nota: el plan gratuito de Render suspende el servicio tras un periodo de inactividad; la primera petición puede tardar unos segundos en reactivarlo.

## Imágenes y créditos

Las fotografías de motos, repuestos y equipamiento provienen de **Wikimedia Commons** y se usan respetando sus licencias (CC BY, CC BY-SA, CC0 y dominio público). La autoría, licencia y fuente de cada archivo están documentadas en:

- [`public/img/CREDITS.md`](public/img/CREDITS.md)
- [`public/img/credits.json`](public/img/credits.json)

Cada producto del catálogo referencia una imagen acorde a su nombre: la Yamaha YZF-R1 usa una R1, los guantes muestran guantes, el casco muestra un casco integral, etc. Las imágenes son locales para evitar dependencias externas en tiempo de ejecución.

## Notas de diseño

- Paleta: negro carbón, blanco cálido y naranja de competición (`#ff5a1f`).
- Tipografía condensada para titulares e Inter para lectura.
- Componentes 100 % Material UI: `AppBar`, `Drawer`, `Card`, `Grid`, `Table`, `Dialog`, `TextField`, `Chip`, `Snackbar`, `Skeleton`, entre otros.
- Responsive en móvil, tablet y escritorio, con drawer de navegación y tablas desplazables.
