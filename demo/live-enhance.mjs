import fs from "node:fs/promises";
import path from "node:path";
import { AiEnhancer } from "../src/modules/ai-enhancer/index.js";

const input = process.argv[2];
if (!input) {
  console.error("Uso: OLLAMA_MODEL=explainhub-docs-v2 node demo/live-enhance.mjs <archivo.md>");
  process.exit(1);
}

const filePath = path.resolve(input);
let text;
try {
  text = await fs.readFile(filePath, "utf8");
} catch (error) {
  console.error(`No se pudo leer ${filePath}: ${error.message}`);
  process.exit(1);
}

const enhancer = new AiEnhancer();
if (!enhancer.model) {
  console.error("OLLAMA_MODEL no está definido. Ejemplo:");
  console.error("  OLLAMA_MODEL=explainhub-docs-v2 node demo/live-enhance.mjs demo/sample/raw-readme.md");
  process.exit(1);
}

console.error(`Modelo: ${enhancer.model}`);
console.error("Enviando una sola llamada de mejora. Puede tardar alrededor de 2 minutos.");
const output = await enhancer.enhanceMarkdown(text, "es");
process.stdout.write(output.endsWith("\n") ? output : `${output}\n`);
