# OTIS - GitHub Pages + Backend Local en Red

Esta rama (`feature/github-pages-backend-local`) está configurada para desplegar el frontend en GitHub Pages mientras el backend corre en tu computadora local y se comparte con tus amigos en la red local.

## Configuración

### 1. Configurar la IP del Backend

Abre el archivo `js/config.js` y cambia `BACKEND_IP` por la IP de tu computadora en la red local:

```javascript
const BACKEND_IP = "http://192.168.1.100:8080"; // Reemplaza con tu IP real
```

Para encontrar tu IP en macOS:
```bash
ifconfig | grep "inet " | grep -v 127.0.0.1
```

Para encontrar tu IP en Windows:
```bash
ipconfig
```

### 2. Asegurar que el Backend esté Accesible en la Red

- El backend debe estar corriendo en el puerto 8080.
- Verifica que el firewall de tu computadora no bloquee el puerto 8080.
- Prueba que tus amigos puedan acceder desde sus computadoras: `http://TU_IP:8080`

### 3. Desplegar en GitHub Pages

Opción A: Desde GitHub (recomendado)
1. Ve a tu repositorio en GitHub.
2. Settings → Pages.
3. Source: Deploy from a branch.
4. Branch: `feature/github-pages-backend-local` → `/ (root)`.
5. Save.

Opción B: Desde GitHub CLI
```bash
gh repo view --web
# Luego sigue los pasos anteriores en la interfaz web
```

### 4. Tus Amigos Acceden al Frontend

Una vez desplegado, tus amigos pueden acceder a:
- `https://TU_USUARIO.github.io/OTIS_Frontend/`

El frontend se conectará automáticamente a tu backend local usando la IP configurada en `config.js`.

## Troubleshooting

### "Error al conectar con el servidor"
- Verifica que el backend esté corriendo en tu computadora.
- Verifica que la IP en `config.js` sea correcta.
- Verifica que el firewall no bloquee el puerto 8080.
- Prueba acceder al backend desde otra computadora: `http://TU_IP:8080`

### El frontend carga pero no hace peticiones al backend
- Abre la consola del navegador (F12) y verifica errores de CORS.
- Si hay errores de CORS, el backend necesita permitir peticiones desde GitHub Pages. Agrega `@CrossOrigin` en los controllers del backend.

### Cambios en el backend
- Si cambias la IP de tu computadora, actualiza `js/config.js` y vuelve a desplegar en GitHub Pages.

## Notas

- Esta rama NO está mergeada a `develop`. Los cambios solo existen aquí.
- Para integrar estos cambios a `develop`, decide manualmente si quieres hacerlo.
- La rama `develop` sigue usando `localhost:8080` por defecto.
