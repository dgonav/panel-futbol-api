# Panel de Resultados de Fútbol con Backend API

Backend API (Node.js, Express y TypeScript) para el panel de resultados de fútbol del segundo corte. El frontend en React ahora pide y guarda los equipos y los partidos en la API, en vez de guardarlos en la memoria del navegador. Los datos se guardan en la memoria del servidor.

## Entregables

- Explicación (PDF): [entregables/Actividad_10_Backend_Panel_Futbol.pdf](entregables/Actividad_10_Backend_Panel_Futbol.pdf)

## Requisitos

- Node.js 20 o superior

## Cómo ejecutar el proyecto

Se necesitan dos terminales: una para el backend y otra para el frontend.

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/dgonav/panel-futbol-api.git
   cd panel-futbol-api
   ```
2. Terminal 1, backend:
   ```bash
   cd backend
   npm install
   npm run dev
   ```
   La API queda en `http://localhost:3000/api`.
3. Terminal 2, frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
4. Abrir en el navegador la dirección que muestra la terminal (normalmente `http://localhost:5173`).

Si el backend está apagado, la página muestra el mensaje "No se pudo conectar con el servidor".

## Endpoints

| Método | Endpoint | Funcionalidad |
|---|---|---|
| GET | /api/equipos | Listar equipos |
| GET | /api/partidos | Listar partidos (`?equipoId=1` para filtrar por equipo) |
| POST | /api/partidos | Registrar partido |
| DELETE | /api/partidos/{id} | Eliminar partido |

En `backend/pruebas.http` hay una petición de ejemplo para cada endpoint (extensión REST Client de VS Code o Postman).

## Estructura

```
backend/
  src/index.ts        -> servidor Express con los endpoints y las validaciones
  src/datos.ts        -> equipos y partidos guardados en memoria
frontend/
  src/api.js          -> funciones que llaman a la API con fetch
  src/App.jsx         -> carga los datos de la API y los pasa a los componentes
  src/components/     -> componentes del panel (formulario, tabla, historial)
```
