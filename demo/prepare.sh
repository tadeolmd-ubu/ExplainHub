#!/usr/bin/env bash
set -euo pipefail

# Demo A: análisis determinista, sin IA y sin red.
# Uso:
#   bash demo/prepare.sh
#   bash demo/prepare.sh /tmp/otro-destino

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(dirname "$SCRIPT_DIR")"
FIXTURE="$SCRIPT_DIR/fixture"
DEST_INPUT="${1:-/tmp/explainhub-demo}"
DEST="$(realpath -m -- "$DEST_INPUT")"

if [[ ! -d "$FIXTURE" ]]; then
  echo "Error: no existe $FIXTURE" >&2
  exit 1
fi

if [[ ! -f "$ROOT_DIR/src/core/analyzer/analyzer.service.js" ]]; then
  echo "Error: ejecuta este script desde la raíz del repo ExplainHub." >&2
  exit 1
fi

if [[ -z "$DEST" || "$DEST" == "/" ]]; then
  echo "Error: destino inválido: '$DEST_INPUT'" >&2
  exit 1
fi

if [[ "$DEST" == "$ROOT_DIR" || "$DEST" == "$ROOT_DIR/"* ]]; then
  echo "Error: el destino no puede estar dentro del repo ($ROOT_DIR)." >&2
  echo "Usa /tmp/explainhub-demo o una ruta fuera del repositorio." >&2
  exit 1
fi

case "$DEST" in
  /|/home|/root|/etc|/usr|/var|/bin|/sbin|/boot|/dev|/proc|/sys|/opt|/srv|/mnt|/media|/tmp|"$HOME")
    echo "Error: destino demasiado amplio o sensible: $DEST" >&2
    exit 1
    ;;
esac

if [[ "$DEST" == /tmp/* ]]; then
  rm -rf -- "$DEST"
elif [[ -L "$DEST" || -f "$DEST" ]]; then
  echo "Error: $DEST existe y no es un directorio de demo." >&2
  exit 1
elif [[ -d "$DEST" ]]; then
  if [[ -n "$(find "$DEST" -mindepth 1 -maxdepth 1 -print -quit)" ]]; then
    echo "Error: $DEST existe y no está vacío." >&2
    echo "Usa una ruta nueva o un destino bajo /tmp." >&2
    exit 1
  fi
  rmdir -- "$DEST"
fi

echo "Origen:  $FIXTURE"
echo "Destino: $DEST"
echo "IA:      desactivada (OLLAMA_MODEL=)"
echo

mkdir -p -- "$DEST"
cp -R -- "$FIXTURE/." "$DEST/"

echo "Analizando en formato md, idioma es..."
START_MS="$(date +%s%3N)"
(
  cd "$ROOT_DIR"
  OLLAMA_MODEL= node --input-type=module - "$DEST" <<'NODE'
import { AnalyzerService } from "./src/core/analyzer/analyzer.service.js";

const destino = process.argv[2];
const servicio = new AnalyzerService();
const resultado = await servicio.analyze(destino, "md", "es");
console.log(resultado.summary);
console.log(`Proyecto analizado: ${resultado.repoPath}`);
NODE
)
END_MS="$(date +%s%3N)"
ELAPSED_MS="$((END_MS - START_MS))"

echo
echo "Documentos generados:"
(
  cd "$DEST"
  find . -maxdepth 2 -type f \( -name 'README.md' -o -path './docs/*.md' \) | sort
)

echo
echo "Árbol:"
if command -v tree >/dev/null 2>&1; then
  tree -a --noreport "$DEST"
else
  (
    cd "$DEST"
    find . | sort
  )
fi

echo
echo "Primeras 40 líneas de README.md:"
sed -n '1,40p' "$DEST/README.md"

echo
echo "Listo. Duración del análisis: ${ELAPSED_MS} ms"
echo "Abre el resultado con: cat $DEST/README.md"
