import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

const version = 'v1.1.1';
const repoRoot = process.cwd();
const releaseRoot = path.join(repoRoot, 'mushaf/hafs-kfqc/v1');
const siteRoot = path.join(repoRoot, 'site');
const manifest = JSON.parse(await fs.readFile(path.join(releaseRoot, 'manifest.json'), 'utf8'));
const files = manifest.files;
const sourceBase = `https://cdn.quran.ws/svg/pages/${version}/hafs-kfqc`;

await fs.rm(siteRoot, { recursive: true, force: true });
await fs.mkdir(siteRoot, { recursive: true });
const jobs = [...files];
let next = 0;
let downloadedBytes = 0;
async function worker() {
  while (next < jobs.length) {
    const file = jobs[next++];
    const response = await fetch(`${sourceBase}/${file.path}`);
    if (!response.ok) throw new Error(`${file.path}: HTTP ${response.status}`);
    const bytes = Buffer.from(await response.arrayBuffer());
    const digest = crypto.createHash('sha256').update(bytes).digest('hex');
    if (bytes.length !== file.bytes || digest !== file.sha256) {
      throw new Error(`${file.path}: pinned release integrity check failed`);
    }
    const target = path.join(siteRoot, 'mushaf/hafs-kfqc/v1', file.path);
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.writeFile(target, bytes);
    downloadedBytes += bytes.length;
  }
}

await Promise.all(Array.from({ length: 12 }, worker));
if (files.length !== 1208 || manifest.pageCount !== 604 || manifest.ayahCount !== 6236) {
  throw new Error('Unexpected pinned Mushaf manifest counts');
}
for (const source of [
  'mushaf/hafs-kfqc/v1/manifest.json',
  'mushaf/hafs-kfqc/v1/page-index.json',
  'licenses/QURAN-WS-LICENSE-v1.1.1.txt',
  'licenses/QURAN-WS-NOTICE-v1.1.1.md',
  'licenses/UPSTREAM-FORMAT-v1.1.1.md',
]) {
  const target = path.join(siteRoot, source);
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.copyFile(path.join(repoRoot, source), target);
}
await fs.copyFile(path.join(repoRoot, 'README.md'), path.join(siteRoot, 'README.md'));
await fs.writeFile(path.join(siteRoot, '.nojekyll'), '');
const deployedBytes = downloadedBytes + (await fs.stat(path.join(siteRoot, 'mushaf/hafs-kfqc/v1/manifest.json'))).size
  + (await fs.stat(path.join(siteRoot, 'mushaf/hafs-kfqc/v1/page-index.json'))).size;
console.log(JSON.stringify({
  release: version,
  svgPages: 604,
  coordinatePages: 604,
  ayahPolygons: 6236,
  verifiedAssetFiles: files.length,
  assetsBytes: downloadedBytes,
  deployedBytes,
  pageBase: '/mushaf/hafs-kfqc/v1/',
}));
