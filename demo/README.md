# Demo de ExplainHub

Kit para presentar ExplainHub mañana sin depender de Ollama, de la GPU ni de la
red. La demo principal es determinista y se ejecuta sobre una copia del fixture
en `/tmp`; el repositorio real no se modifica.

La idea es no improvisar: se ensaya una vez, se deja `/tmp/explainhub-demo`
preparado y se llega con un plan B que no requiere depurar nada en vivo.

## Antes de empezar: chequeo de 5 minutos

Ejecutar desde la raíz del repositorio. Si algo falla, no se arregla durante la
presentación: se pasa al plan B o se usa la salida pregenerada.

| Comando | Resultado esperado | Si no se cumple |
|---------|--------------------|-----------------|
| `node --version` | `v20` o superior. Probado con `v24.14.0`. | Usar la máquina que ya tiene Node instalado. |
| `npm test` | Todos los tests pasan, sin fallos. | No es bloqueante para la Demo A; no depurar en vivo. |
| `ollama list` | Aparecen `llama3:8b` y `explainhub-docs-v2`. | La Demo B no está disponible; usar Demo A o plan B. |
| `curl -s http://localhost:11434/api/tags` | JSON con la lista de modelos. | Ollama no está levantado; plan B. |
| `which explain` | Ruta a `.../src/modules/cli/index.js`. | Si no aparece, el CLI se ejecuta con `node src/modules/cli/index.js`. |
| `git status` | Sin cambios pendientes, o solo archivos de `demo/`. | No commitear nada durante la demo. |

Ensayo obligatorio antes de presentar:

```bash
bash demo/prepare.sh
```

Debe terminar con `Document generated: 2 files`, mostrar el árbol de
`/tmp/explainhub-demo` y las primeras 40 líneas del README generado en menos de
un segundo.

## Demo A: análisis determinista sin IA (60–90 s)

Es la demo recomendada. No llama a Ollama, no usa GPU y no usa red. Copia el
fixture a `/tmp/explainhub-demo` y ejecuta el CLI real en formato `md` e idioma
`es`, generando `README.md` más `docs/src.md`.

Comando:

```bash
bash demo/prepare.sh
```

Comando directo equivalente:

```bash
node src/modules/cli/index.js --path /tmp/explainhub-demo --format md --lang es --no-ai
```

El script:

1. Borra y recrea `/tmp/explainhub-demo`.
2. Copia `demo/fixture/` dentro de ese destino.
3. Ejecuta el CLI en modo no interactivo con `--no-ai`, por lo que la capa de IA se salta.
4. Muestra los documentos generados, el árbol y las primeras 40 líneas del
   README.

Qué mostrar después:

```bash
sed -n '1,80p' /tmp/explainhub-demo/README.md
sed -n '1,34p' /tmp/explainhub-demo/docs/src.md
```

Puntos para decir mientras se muestra:

- El README sale de la estructura real: tecnologías, metadatos de
  `package.json`, dependencias, árbol y tabla de módulos.
- `docs/src.md` sale de los parsers: archivos, funciones, exports y rutas HTTP.
- No hay texto inventado por un modelo en esta demo. Es la base determinista
  sobre la que trabaja la IA.
- Todo ocurrió en `/tmp/explainhub-demo`. El repo de ExplainHub no se tocó.

Por qué es seguro: el análisis se hace sobre una copia desechable. La escritura
de documentos ocurre dentro de `/tmp/explainhub-demo`, nunca en el repositorio.

## Demo B: una sola mejora con IA (opcional, ~1 min 47 s)

Para acotar una demo de IA sin procesar todos los módulos, usa `--ai-limit N`: se mejora el README y los primeros N módulos; el resto se genera de forma determinista.

Solo si alguien pregunta por la IA en vivo y hay tiempo. Es una única llamada,
no el pipeline completo. En esta laptop tarda alrededor de 1 minuto 47 segundos;
puede tardar más si la GPU está ocupada.

Requisitos: Ollama levantado, el modelo `explainhub-docs-v2` instalado y la
Demo A ya ejecutada para que exista `/tmp/explainhub-demo/README.md`.

```bash
OLLAMA_MODEL=explainhub-docs-v2 \
  node demo/live-enhance.mjs /tmp/explainhub-demo/README.md \
  > /tmp/explainhub-demo/README-enhanced.md
```

El script imprime el modelo y el aviso de espera en stderr; el Markdown
mejorado sale por stdout y se guarda en un archivo nuevo. No sobrescribe el
README original.

Para comparar:

```bash
diff -u /tmp/explainhub-demo/README.md /tmp/explainhub-demo/README-enhanced.md | sed -n '1,80p'
```

Qué decir: es una sola llamada al adaptador `explainhub-docs-v2`, que corre
localmente sobre Llama 3 8B con QLoRA. Si tarda o falla, se corta y se sigue con
la Demo A o el plan B. No se depura en vivo.

## Plan B: si Ollama falla o no hay tiempo

No depurar en vivo. Mostrar la salida pregenerada y explicar el flujo.

```bash
sed -n '1,60p' demo/sample/README.md
sed -n '1,51p' demo/sample/raw-readme.md
sed -n '1,45p' demo/sample/enhanced-v2.md
sed -n '1,52p' demo/sample/corrected.md
sed -n '1,119p' demo/transcript.md
```

Orden sugerido:

1. `demo/sample/README.md` explica el flujo raw → v2 → corrected y cita las
   rutas de origen.
2. `raw-readme.md` es la salida automática sin IA.
3. `enhanced-v2.md` es la salida real del modelo fine-tuneado.
4. `corrected.md` es el objetivo editado a mano.
5. `demo/transcript.md` es la Demo A ya capturada, por si falla la máquina.

Frase de transición: “La demo en vivo no depende de la IA; si Ollama no
responde, esto es exactamente lo que genera el pipeline y esto es lo que agrega
el modelo”.

## Lista de “NO hacer”

- No analizar el repositorio propio en formato `md`. `writeDocs` escribe
  `README.md` y `docs/*.md` dentro del proyecto analizado; eso sobrescribe la
  documentación real de ExplainHub.
- No correr un repositorio completo con IA durante la demo. Cada documento es
  una llamada de alrededor de 1–2 minutos; un repo con 10 módulos puede tardar
  10–20 minutos.
- No clonar repositorios por red ni descargar modelos en vivo.
- No ejecutar `npm install`, actualizar dependencias, cambiar de rama ni hacer
  `git pull` durante la presentación.
- No analizar `/`, el home, `/etc` ni rutas sensibles. El validador las bloquea,
  pero no es un tema para la demo.
- No mostrar `.env`, tokens ni rutas privadas en pantalla.
- No prometer que la IA es instantánea ni que funciona igual en cualquier
  hardware.
- No improvisar rutas: usar siempre `/tmp/explainhub-demo`.

## Preguntas probables y respuestas

### 1. ¿Por qué fine-tune y no solo un prompt?

Porque el problema no es “escribir bonito”, es respetar un contrato: mantener
encabezados, tablas y nombres de archivo, y agregar prosa sin inventar
secciones. El fine-tune aprende ese formato y reduce la fragilidad del prompt.
El prompt de producción se usa igual en el dataset y en la app, así que el
modelo se entrena con la misma entrada que ve en vivo.

### 2. ¿Por qué LoRA o QLoRA?

Porque no se entrena un modelo desde cero. Se adapta Llama 3 8B Instruct con
QLoRA de 4 bits: se congela el modelo base y se entrenan adaptadores pequeños.
Eso baja el costo y permite reproducir el entrenamiento en una GPU modesta. El
adaptador se aplica sobre `llama3:8b` en Ollama; no se mezclan los pesos base.

### 3. ¿Por qué 10 documentos para evaluar?

Es un held-out real de un repositorio que no está en entrenamiento:
`Loteria-mexicana`, con 1 README y 9 documentos de módulo. Es suficiente para
comparar modelos con las mismas condiciones, pero no para afirmar que el
resultado es universal. La evaluación es una señal, no una garantía.

### 4. ¿Cuánto tarda?

La Demo A tarda menos de un segundo porque no usa IA. Una llamada de mejora con
`explainhub-docs-v2` tarda alrededor de 1 minuto 47 segundos en esta laptop. En
la evaluación de 10 documentos, el promedio fue 82.9 segundos por documento en
la RTX 2050. La latencia depende del hardware y de la longitud del documento.

### 5. ¿Qué pasa con la privacidad del código?

En esta demo todo corre local: el análisis lee archivos de `/tmp` y Ollama
responde en `localhost`. No se envía código a un servicio externo. Si se
configura `OLLAMA_URL` hacia un servidor remoto, eso cambia; en la demo no se
hace.

### 6. ¿Cómo se protege de rutas peligrosas o repos gigantes?

`validatePath` bloquea directorios sensibles y `validateRepositorySize` corta
si el proyecto supera 100 MB o 5000 archivos. Los clones y los `.zip` se
trabajan en directorios temporales. Aun así, la escritura de documentación está
pensada para una copia, no para el repo original.

### 7. ¿Funciona con repos grandes o monorepos?

Con límites: 100 MB y 5000 archivos. Un monorepo grande probablemente se
rechaza. La recomendación es analizar un subdirectorio o una copia acotada. La
demo usa un fixture de cuatro archivos justamente para no depender de eso.

### 8. ¿Qué lenguajes soporta?

El parser tiene reglas para JavaScript/TypeScript, Python, PHP, C#, Java, Go,
Rust, C/C++, Ruby, SQL, HTML/CSS, shell, Kotlin y Dart, entre otros. La calidad
del documento depende de que el parser reconozca el archivo; no todos los
lenguajes tienen el mismo nivel de detalle.

### 9. ¿Sobrescribe archivos del proyecto?

Sí, en formato `md` escribe `README.md` y `docs/*.md` dentro del proyecto
analizado. Es una limitación conocida y la razón por la que la demo siempre
trabaja sobre `/tmp/explainhub-demo`. Nunca se analiza el repo propio en `md`.

### 10. ¿Hay API?

La interfaz principal es el CLI. La API HTTP es legacy/opcional: `POST /api/analyze`
recibe `projectPath` y `language`, y solo devuelve texto plano; no genera `md`.

### 11. ¿Cómo se evaluó el fine-tune?

Con el mismo prompt de producción y decodificación fija: `temperature=0`,
`seed=42`, `num_ctx=8192`, `num_predict=4096`. Se midieron encabezados,
secciones, filas de tablas, nombres de archivo, exports, descripción y
fidelidad de contenido. En el held-out de 10 documentos, v2 obtuvo 84.1% de
composite frente a 80.5% de `explainhub-docs` (+3.6 pp) y 81.4% de
`llama3:8b` (+2.7 pp).

### 12. ¿Qué falta?

Autenticación y cuotas para la API, generación `md` por API, una estrategia de
escritura que no pise documentación existente, soporte de monorepos, análisis
incremental, más repositorios y lenguajes en la evaluación, y una interfaz
visual. La demo muestra el núcleo, no el producto terminado.

### 13. ¿Por qué no usar un modelo más grande o la nube?

Porque la propuesta es que el código no salga de la máquina y que el costo sea
predecible. Un 8B con QLoRA corre local y es suficiente para este contrato. Un
modelo más grande puede mejorar la prosa, pero encarece la demo y la operación.

### 14. ¿La IA puede inventar archivos o rutas?

Es un riesgo real y por eso hay postprocesado y métricas de “invented file
names”. En la evaluación, v2 no inventó nombres de archivo; v1 sí agregó
entradas en un caso. El prompt y el postprocesado priorizan la estructura
detectada por los parsers.

## Guion minuto a minuto (6–7 minutos)

### 0:00–0:30 — Problema

Decir: “Llegar a un proyecto nuevo cuesta: hay que leer el árbol, entender las
tecnologías y descubrir por dónde entrar. ExplainHub genera esa documentación
inicial automáticamente”.

Mostrar: nada todavía, o el repo abierto en el editor.

### 0:30–1:15 — Qué hace

Decir: “Hay una base determinista que lee estructura, dependencias y código; y
una capa opcional de IA que mejora la redacción sin cambiar el contrato”.

Mostrar: `demo/README.md` o el diagrama de módulos en `docs/`.

### 1:15–1:45 — Preparación

Decir: “La demo corre sobre una copia en `/tmp`; no toca el repositorio”.

Mostrar: `git status` limpio y el comando `bash demo/prepare.sh`.

### 1:45–2:45 — Demo A

Ejecutar `bash demo/prepare.sh`.

Decir: “Fíjense en `Document generated: 2 files`, en el árbol y en el README.
Todo esto salió de analizar el fixture, sin IA”.

Mostrar: la salida completa del script.

### 2:45–3:45 — README y módulo

Ejecutar:

```bash
sed -n '1,80p' /tmp/explainhub-demo/README.md
sed -n '1,34p' /tmp/explainhub-demo/docs/src.md
```

Decir: “El README tiene tecnologías, dependencias y estructura. El documento de
módulo lista funciones, exports y rutas. Eso viene de los parsers, no del
modelo”.

### 3:45–4:30 — Arquitectura

Decir: “El flujo es: recolector de estructura, parser de código, generador de
Markdown y, opcionalmente, el enhancer con Ollama. Si no hay modelo, el Markdown
sale igual”.

Mostrar: `src/modules/` en el editor o `docs/analyzer.md`.

### 4:30–5:30 — Fine-tune y evaluación

Decir: “Para la prosa entrenamos un adaptador QLoRA sobre Llama 3 8B. En 10
documentos held-out, v2 obtuvo 84.1% frente a 80.5% de v1 (+3.6 pp) y 81.4% de
la base (+2.7 pp). No es magia: mejora
el formato y la descripción, y todavía falla en documentos muy cortos”.

Mostrar: `demo/sample/raw-readme.md` y `demo/sample/enhanced-v2.md`, o
`training/results/summary.md`.

### 5:30–6:15 — Límites y seguridad

Decir: “Hoy escribe `README.md` y `docs/` en el proyecto analizado; por eso la
demo usa una copia. Tiene límites de tamaño y valida rutas sensibles. La API
todavía devuelve solo texto plano”.

Mostrar: `demo/README.md`, sección “NO hacer”.

### 6:15–7:00 — Cierre

Decir: “El valor está en generar documentación útil y local en segundos, y en
usar IA solo como una capa opcional. El siguiente paso es la escritura segura,
la API completa y una evaluación más amplia”.

Mostrar: `/tmp/explainhub-demo/README.md` abierto.

## Archivos de este kit

| Ruta | Para qué |
|------|----------|
| `demo/README.md` | Este guion, plan B, preguntas y lista de “NO hacer”. |
| `demo/prepare.sh` | Ejecuta la Demo A sobre `/tmp/explainhub-demo`. |
| `demo/live-enhance.mjs` | Una sola llamada de mejora con el modelo fine-tuneado. |
| `demo/fixture/` | Repo mínimo de cuatro archivos para analizar sin red. |
| `demo/sample/` | Extractos reales raw, v2 y corrected, con su README. |
| `demo/transcript.md` | Captura exacta de la Demo A. |

## Ensayo final

```bash
# 1. Chequeo
node --version
npm test
ollama list
curl -s http://localhost:11434/api/tags
which explain
git status

# 2. Demo A
bash demo/prepare.sh

# 3. Verificación rápida
test -f /tmp/explainhub-demo/README.md
test -f /tmp/explainhub-demo/docs/src.md
sed -n '1,40p' /tmp/explainhub-demo/README.md
```

Si los tres últimos comandos funcionan, la demo está lista. Si Ollama no
responde, no se toca nada: se usa el plan B.
