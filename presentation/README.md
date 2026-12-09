# Deck de ExplainHub

Presentación autocontenida, offline y lista para proyectar o imprimir. No tiene
dependencias, build step, CDN, fuentes externas ni imágenes remotas.

## Abrir

Doble clic en `presentation/index.html` o:

```bash
xdg-open presentation/index.html
```

También funciona con `file://` directo. No hace falta servidor.

## Navegar

| Tecla | Acción |
|-------|--------|
| `→` / `↓` / `Espacio` / `PageDown` | Siguiente slide |
| `←` / `↑` / `PageUp` | Slide anterior |
| `Home` / `End` | Primera / última |
| `F` | Pantalla completa (salir con `Esc`) |
| `#3` en la URL | Abrir directo la slide 3 |

El contador y la barra de progreso se actualizan solos. La URL guarda la slide
actual con `history.replaceState`, así que recargar conserva la posición.

## Imprimir o exportar a PDF

1. `Ctrl+P` (o `Cmd+P`).
2. Destino: **Guardar como PDF**.
3. Orientación: **horizontal**.
4. Márgenes: **ninguno**.
5. Escala: **100%** (no “ajustar a la página”).
6. Activá **Gráficos de fondo** / **Background graphics**.
7. El PDF debe tener **14 páginas** de 16:9.

El CSS define `@page { size: 13.333in 7.5in; margin: 0 }` para que cada slide
sea una página exacta. Si el diálogo no muestra ese tamaño, elegí “Guardar como
PDF” igual: Firefox y Chrome respetan el `@page` del documento. Revisá la vista
previa antes de imprimir.

Para un respaldo de proyector, generá el PDF **antes** de la charla y guardalo
fuera del repo.

## Archivos

```
presentation/
├── index.html              # 14 slides (11 de contenido + 3 de apéndice)
├── deck.css                # estilos, escalado 1280×720, print CSS
├── deck.js                 # navegación, hash, progreso, fullscreen
├── assets/
│   ├── architecture.svg    # pipeline de 5 etapas
│   └── metrics.svg         # composite y fidelidad con cifras exactas
├── notes.md                # notas por slide, tiempos, Q&A, plan B
└── README.md               # este archivo
```

## Dirección visual

- Fondo `#0B0B0C`, superficie `#141416`, texto `#F2F2F2`, secundario `#9A9A9A`.
- Acento amarillo `#F5C518`; verde `#7BD88F`; rojo `#FF6B6B` solo para límites.
- Display monoespaciada del sistema; cuerpo sans del sistema.
- Sin gradientes morados, glassmorphism, emojis ni iconos decorativos.
- Stage fijo de 1280×720 escalado al viewport; en impresión, 13.333×7.5 in.

## Editar

Los textos están en `index.html`. Los diagramas son SVG editables a mano. Si
cambiás la cantidad de slides, actualizá los contadores `n / 14` (o dejá que
`deck.js` los recalcule: lo hace al cargar). La barra de progreso y el hash se
calculan con el total real.

No agregues referencias externas: el deck debe abrir sin red. La única URL del
repo aparece como texto en el apéndice de reproducción y en la portada/cierre.
