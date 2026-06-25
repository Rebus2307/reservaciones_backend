# Sistema de Gestión de Habitaciones y Reservaciones

Proyecto completo de gestión hotelera con dos aplicaciones que se comunican
por REST:

```
sistema-reservaciones/
├── backend/    → API REST (Spring Boot + Spring Security + Swagger)
└── frontend/   → Interfaz web (React + Vite + Tailwind)
```

El **backend** expone los servicios y administra usuarios, roles, habitaciones
y reservaciones en una base de datos relacional. El **frontend** consume esos
servicios y aplica control de acceso por roles (ADMIN / USER).

---

## Requisitos previos

- **Java 17** o superior y **Maven** (incluido vía `mvnw`) — para el backend.
- **Node.js 18** o superior — para el frontend.
- Conexión a la base de datos configurada en
  `backend/src/main/resources/application.properties`.

---

## Cómo ejecutar

Se ejecutan **las dos aplicaciones al mismo tiempo**, cada una en su propia
terminal.

### 1. Backend (terminal 1)

```bash
cd backend
./mvnw spring-boot:run        # en Windows: mvnw spring-boot:run
```

El backend queda disponible en `http://localhost:8080`.
La documentación interactiva (Swagger UI) está en:

```
http://localhost:8080/swagger-ui.html
```

Al iniciar, se crean automáticamente dos usuarios de prueba:

| Usuario | Contraseña | Rol        |
|---------|-----------|------------|
| admin   | 123456    | ROLE_ADMIN |
| user    | 123456    | ROLE_USER  |

### 2. Frontend (terminal 2)

```bash
cd frontend
npm install
npm run dev
```

El frontend queda disponible en `http://localhost:5173` (la terminal muestra
la dirección exacta). Ábrela en el navegador e inicia sesión con una de las
cuentas de prueba.

> El backend ya permite CORS desde `http://localhost:5173` y `:3000`.
> Si el backend corre en otro puerto, ajústalo en `frontend/.env`.

---

## Roles y permisos

| Función                              | ADMIN | USER          |
|--------------------------------------|-------|---------------|
| Ver habitaciones                     | Sí    | Sí            |
| Crear / editar / eliminar habitación | Sí    | No            |
| Cambiar disponibilidad               | Sí    | No            |
| Ver todas las reservaciones          | Sí    | No            |
| Ver reservaciones propias            | Sí    | Sí            |
| Crear / cancelar reservación         | Sí    | Sí (propias)  |
| Eliminar reservación                 | Sí    | No            |

---

## Notas

- El backend y el frontend son proyectos independientes; esta carpeta solo los
  agrupa para la entrega.
- Antes de una entrega final conviene mover las credenciales de la base de
  datos y el secreto JWT de `application.properties` a variables de entorno.
- Cada subproyecto tiene su propio README con más detalle (`backend/AGENTS.md`
  y `frontend/README.md`).
