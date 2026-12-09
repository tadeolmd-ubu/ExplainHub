# Transcripción de la Demo A

Captura real de una ejecución en el worktree `docs/demo-kit`. La duración
puede variar unos milisegundos entre equipos; el resto de la salida es
determinista porque la IA está desactivada.

```text
$ bash demo/prepare.sh
Origen:  /tmp/opencode/eh-runbook/demo/fixture
Destino: /tmp/explainhub-demo
IA:      desactivada (OLLAMA_MODEL=)

Analizando en formato md, idioma es...
Document generated: 2 files
Proyecto analizado: /tmp/explainhub-demo

Documentos generados:
./docs/src.md
./README.md

Árbol:
/tmp/explainhub-demo
├── docs
│   └── src.md
├── package.json
├── README.md
└── src
    ├── index.js
    └── util.js

Primeras 40 líneas de README.md:
# explainhub-demo


## Overview

| Technology |
|------------|
| Node.js |
| JavaScript |

| Technology | File |
|------------|------|
| Node.js | index.js |

## Project Info

| Field | Value |
|-------|-------|
| Version | 1.4.0 |
| Description | API mínima de tareas usada como fixture para la demo de ExplainHub. |
| License | MIT |
| Author | Equipo Demo |

## Dependencies

| Name | Version | Type |
|------|---------|------|
| express | ^5.2.1 | dependencies |
| nodemon | ^3.1.14 | dev-dependencies |

## Project Structure

```
explainhub-demo/
├── README.md
├── package.json
└── src
    ├── index.js
    └── util.js
```

Listo. Duración del análisis: 367 ms
Abre el resultado con: cat /tmp/explainhub-demo/README.md

$ sed -n '1,34p' /tmp/explainhub-demo/docs/src.md
# Module: src


## File Structure

| File | Purpose |
|------|---------|
| `index.js` | Module entry point |
| `util.js` | Utility functions and helpers |

## Functions

| Name | Kind | Async | File |
|------|------|-------|------|
| createTask | function |  | `util.js` |
| listTasks | function |  | `util.js` |
| summarize | function |  | `util.js` |
| normalizeTitle | function |  | `util.js` |

## Exports

| Name | Kind | File |
|------|------|------|
| createTask | function | `util.js` |
| listTasks | function | `util.js` |
| summarize | function | `util.js` |

## Routes

| Method | Path | File |
|--------|------|------|
| GET | /tasks | `index.js` |
| POST | /tasks | `index.js` |
| GET | /summary | `index.js` |
```

## Qué mirar al presentar

1. `Document generated: 2 files` confirma README más un documento de módulo.
2. El árbol muestra que el fixture se copió a `/tmp/explainhub-demo`; el repo real no se tocó.
3. El README generado tiene tabla de tecnologías, metadatos, dependencias y estructura.
4. `docs/src.md` lista archivos, funciones, exports y rutas HTTP detectadas.
5. La duración es de menos de un segundo: no hay llamada a Ollama.
