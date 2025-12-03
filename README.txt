
# Sistema de presupuestos para vidriería (v2)

Proyecto fullstack (Node/Express/Mongoose + React/Vite) para calcular, guardar, enviar y administrar presupuestos de una vidriería.

Esta versión está ajustada para que:
- Lo primero que se vea después del login sea la **calculadora**.
- Al guardar un presupuesto se **actualice la lista al instante**, sin recargar la página.
- La lista de presupuestos tenga un botón de **eliminar**.

## Estructura

- `backend/`: API REST con autenticación por JWT en cookie httpOnly.
- `frontend/`: SPA en React con Bootstrap y CSS Modules.

## Requisitos

- Node.js 18+
- MongoDB funcionando (local o remoto)

## Backend

```bash
cd backend
npm install
cp .env.example .env   # en Windows: copy .env.example .env
# Edita .env con tu MONGODB_URI y credenciales de admin
npm run dev            # o npm start
```

La API queda en `http://localhost:4000` por defecto.

## Frontend

```bash
cd frontend
npm install
npm run dev
```

La app se sirve en `http://localhost:5173` (configurable).  
Asegúrate de que `FRONTEND_ORIGIN` en `backend/.env` coincida con la URL del frontend.
