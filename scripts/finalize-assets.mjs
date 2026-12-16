import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import zlib from 'node:zlib';

const root = process.cwd();
const base = path.join(root, 'mushaf/hafs-kfqc/v1');
const manifest = JSON.parse(await fs.readFile(path.join(base, 'manifest.json'), 'utf8'));
const digest = (bytes) => crypto.createHash('sha256').update(bytes).digest('hex');
if (manifest.version !== 'v1.1.1' || manifest.pageCount !== 604 || manifest.ayahCount !== 6236 || manifest.files.length !== 1208) {
  throw new Error('Unexpected pinned Mushaf manifest');
}

for (const file of manifest.files) {
  const finalPath = path.join(base, file.path);
  const isSvg = file.path.endsWith('.svg');
  const transportPath = `${finalPath}.br.b64`;
  let bytes;
  if (isSvg && !(await fs.access(finalPath).then(() => true, () => false))) {
    const encoded = await fs.readFile(transportPath, 'utf8');
    bytes = zlib.brotliDecompressSync(Buffer.from(encoded.trim(), 'base64'));
    await fs.writeFile(finalPath, bytes);
    await fs.unlink(transportPath);
  } else {
    bytes = await fs.readFile(finalPath);
  }
  if (bytes.length !== file.bytes || digest(bytes) !== file.sha256) {
    throw new Error(`Committed asset integrity check failed: ${file.path}`);
  }
}

for (const extension of ['svg', 'json']) {
  const directory = path.join(base, extension);
  const entries = (await fs.readdir(directory)).filter((name) => name.endsWith(`.${extension}`));
  if (entries.length !== 604) throw new Error(`Expected 604 ${extension} files, got ${entries.length}`);
}

const site = path.join(root, 'site');
await fs.rm(site, { recursive: true, force: true });
await fs.mkdir(site, { recursive: true });
for (const item of ['mushaf', 'licenses', 'README.md', '.nojekyll']) {
  await fs.cp(path.join(root, item), path.join(site, item), { recursive: true });
}
const size = manifest.files.reduce((sum, file) => sum + file.bytes, 0);
console.log(JSON.stringify({ release: manifest.version, svgPages: 604, coordinatePages: 604, ayahs: 6236, verifiedFiles: 1208, publishedAssetBytes: size }));
