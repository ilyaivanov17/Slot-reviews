import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const lock = JSON.parse(readFileSync('package-lock.json', 'utf8'));
if (lock.lockfileVersion !== 3 || !lock.packages || !lock.packages['']) {
  throw new Error('Expected an npm lockfile v3 with root package metadata.');
}

const entries = Object.entries(lock.packages);
const chunkSize = 40;
const directory = 'public/__lockfile-export';
mkdirSync(directory, { recursive: true });

const chunks = [];
for (let offset = 0; offset < entries.length; offset += chunkSize) {
  const index = chunks.length;
  const name = 'chunk-' + String(index).padStart(3, '0') + '.json';
  const subset = Object.fromEntries(entries.slice(offset, offset + chunkSize));
  writeFileSync(directory + '/' + name, JSON.stringify(subset));
  chunks.push(name);
}

const manifest = {
  name: lock.name,
  version: lock.version,
  lockfileVersion: lock.lockfileVersion,
  requires: lock.requires,
  packageCount: entries.length,
  chunks,
  buildInstallStrategy: 'npm ci'
};
writeFileSync(directory + '/manifest.json', JSON.stringify(manifest));
console.log('Exported ' + entries.length + ' lockfile package entries in ' + chunks.length + ' chunks.');
