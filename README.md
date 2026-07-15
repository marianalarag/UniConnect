# UniConnect

Red profesional universitaria construida con Node.js, Express, React, Vite y MySQL.

## Estructura

```text
uniconnect/
├── backend/
│   ├── database/uniconnect_db.sql
│   ├── src/config/db.js
│   ├── src/controllers/
│   ├── src/routes/
│   ├── src/app.js
│   └── server.js
└── frontend/
    ├── src/components/
    ├── src/services/api.js
    └── src/App.jsx
```

## Base de datos

MySQL Server 8.4 esta instalado en esta maquina en:

```text
C:\Program Files\MySQL\MySQL Server 8.4
```

Para este ejercicio se preparo una instancia local en `mysql-data/`, con usuario `root` sin contraseña, tal como esta en `backend/.env`.

Para levantar MySQL local:

```powershell
cd backend
.\start-mysql-local.ps1
```

En otra terminal, para cargar o reiniciar la base de datos:

```powershell
cd backend
.\import-db.ps1
```

Alternativamente, si tienes `mysql` en el PATH:

```bash
mysql -u root -p < backend/database/uniconnect_db.sql
```

El script crea `uniconnect_db` con usuarios, conexiones, publicaciones, likes y comentarios de prueba.

## Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Si usas Windows PowerShell y no tienes `cp`, usa:

```powershell
Copy-Item .env.example .env
```

La API queda disponible en `http://localhost:4000`.

### Endpoints principales

```text
GET    /api/health
GET    /api/usuarios/:id
PUT    /api/usuarios/:id
GET    /api/usuarios/buscar?carrera=&habilidad=
POST   /api/conexiones
PATCH  /api/conexiones/:id
GET    /api/conexiones/pendientes/:usuario_id
GET    /api/usuarios/:id/conexiones
POST   /api/publicaciones
GET    /api/feed/:usuario_id
POST   /api/publicaciones/:id/like
POST   /api/publicaciones/:id/comentarios
GET    /api/publicaciones/:id/comentarios
```

Tambien puedes usar `backend/requests.http` desde Thunder Client, REST Client o una extension compatible con archivos `.http`.

## Frontend

```bash
cd frontend
npm install
npm run dev
```

La aplicacion queda disponible en `http://localhost:5173`.

## Flujo de demostracion

1. Selecciona un usuario en la barra lateral.
2. Edita su perfil desde la pestaña `Perfil`.
3. Busca otros perfiles por carrera o habilidad en `Buscar`.
4. Envia una solicitud de conexion.
5. Cambia la sesion al usuario receptor y acepta la solicitud en `Solicitudes`.
6. Publica una actualizacion desde `Feed`.
7. Verifica que el feed muestre publicaciones propias y de conexiones aceptadas.
8. Da like y comenta una publicacion.

## Notas

- El ejercicio no usa autenticacion real; la sesion se simula con el selector de usuario.
- El backend valida conexiones duplicadas en ambos sentidos y responde `409` con un mensaje claro.
- El feed respeta la regla de visibilidad: solo publicaciones propias y de conexiones aceptadas.
