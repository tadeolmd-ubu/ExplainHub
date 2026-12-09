import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cli = path.join(root, "src/modules/cli/index.js");

test("CLI help and non-interactive analysis", (t) => {
  const help = spawnSync(process.execPath, [cli, "--help"], { encoding: "utf8" });
  assert.equal(help.status, 0);
  assert.match(help.stdout, /Uso:|explain/);

  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), "explainhub-cli-"));
  t.after(() => fs.rmSync(fixture, { recursive: true, force: true }));
  fs.writeFileSync(path.join(fixture, "package.json"), JSON.stringify({ name: "cli-fixture" }));
  fs.mkdirSync(path.join(fixture, "src"));
  fs.writeFileSync(path.join(fixture, "src/index.js"), "export function greet() { return 'hello'; }\n");

  const result = spawnSync(process.execPath, [
    cli, "--path", fixture, "--format", "txt", "--lang", "es", "--no-ai",
  ], { encoding: "utf8", env: { ...process.env, OLLAMA_MODEL: "should-not-be-used" } });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /PROJECT OVERVIEW|Análisis completado/);

  const spaced = spawnSync(process.execPath, [
    cli, "--path", ` ${fixture} `, "--format", "txt", "--lang", "es", "--no-ai",
  ], { encoding: "utf8", env: { ...process.env, OLLAMA_MODEL: "should-not-be-used" } });
  assert.equal(spaced.status, 0, spaced.stderr);
  assert.match(spaced.stdout, /PROJECT OVERVIEW|Análisis completado/);
});
