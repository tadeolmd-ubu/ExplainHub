# Notas del orador — ExplainHub

Duración objetivo: **6:45** (margen hasta 7:00 para preguntas cortas).
La presentación tiene 11 slides de contenido y 3 de apéndice. El apéndice no se
presenta salvo que alguien pregunte.

Regla de oro: **no leer la slide**. La slide sostiene el dato; vos contás la
decisión y el porqué. Cada slide tiene una sola idea.

---

## Mapa de tiempos

| # | Slide | Tiempo | Idea que queda |
|---|-------|--------|----------------|
| 1 | Portada | 0:00–0:25 | Qué es y para qué sirve |
| 2 | Problema | 0:25–1:00 | Entender un repo ajeno cuesta horas |
| 3 | Pipeline | 1:00–1:35 | Cinco etapas, la IA al final |
| 4 | Cada etapa | 1:35–2:15 | Hechos, no adivinanzas |
| 5 | Cobertura | 2:15–2:45 | 19 lenguajes, 8 formatos, AST real |
| 6 | Demo | 2:45–3:35 | 0.34 s y antes/después real |
| 7 | IA local | 3:35–4:10 | Privacidad y 1:47 por documento |
| 8 | Fine-tune | 4:10–4:50 | Formato, no conocimiento |
| 9 | Resultados | 4:50–5:40 | 84.1% composite, +2.7 pp |
| 10 | Límites | 5:40–6:10 | Lo que no se puede afirmar |
| 11 | Roadmap / cierre | 6:10–6:40 | Qué sigue y dónde está |
| 12–14 | Apéndice | solo Q&A | Seguridad, reproducción, respuestas |

Si vas retrasado: acortá la slide 4 a “cada etapa deja un artefacto, el detalle
está en el repo” y saltá el apéndice. Nunca recortes la slide 10: los límites
son parte del argumento.

---

## 1 · Portada — 0:25

**Objetivo:** que quede claro qué hace ExplainHub en una frase.

Decir:

- “ExplainHub analiza un repositorio y genera documentación estructurada:
  README.md y `docs/*.md`.”
- “Lo hace con análisis estático; la IA local es un paso opcional.”
- “La promesa es concreta: **entender cualquier repositorio en minutos**, no
  reemplazar a quien lo lee.”

No decir:

- “Es una IA que entiende código.” No es eso. Primero hay un pipeline
  determinista; después, prosa.
- No empieces con la arquitectura. La portada es el gancho.

Transición: “¿Por qué hace falta? Porque leer código no es lo mismo que
entenderlo.”

---

## 2 · Problema — 0:35

**Objetivo:** que el jurado reconozca el dolor antes de ver la solución.

Decir:

- “Entrar a un repo ajeno cuesta horas: árbol, entry points, dependencias,
  rutas.”
- “La documentación cuenta la intención, pero envejece con cada merge.”
- “La estructura real está en los imports, las tablas y las firmas. Nadie la
  reconstruye a mano para cada repo.”
- Cerrar con la frase de la slide: “El README dice qué quiere ser el proyecto.
  No dice cómo está construido.”

No decir:

- No inventes porcentajes de tiempo perdido. No hay medición de eso.
- No digas “la documentación siempre está mal”. Decí “envejece”.

Transición: “ExplainHub ataca las tres fricciones con una sola pasada.”

---

## 3 · Pipeline — 0:35

**Objetivo:** que se entienda la forma de la solución de un vistazo.

Decir, señalando el diagrama:

1. `RepositoryCloner`: URL, ruta local o `.zip`.
2. `StructureExtractor`: árbol, stack, entry points.
3. `CodeParser`: AST y hechos.
4. `TextGenerator`: informe en txt o Markdown.
5. `AiEnhancer`: Ollama local, opcional.

- “Las cuatro primeras etapas no usan modelo. La quinta es opcional y no toca la
  estructura.”
- “La salida son archivos en disco: `README.md` y `docs/*.md`, no solo consola.”
- Dato de apoyo: **0.34 s** sobre el repo fixture, sin modelo.

No decir:

- No llames “IA” a todo el pipeline. La IA es la última etapa.
- No prometas streaming ni UI: están en roadmap.

Transición: “¿Qué deja cada etapa? Un artefacto que la siguiente puede usar.”

---

## 4 · Cada etapa — 0:40

**Objetivo:** demostrar que no es un wrapper de un LLM.

Decir una línea por etapa, sin leer los párrafos completos:

- Cloner: “resuelve el origen y deja un `repoPath` listo.”
- Extractor: “árbol, stack y entry points; ignora `node_modules` y `.git`.”
- Parser: “imports, exports, funciones, clases, rutas HTTP y esquema SQL.”
- Generator: “convierte hechos en un informe legible.”
- Enhancer: “pule la prosa sin cambiar tablas, columnas ni nombres.”

Frase clave: **“El parser produce hechos; la IA produce prosa. Esa separación es
la que hace el sistema auditable.”**

No decir:

- No digas que el parser “entiende” semántica. Extrae estructura.
- No entres en la lista de parsers acá; es la slide siguiente.

Transición: “Y esa cobertura es bastante más ancha que JavaScript.”

---

## 5 · Cobertura — 0:30

**Objetivo:** dimensionar el trabajo real de parsing.

Decir:

- “**19 lenguajes** contando C y C++ por separado, y **8 formatos de proyecto**:
  los cuatro de .NET y los cuatro de Cargo.”
- “@babel/parser para JS/TS; web-tree-sitter para C#, Rust, Java, Go, C, C++,
  Ruby, PowerShell, Kotlin, Dart, Shell e INI; php-parser para PHP; `python3 ast`
  para Python; node-sql-parser para SQL; fast-xml-parser para .NET; smol-toml
  para Cargo.”
- Honestidad: “HTML y CSS usan extractores regex; el resto son parsers AST
  reales.”

No decir:

- No digas “todos los lenguajes”. Son 19.
- No digas “cero heurísticas”: HTML y CSS son la excepción y está en la slide.

Transición: “Todo eso se ve mejor corriéndolo.”

---

## 6 · Demo — 0:50

**Objetivo:** que el jurado vea un resultado real, no una captura inventada.

### Antes de entrar

- Terminal abierta, fuente grande (16–18 px), scrollback limpio.
- `OLLAMA_MODEL` **sin definir** para que la demo sea determinista y rápida.
- Repo fixture `demo/fixture` disponible.
- Tener esta slide como respaldo: si la terminal falla, seguí con ella.

### Guion en vivo

1. Ejecutá `explain`.
   La demo reproducible usa `bash demo/prepare.sh`, que ejecuta
   `explain --path … --format md --lang es --no-ai`.
2. Elegí “Ruta en los archivos” → `demo/fixture`.
3. Formato Markdown; idioma Español.
4. Mostrá `Document generated: 2 files`.
5. Abrí `README.md` y `docs/src.md`.

Decir:

- “Esto es **0.34 s** sobre el fixture, sin llamada a la IA.”
- “La suite son **91 tests en 1.9 s**.”
- “El antes tiene la estructura: tabla, árbol, nombres. El después agrega la
  prosa y la descripción del módulo, sin inventar archivos.”
- Señalar el antes/después: `JavaScript` → `Application entry point and module
  wiring`.

No decir:

- No digas “en vivo” si estás mostrando una salida pregenerada. La slide lo
  aclara: la demo determinista es real; la parte de IA usa salidas guardadas.
- No corras los 91 tests en vivo si el tiempo está justo; mostrá el número y el
  apéndice.

Transición: “La IA local es la parte que la gente quiere ver en vivo. Y ahí hay
un costo real.”

---

## 7 · IA local — 0:45

**Objetivo:** convertir la privacidad y la latencia en una decisión de diseño.

Decir:

- “Ollama corre en localhost. El repo, el prompt y la salida no salen de la
  máquina.”
- “No hay coste por token. El límite es el hardware.”
- “Medido hoy en esta laptop: **~1 min 47 s por documento**. Con 10 documentos,
  la evaluación completa tarda varios minutos.”
- “Por eso la demo en vivo usa salidas pregeneradas. La latencia se muestra; no
  se esconde.”
- “La IA es opcional: sin Ollama, el pipeline determinista sigue entregando
  README.md y `docs/*.md`.”

No decir:

- No prometas “tiempo real”. No lo es.
- No digas “privacidad total” sin aclarar que el clonado remoto usa red. El
  análisis y la inferencia son locales.

Transición: “Ahora, ¿cómo se entrena ese adaptador?”

---

## 8 · Fine-tune — 0:40

**Objetivo:** mostrar rigor en el entrenamiento, no solo “hicimos un LoRA”.

Decir:

- “Base: Llama 3 8B Instruct, QLoRA 4-bit con Soup.”
- “v2: LoRA `r=32`, `alpha=64`, `lr=1.5e-4`, 5 epochs, 26 filas.”
- “`train_on_responses_only`: se enmascara el prompt y se entrena solo la
  respuesta corregida.”
- “El prompt no se copia: se importa de producción con `buildMdEnhancer`. La
  misma función arma la fila de entrenamiento y el prompt de inferencia.”
- “`dataset.json` guarda `promptSha256` y `promptSourceSha256`. Si cambia el
  prompt, cambia el dataset.”

No decir:

- No vendas 26 filas como “suficiente”. Alcanza para estilo y estructura; no
  para conocimiento del dominio. Eso se dice acá y se refuerza en límites.
- No digas que se entrenó desde cero. Es un adaptador sobre el base.

Transición: “Veamos si eso mueve la aguja.”

---

## 9 · Resultados — 0:50

**Objetivo:** que el número principal quede claro y que se vea el costo.

Decir:

- “Set: 10 documentos held-out de Loteria-mexicana, temperature=0, seed=42,
  num_ctx=8192.”
- “Composite: base **81.4%**, v1 **80.5%**, v2 **84.1%**.”
- “El titular es v2 vs v1: **+3.6 pp**. Contra la base, **+2.7 pp**.”
- “Fidelidad de contenido: 32.0% → 37.6% → 40.6%.”
- “Nombres inventados: 0.0 en v2. Filas de archivo conservadas: 100%.”
- “El costo: v2 tarda **82.9 s** vs **67.7 s** de la base.”
- “En Learning-TS, 12 docs sin correcciones: preservación 86.7% → 87.9%;
  descripción presente 58.3% → 83.3%; inventados 0 / 0.”

No decir:

- **No digas 89% ni “casi 90%”.** El número es 84.1% composite.
- No digas “gana en todo”. Pierde en 3 documentos cortos; está en la slide 10.
- No compares con modelos de nube si no los mediste.

Transición: “Y acá empieza la parte que hace creíble lo anterior.”

---

## 10 · Límites y decisiones — 0:30

**Objetivo:** demostrar que sabés qué no podés afirmar.

Decir, rápido y sin pedir perdón:

- “Un solo repo held-out y 10 documentos: el intervalo es ancho.”
- “Las correcciones son semillas, no revisión humana completa.”
- “La decodificación no es bit-idéntica entre sesiones.”
- “v2 es más lento y todavía pierde contra la base en 3 documentos cortos:
  AppLoteria, data y src.”
- “Las decisiones que sí sostengo: split por repositorio, mismo prompt en train
  e inferencia, decoding fijo, IA opcional y publicar el set completo.”

No decir:

- No te defiendas antes de que pregunten. Enunciá el límite y seguí.
- No digas “los resultados no son concluyentes” y después “v2 es mejor”. Decí
  “v2 es mejor en este set, con este intervalo”.

Transición: “Con eso claro, lo que sigue es concreto.”

---

## 11 · Roadmap y cierre — 0:30

**Objetivo:** cerrar con dirección y dejar el repo a la vista.

Decir:

- “API estable y UI web como posibles extensiones futuras.”
- “Salida no destructiva: nunca pisar un README existente sin confirmación.”
- “Progreso y streaming, porque la latencia local necesita feedback.”
- “Más repos de evaluación y revisión humana: sin eso, el número no escala.”
- Cerrar: “El objetivo no es reemplazar al que lee. Es darle el mapa.”
- “El repo es `github.com/tadeolmd-ubu/ExplainHub`. Gracias.”

No decir:

- No prometas fechas. El roadmap es orden, no cronograma.
- No cierres con “preguntas” sin haber dicho el repo.

---

## Apéndice 12 · Seguridad — solo si preguntan (30 s)

- `validatePath` rechaza rutas sensibles de Linux, Windows y macOS; resuelve `~`.
- Límites antes de parsear: **5.000 archivos** y **100 MB totales**. Los
  symlinks se ignoran.
- Tests propios de **zip-slip** y **zip-bomb**.
- Frase: “La seguridad no es una promesa del README; es una suite que falla si
  el borde se abre.”

No digas que el clonado remoto es seguro por sí solo: se valida la URL y el
tamaño, pero el contenido lo trae Git.

---

## Apéndice 13 · Reproducir — solo si preguntan (20 s)

- `npm install`, `npm link`, `explain`.
- Suite: `node --test test/*.test.js` → **91 tests**, **1.9 s**.
- Los tests que necesitan Ollama se saltan si no hay modelo configurado.
- Si no hay red en la sala, el deck y las salidas pregeneradas alcanzan; no
  intentes clonar.

---

## Apéndice 14 · Preguntas — respuestas cortas

**¿La IA inventa archivos?**
En v2, 0.0 nombres inventados en 10 documentos. La salida pasa por `postProcess`
y se compara contra la tabla original. Aun así, es una métrica, no una garantía.

**¿Por qué no una API en la nube?**
Privacidad, coste por token y control del adaptador. Ollama local gana en las
tres. La contra es la latencia: 1:47 por documento en esta laptop.

**¿Por qué solo 26 filas?**
Alcanzan para estilo y estructura; no para conocimiento. Por eso las mejoras son
de puntos, no de decenas. Más filas sin revisión humana agregan ruido.

**¿Funciona sin Ollama?**
Sí. El pipeline determinista genera el informe completo. La IA solo pule prosa.

**¿Qué falta para creerle más?**
Más repositorios held-out y correcciones con revisión humana. Está en el
roadmap, no está resuelto.

**¿Cómo se calcula el composite?**
Es un promedio ponderado de métricas estructurales y textuales: headings, section
recall, filas de tablas, Jaccard de nombres, exports, descripción, fidelidad e
inventados. El detalle está en `training/results/` y en los scripts.

**¿Por qué v2 es más lento?**
Más capacidad (`r=32` vs `r=16`) y más epochs (5 vs 3). En esta laptop, 82.9 s vs
67.7 s. Es un trade-off explícito.

**¿Funciona en monorepos grandes?**
El parser recorre el árbol, pero no lo medimos en un monorepo grande. Los límites
actuales son 5.000 archivos y 100 MB; arriba de eso, falla con un mensaje claro.

**¿Es seguro analizar un repo desconocido?**
Se validan rutas, tamaño y archivos comprimidos. El código no se ejecuta; se
parsea. El clonado remoto sigue dependiendo de Git y de la red.

**¿Qué pasa si el repo está en otro idioma?**
El informe se genera en español o inglés (`es` / `en`). El parser es agnóstico al
idioma del código; los comentarios no se traducen.

**¿Por qué no mostraste la IA en vivo?**
Porque 1:47 por documento no entra en 6 minutos y la decodificación no es
bit-idéntica. La demo en vivo es el pipeline determinista; la IA se muestra con
salidas pregeneradas y métricas.

---

## Plan B

### Si no hay red

- El deck es 100% local: no hay CDN, fuentes ni imágenes remotas.
- No ejecutes `git clone` ni `npm install` en vivo.
- Usá el fixture local y las salidas pregeneradas.

### Si Ollama no está o está lento

- No corras la IA en vivo. Mostrá la slide 7 y el antes/después de la slide 6.
- Decí el número real: ~1 min 47 s por documento.
- Si preguntan por calidad, pasá a la slide 9.

### Si la demo del CLI falla

- No te quedes mirando la terminal.
- Mostrá la slide 6: tiene el transcript y el antes/después real.
- Si querés un dato en vivo, corré `node --test test/*.test.js` (91 tests).
- Si `node_modules` no está, no instales en vivo: seguí con las slides.

### Si el proyector recorta

- Presioná `F` para pantalla completa.
- El deck es 16:9; en una pantalla 4:3 va a quedar con barras. No cambies la
  relación.
- Si hay que imprimir, generá el PDF antes de la charla (ver README).

### Si te quedás sin tiempo

- Saltá la slide 4 (dejá “cada etapa deja un artefacto”).
- Saltá el apéndice completo.
- No saltes límites ni resultados.

### Si te sobra tiempo

- Mostrá el apéndice de seguridad y el test de zip-slip.
- Abrí `training/results/eval-v1-vs-v2.md` y mostrá la tabla por documento.
- Explicá por qué v2 pierde en los 3 documentos cortos.

---

## Frases que no se dicen

- “89%” o “casi 90%”. El composite de v2 es **84.1%**.
- “Funciona con cualquier repositorio”. Son **19 lenguajes** y **8 formatos**.
- “Cero alucinaciones”. La métrica es nombres inventados; no es una garantía
  general.
- “Reemplaza al desarrollador”. El objetivo es dar el mapa, no leer por vos.
- “Tiempo real”. La IA local tarda ~1:47 por documento en esta laptop.

---

## Checklist 10 minutos antes

- [ ] Abrir `presentation/index.html` en Firefox o Chrome.
- [ ] Probar `←`, `→`, espacio y `F`.
- [ ] Tener la terminal en 16–18 px y el scrollback limpio.
- [ ] Confirmar que `OLLAMA_MODEL` no está definido para la demo determinista.
- [ ] Tener a mano `training/results/eval-v1-vs-v2.md` y el fixture.
- [ ] Generar el PDF de respaldo si el proyector es desconocido.
- [ ] Silenciar notificaciones.
- [ ] Ensayar el cierre con el repo en pantalla.
