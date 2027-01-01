import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import * as ts from 'typescript';

const sourcePath = path.resolve('src/mld-engine.ts');
const source = await fs.readFile(sourcePath, 'utf8');
const compiled = ts.transpileModule(source, {
  fileName: sourcePath,
  reportDiagnostics: true,
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext }
});
const errors = (compiled.diagnostics ?? []).filter((d) => d.category === ts.DiagnosticCategory.Error);
assert.equal(errors.length, 0, errors.map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n')).join('\n'));

const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'meristudio-mld-'));
const modulePath = path.join(tempDir, 'mld-engine.mjs');
await fs.writeFile(modulePath, compiled.outputText, 'utf8');
const { exercises, generate } = await import(pathToFileURL(modulePath).href);
const get = (id) => {
  const exercise = exercises.find((item) => item.id === id);
  assert.ok(exercise, `Exercice introuvable : ${id}`);
  return exercise;
};

const passer = get('passer');
assert.match(generate(passer, 'relationnel').lines.join('\n'), /COMMANDE \(NumCde, DateCde, #RefFrs\)/);
assert.match(generate(passer, 'codasyl').lines.join('\n'), /FOURNISSEUR \(owner\) → COMMANDE \(member\)/);
assert.match(generate(passer, 'fichiers').lines.join('\n'), /COMMANDE : NumCde.*RefFrs \(référence\)/);

const fournir = get('fournir');
assert.match(generate(fournir, 'relationnel').lines.join('\n'), /FOURNIR \(#RefFrs, #CodPrd\)/);
assert.match(generate(fournir, 'codasyl').lines.join('\n'), /Record FOURNIR/);

const contenir = get('contenir');
assert.match(generate(contenir, 'relationnel').lines.join('\n'), /CONTENIR \(#NumCde, #CodPrd, Quantite\)/);
assert.match(generate(contenir, 'codasyl').lines.join('\n'), /propriétés : Quantite/);

const participer = get('participer');
assert.match(generate(participer, 'relationnel').lines.join('\n'), /PARTICIPER \(#IdCr, #IdJk, #IdCv, DateParticipation, Rang\)/);
assert.equal(generate(participer, 'codasyl').lines.filter((line) => line.startsWith('Set PARTICIPER_')).length, 3);

const parent = get('parent');
assert.match(generate(parent, 'relationnel').lines.join('\n'), /ETRE_PARENT \(#IdCv_Enfant, #IdCv_Parent\)/);
assert.equal(generate(parent, 'codasyl').lines.filter((line) => line.startsWith('Set ETRE_PARENT_')).length, 2);
assert.match(generate(parent, 'fichiers').lines.join('\n'), /Fichier ETRE_PARENT : IdCvEnfant \+ IdCvParent/);

assert.equal(exercises.length, 5);
console.log('OK — 5 cas validés dans les 3 formes de MLD (relationnel, CODASYL, fichiers).');
await fs.rm(tempDir, { recursive: true, force: true });
