# Muestras reales del flujo de documentación

Estos archivos no son ejemplos inventados. Son extractos de salidas reales del
repositorio, recortados a 40–60 líneas para poder mostrarlos en pantalla sin
scrollear.

## El flujo

```text
raw  ->  enhanced-v2  ->  corrected
```

- `raw` es lo que genera el pipeline determinista de ExplainHub, sin IA.
- `enhanced-v2` es lo que devuelve el adaptador fine-tuneado
  `explainhub-docs-v2` al aplicarle el prompt de producción.
- `corrected` es el objetivo editado a mano que se usa para entrenar y evaluar.

En producción, el modelo recibe el `raw` y produce una versión mejorada. La
corrección humana define el contrato: mismos encabezados, mismas tablas, mismos
nombres de archivo, y prosa donde el `raw` solo tenía estructura.

## Extractos incluidos

| Archivo | Origen real | Qué mirar |
|---------|-------------|-----------|
| `raw-readme.md` | `training/datasets/pairs/explainhub/raw/README.md`, líneas 1–49 | Tablas correctas, sin párrafo de introducción. |
| `enhanced-v2.md` | `training/results/learning-ts-compare/explainhub-docs-v2/README.md`, líneas 1–43 | Introducción en prosa y tablas mantenidas. |
| `corrected.md` | `training/datasets/pairs/explainhub/corrected/README.md`, líneas 1–50 | Introducción humana y estructura intacta. |

`raw-readme.md` y `corrected.md` son del mismo repositorio, ExplainHub, así que
se pueden comparar directamente: la corrección agrega un párrafo después del
título y conserva el resto de la estructura.

`enhanced-v2.md` es una salida real del modelo sobre `learning-ts`, un
repositorio held-out que no está en entrenamiento. No es el mismo repo que
`raw-readme.md`; se incluye para mostrar el formato y la prosa que aprende el
adaptador, no para hacer un diff línea por línea contra ExplainHub.

## Cómo mostrarlos

```bash
sed -n '1,60p' demo/sample/README.md
sed -n '1,51p' demo/sample/raw-readme.md
sed -n '1,45p' demo/sample/enhanced-v2.md
sed -n '1,52p' demo/sample/corrected.md
```

Frase para la presentación: “El `raw` ya es útil porque la estructura sale de
los parsers. El fine-tune no reemplaza esa base: agrega una introducción y
mejora la redacción sin tocar las tablas ni inventar archivos”.
