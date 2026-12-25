import { copyFile, readFile, stat } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'src', 'client.js');
const output = path.join(root, 'client.js');

for (const file of ['index.js', 'src/bridge.js', 'src/client.js']) {
  const result = spawnSync(process.execPath, ['--check', path.join(root, file)], { encoding: 'utf8' });
  if (result.status !== 0) {
    process.stderr.write(result.stderr || result.stdout);
    process.exit(result.status || 1);
  }
}

const manifest = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
if (manifest.name !== '@dsh-local/view-71f7db8a-23bc-4a29-b6b8-41209df6786b') {
  throw new Error('Unexpected reserved package name');
}
if (manifest.dsh?.bundle?.patch !== './cordis.patch.yml') {
  throw new Error('Unexpected bundle patch path');
}
if ((await stat(source)).size === 0) throw new Error('Client source is empty');
await copyFile(source, output);
console.log(`Built ${path.relative(root, output)}`);
