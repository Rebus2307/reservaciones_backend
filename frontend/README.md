# Hostal del Pinar — Front End

Interfaz web (React + Vite) para el sistema de gestión de habitaciones y
reservaciones. Consume el Back End de Spring Boot mediante REST y se autentica
con HTTP Basic + control de acceso por roles (ROLE_ADMIN / ROLE_USER).

## Requisitos
- Node.js 18 o superior
- El Back End de Spring Boot en ejecución (por defecto en http://localhost:8080)

## Configuración
La URL del Back End se define en el archivo `.env`:
```
VITE_API_URL=http://localhost:8080
```
Cambia el valor si tu backend corre en otro host o puerto.

## Puesta en marcha
```bash
npm install        # instalar dependencias
npm run dev        # entorno de desarrollo (http://localhost:5173)
npm run build      # build de producción (carpeta dist/)
npm run preview    # previsualizar el build
```

> El backend ya permite CORS desde http://localhost:5173 y :3000.

## Cuentas de prueba (creadas por DataInitializer en el backend)
| Usuario | Contraseña | Rol        | Permisos |
|---------|-----------|------------|----------|
| admin   | 123456    | ROLE_ADMIN | Todo: CRUD de habitaciones y reservaciones, ver todas las reservaciones |
| user    | 123456    | ROLE_USER  | Ver habitaciones, crear/ver/cancelar sus propias reservaciones |

## Funcionalidades
- **Login** con HTTP Basic; la sesión vive en `sessionStorage` de la pestaña.
- **Habitaciones**: listado con filtro (todas / disponibles / ocupadas).
  - ADMIN: crear, editar, cambiar disponibilidad y eliminar.
  - USER: solo consulta.
- **Reservaciones**:
  - ADMIN ve todas; USER ve únicamente las suyas.
  - Crear reservación seleccionando habitación disponible y fechas (con cálculo
    de noches y total en vivo).
  - Cancelar (cambia estado a CANCELADA) y eliminar (solo ADMIN).
- Validación de formularios en cliente y manejo de errores del backend
  (mensajes de `CustomErrorRecord`) mediante avisos (toasts).
- Rutas protegidas: sin sesión redirige a /login; vistas solo-admin
  redirigen al USER.

## Estructura
```
src/
  api/         cliente axios + servicios REST
  context/     AuthContext (login, sesión, rol)
  components/  Layout, Modal, Toast, formularios, badges, guard de rutas
  pages/       Login, Cuartos, Reservaciones
  utils/       formato de moneda/fechas y parseo de errores
```

## Mapeo con los endpoints del Back End
| Acción | Método y ruta |
|--------|---------------|
| Login / sesión | `GET /api/v1/auth/me` |
| Listar habitaciones | `GET /api/v1/cuartos` |
| Habitaciones disponibles | `GET /api/v1/cuartos/disponibles` |
| Crear / editar / eliminar habitación | `POST/PUT/DELETE /api/v1/cuartos/{id}` |
| Cambiar disponibilidad | `PATCH /api/v1/cuartos/{id}/disponibilidad` |
| Reservaciones (admin) | `GET /api/v1/reservaciones` |
| Reservaciones del usuario | `GET /api/v1/reservaciones/usuario/{id}` |
| Crear reservación | `POST /api/v1/reservaciones` |
| Cancelar reservación | `PATCH /api/v1/reservaciones/{id}/cancelar` |
| Eliminar reservación | `DELETE /api/v1/reservaciones/{id}` |
