#!/usr/bin/env node

import { config } from "dotenv";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import * as c from "@clack/prompts";

import { saveFile } from "../code-parser/utils/fileUtils.js";
import { AnalyzerService } from "../../core/analyzer/analyzer.service.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
config({ path: resolve(__dirname, "../../../.env"), quiet: true });
const service = new AnalyzerService();

const YELLOW = "\x1b[33m";
const BLACK = "\x1b[90m";
const RESET = "\x1b[0m";

const EXPLAIN = [
  "███████╗██╗  ██╗██████╗ ██╗      █████╗ ██╗███╗   ██╗",
  "██╔════╝╚██╗██╔╝██╔══██╗██║     ██╔══██╗██║████╗  ██║",
  "█████╗   ╚███╔╝ ██████╔╝██║     ███████║██║██╔██╗ ██║",
  "██╔══╝   ██╔██╗ ██╔═══╝ ██║     ██╔══██║██║██║╚██╗██║",
  "███████╗██╔╝ ██╗██║     ███████╗██║  ██║██║██║ ╚████║",
  "╚══════╝╚═╝  ╚═╝╚═╝     ╚══════╝╚═╝  ╚═╝╚═╝╚═╝  ╚═══╝",
];

const HUB = [
  "██╗  ██╗██╗   ██╗██████╗ ",
  "██║  ██║██║   ██║██╔══██╗",
  "███████║██║   ██║██████╔╝",
  "██╔══██║██║   ██║██╔══██╗",
  "██║  ██║╚██████╔╝██████╔╝",
  "╚═╝  ╚═╝ ╚═════╝ ╚═════╝ ",
];

function printBanner() {
  for (let i = 0; i < EXPLAIN.length; i++) {
    console.log(YELLOW + EXPLAIN[i] + BLACK + HUB[i] + RESET);
  }
  console.log();
}

function parseArgs(args) {
  const options = { path: undefined, format: "md", lang: "es", noAi: false };
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === "--help" || arg === "-h") return { help: true };
    if (arg === "--no-ai") { options.noAi = true; continue; }
    const match = arg.match(/^--(path|format|lang|ai-limit)=(.*)$/);
    const key = match?.[1] ?? (["--path", "--format", "--lang", "--ai-limit"].includes(arg) ? arg.slice(2) : null);
    if (key) {
      const value = match ? match[2] : args[++i];
      if (!value || value.startsWith("--")) throw Object.assign(new Error(`Falta el valor para --${key}`), { exitCode: 2 });
      options[key] = value;
      if (key === "ai-limit") {
        const aiLimit = Number(value);
        if (!/^\d+$/.test(value) || !Number.isSafeInteger(aiLimit)) throw Object.assign(new Error(`Valor inválido para --ai-limit: ${value}. Debe ser un entero >= 0.`), { exitCode: 2 });
        options.aiLimit = aiLimit;
      }
      continue;
    }
    throw Object.assign(new Error(`Opción desconocida: ${arg}`), { exitCode: 2 });
  }
  if (!options.path) throw Object.assign(new Error("Debes indicar --path <ruta>"), { exitCode: 2 });
  if (!["txt", "md"].includes(options.format)) throw Object.assign(new Error(`Formato inválido: ${options.format}. Usa txt o md.`), { exitCode: 2 });
  if (!["es", "en"].includes(options.lang)) throw Object.assign(new Error(`Idioma inválido: ${options.lang}. Usa es o en.`), { exitCode: 2 });
  return options;
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length) {
    if (args.includes("--help") || args.includes("-h")) {
      console.log(`ExplainHub — CLI de análisis de repositorios

Uso:
  explain
  explain --path <ruta> [--format txt|md] [--lang es|en] [--ai-limit <N>] [--no-ai]
  explain --help

Opciones:
  --path <ruta>      Repo local, URL o .zip
  --format <txt|md>  Formato de salida (default: md)
  --lang <es|en>     Idioma (default: es)
  --ai-limit <N>     Módulos a mejorar con IA (0 = solo README; default: todos)
  --no-ai            No llamar a Ollama
  -h, --help         Mostrar esta ayuda`);
      return;
    }
    const options = parseArgs(args);
    if (options.noAi) process.env.OLLAMA_MODEL = "";
    printBanner();
    const result = await service.analyze(options.path, options.format, options.lang, { aiLimit: options.aiLimit });
    console.log(result.summary);
    if (result.repoPath) console.log(`Proyecto analizado: ${result.repoPath}`);
    return;
  }
  printBanner();
  const typeProject = await c.select({
    message: "Elige donde esta tu proyecto",
    options: [
      { value: "url", label: "Url en la nube" },
      { value: "path", label: "Ruta en los archivos" },
      { value: "zip", label: ".zip" },
    ],
  });

  if (c.isCancel(typeProject)) {
    c.outro("Cancelado");
    process.exit(0);
  }

  const format = await c.select({
    message: "¿En qué formato quieres el informe?",
    options: [
      { value: "txt", label: "Texto plano" },
      { value: "md", label: "Markdown" },
    ],
  });
  if (c.isCancel(format)) {
    c.outro("Cancelado");
    process.exit(0);
  }
  const language = await c.select({
    message: "¿En qué idioma quieres el informe?",
    options: [
      { value: "es", label: "Español" },
      { value: "en", label: "English" },
    ],
  });
  if (c.isCancel(language)) {
    c.outro("Cancelado");
    process.exit(0);
  }

  let projectPath;

  if (typeProject === "url") {
    projectPath = await c.text({
      message: "Ingrese la url del repositorio",
      placeholder: "https://github.com/tadeolmd-ubu/ExplainHub",
    });
  } else if (typeProject === "path") {
    projectPath = await c.text({
      message: "Ingrese la ruta del proyecto",
      placeholder: "/home/tadeofed/Escritorio/mi-proyecto",
    });
  } else if (typeProject === "zip") {
    projectPath = await c.text({
      message: "Ingrese la ruta del .zip",
      placeholder: "/home/tadeofed/Escritorio/proyecto.zip",
    });
  }

  if (c.isCancel(projectPath)) {
    c.outro("Cancelado");
    process.exit(0);
  }

  const result = await service.analyze(projectPath, format, language);
  c.outro("Análisis completado");
  console.log(result.summary);
  if (result.repoPath) {
    console.log(`\nProyecto clonado en:`);
    console.log(`  \x1b[36m${result.repoPath}\x1b[0m`);
    console.log(`  cd ${result.repoPath}`);
  }
  if (format !== "md") {
    const shouldSave = await c.confirm({
      message: "¿Guardar el resultado en un archivo?",
    });

    if (c.isCancel(shouldSave)) {
      c.outro("Cancelado");
      process.exit(0);
    }

    if (shouldSave) {
      const filePath = await c.text({
        message: "Ruta del archivo",
        placeholder: `./summary.${format}`,
      });

      if (c.isCancel(filePath)) {
        c.outro("Cancelado");
        process.exit(0);
      }

      await saveFile(result.summary, filePath);
      c.outro(`Guardado en ${filePath}`);
    }
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exitCode = err.exitCode ?? 1;
});
