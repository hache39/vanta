# Vanta — Admin Dashboard

Panel de administración fullstack construido con Vite + Sass + Vanilla JS en el frontend y FastAPI en el backend.

![stack](https://img.shields.io/badge/Frontend-Vite%20%2B%20Sass%20%2B%20JS-C9A96E?style=flat-square) ![stack](https://img.shields.io/badge/Backend-FastAPI%20%2B%20SQLite-4CAF7D?style=flat-square)

## ¿Qué hace?

- Login con autenticación por sesión
- Gestión completa de **usuarios** — crear, editar, eliminar
- Gestión completa de **productos** — nombre, precio, stock
- Overview con estadísticas en tiempo real
- Notificaciones toast y modal reutilizable

## Stack

| Capa | Tecnología |
|------|-----------|
| Frontend | Vite, Sass (7-1), Vanilla JS ES Modules |
| Backend | FastAPI, SQLAlchemy, SQLite, Pydantic |
| Estilos | Arquitectura 7-1, CSS custom properties, dark theme |

## Correr en local

Requiere tener el backend corriendo: [Fastapi-Proyecto-h](https://github.com/hache39/Fastapi-Proyecto-h)

```bash
npm install
npm run dev
```

Abrir `http://localhost:5173` — credenciales: `admin` / `vanta2024`

## Hache Studio

Proyecto desarrollado como parte del portafolio de [Hache Studio](https://hachestudio.dev).
