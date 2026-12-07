# OTIS · Frontend

Interfaz web de **OTIS**, una mesa de ayuda tecnológica donde los usuarios reportan incidencias como tickets, los técnicos las atienden y el administrador supervisa todo el proceso.

Este repositorio contiene solo el frontend. Consume la API REST de **OTIS_Backend** (Java + Spring Boot), que debe estar corriendo para que la aplicación funcione.

## Tecnologías

- HTML5 y CSS3
- JavaScript (sin frameworks), con `fetch` para consumir la API
- Autenticación con JWT guardado en `localStorage`

## Requisitos

- Un navegador actual (Chrome, Edge o Firefox)
- [Visual Studio Code](https://code.visualstudio.com/) con la extensión **Live Server**
- El backend **OTIS_Backend** corriendo en `http://localhost:8080`

## Cómo ejecutarlo

1. Clona el repositorio:

   ```bash
   git clone https://github.com/AlanGomez-Programmer/OTIS_Frontend.git
   ```

2. Inicia el backend (OTIS_Backend) y verifica que responda en `http://localhost:8080`.
3. Abre la carpeta `OTIS_Frontend` en Visual Studio Code.
4. Abre `Login.html` con **Live Server** (clic derecho → *Open with Live Server*).

> **Importante:** el backend solo acepta peticiones desde `http://localhost:5500` o `http://127.0.0.1:5500` (CORS). Si abres los HTML con doble clic o en otro puerto, el navegador bloqueará las peticiones y el login mostrará un error de conexión.

## Roles y vistas

Al iniciar sesión, el sistema redirige a cada rol a su propio panel.

### Usuario (`views/user/`)

La ruta `views/user/` abre `index.html`, que redirige al dashboard del usuario.

| Vista | Archivo | Qué hace |
| --- | --- | --- |
| Inicio | `dashboard-usuario.html` | Muestra los tickets del usuario con su estado y técnico asignado |
| Mis solicitudes | `mis-tickets.html` | Lista todos sus tickets con filtro por estado |
| Crear ticket | `crear-ticket.html` | Formulario con título, descripción, categoría y prioridad |
| Detalle | `datalle-ticket-usuario.html` | Información completa del ticket, comentarios y botón para marcarlo como resuelto |
| Comentarios | `comentarios-usuario.html` | Cada ticket es una lista desplegable con su conversación y formulario para comentar |
| Perfil | `perfil-usuario.html` | Nombre, correo y rol del usuario |

### Técnico

| Vista | Archivo | Qué hace |
| --- | --- | --- |
| Inicio | `dashboard-tecnico.html` | Resumen de los tickets asignados |
| Mis asignados | `mis-asignados.html` | Tickets asignados al técnico |
| Cola del equipo | `cola-equipo.html` | Tickets del equipo de soporte |
| Detalle | `detalle-ticket-tecnico.html` | Detalle del ticket y cambio de estado a EN_PROCESO |
| Perfil | `perfil-tecnico.html` | Datos del técnico |

### Administrador

La ruta `views/admin/` abre `index.html`, que redirige al dashboard del administrador.

| Vista | Archivo | Qué hace |
| --- | --- | --- |
| Inicio | `dashboard-admin.html` | Panel general del sistema |
| Tickets | `tickets-admin.html` | Todos los tickets, con filtros por estado, prioridad y categoría |
| Detalle | `detalle-ticket-admin.html` | Detalle del ticket, asignación de técnico, cambio de estado y comentarios |
| Equipo técnico | `equipo-tecnico.html` | Lista de técnicos |
| Reportes | `reportes.html` | Estadísticas: total de tickets y cantidad por estado |
| Configuración | `configuracion.html` | Gestión de usuarios |

### Públicas

| Vista | Archivo |
| --- | --- |
| Página de inicio | `index.html` |
| Iniciar sesión | `Login.html` |
| Registro | `Registro.html` |

## Estructura del proyecto

```
OTIS_Frontend/
├── assets/logo/        Logo y favicons
├── css/
│   ├── Style.css       Estilos de la página de inicio
│   ├── login.css       Login y registro
│   ├── dashboard.css   Vistas del usuario y del técnico
│   ├── admin.css       Vistas del administrador
│   └── tickets.css     Listados de tickets
├── js/                 Un archivo por vista, más los compartidos
├── views/user/         Vistas del rol Usuario
└── *.html              Vistas públicas, del técnico y del administrador
```

### Archivos JavaScript compartidos

| Archivo | Para qué sirve |
| --- | --- |
| `api.js` | Todas las llamadas `fetch` a la API (tickets, usuarios, categorías, prioridades, estados y comentarios). La URL base está en `URL_API`. |
| `auth.js` | Guarda y cierra la sesión, valida que el token no haya expirado y que la vista corresponda al rol. |
| `dashboard-usuario.js` | Funciones comunes de las vistas del usuario: nombre en la barra superior, cerrar sesión, filas de tickets, formato de fechas y estados. |
| `comentarios.js` | Cargar, mostrar, validar y enviar comentarios. Lo usan el detalle del usuario, la vista de comentarios y el detalle del admin. |

## Sesión y autenticación

Al iniciar sesión, `auth.js` guarda en `localStorage`:

| Clave | Contenido |
| --- | --- |
| `token` | JWT que se envía en cada petición como `Authorization: Bearer <token>` |
| `venceEn` | Fecha de expiración del token (1 hora después del login) |
| `email` | Correo del usuario |
| `rol` | `Admin`, `Tecnico` o `Usuario` |

Si el token expira o el rol no coincide con la vista, el usuario regresa a `Login.html`.

## Configuración de la API

La dirección del backend está al inicio de los archivos JavaScript:

```js
const URL_API = "http://localhost:8080";
```

Si el backend corre en otra dirección o puerto, cámbiala en `js/api.js`, `js/auth.js`, `js/login.js` y en los archivos que declaran `API_URL` (`registro.js`, `tickets.js` y las vistas del técnico).

## Reglas que valida el frontend

- **Ticket:** título de 5 a 250 caracteres, descripción de al menos 10 caracteres, categoría y prioridad obligatorias.
- **Comentario:** de 15 a 300 caracteres; no se puede comentar un ticket cerrado.
- **Registro:** todos los campos son obligatorios y las contraseñas deben coincidir.

El backend vuelve a validar estas reglas en cada petición.

## Flujo de trabajo con Git

- `main`: versión estable
- `develop`: integración de las funcionalidades
- `feature/<nombre>`: una rama por funcionalidad, que se une a `develop`

Los commits siguen el formato *Conventional Commits* con gitmoji:

```
feat: :sparkles: Se agrega la vista de comentarios del usuario
fix: :bug: Se corrige la conexión del dashboard técnico
```

## Equipo

- Henry Abdiel Morales Galindo
- Alan Steev Gomez Juarez
- Victor Manuel Recinos Gomez