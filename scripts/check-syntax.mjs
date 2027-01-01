import fs from 'node:fs';
import path from 'node:path';
import * as ts from 'typescript';

const files = [];
function collect(directory) {
  for (const name of fs.readdirSync(directory)) {
    const file = path.join(directory, name);
    const stat = fs.statSync(file);
    if (stat.isDirectory()) collect(file);
    else if (/\.(tsx?|mts|cts)$/.test(file) && !file.endsWith('.d.ts')) files.push(file);
  }
}
collect('src');
files.push('vite.config.ts');
let failed = false;
for (const file of files) {
  const source = fs.readFileSync(file, 'utf8');
  const result = ts.transpileModule(source, {
    fileName: file,
    reportDiagnostics: true,
    compilerOptions: { jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext }
  });
  const errors = (result.diagnostics ?? []).filter((d) => d.category === ts.DiagnosticCategory.Error);
  if (errors.length) {
    failed = true;
    for (const error of errors) {
      const at = error.file?.getLineAndCharacterOfPosition(error.start ?? 0);
      console.error(`${file}${at ? `:${at.line + 1}:${at.character + 1}` : ''} ${ts.flattenDiagnosticMessageText(error.messageText, ' ')}`);
    }
  }
}
if (failed) process.exit(1);
console.log(`OK — syntaxe TypeScript/TSX validée pour ${files.length} fichiers (ce contrôle ne remplace pas le typage ni le build).`);
