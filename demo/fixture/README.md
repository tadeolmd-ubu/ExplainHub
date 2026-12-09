# Task Board

API mínima de tareas para demostrar el análisis de ExplainHub. El servidor
expone tres rutas HTTP y guarda las tareas en memoria; no usa base de datos.

## Arranque

```bash
npm install
npm start
```

El puerto se toma de `PORT` y por defecto es `3000`.

## Rutas

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/tasks` | Lista las tareas guardadas |
| POST | `/tasks` | Crea una tarea a partir de `title` y `priority` |
| GET | `/summary` | Devuelve el total y el conteo por prioridad |
