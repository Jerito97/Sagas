// Exporta las láminas a WebP: node scripts/art/render.mjs [filtro]   (necesita Playwright instalado en el sistema)
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT ?? 'playwright');
import { drawings } from './index.mjs';

const only = process.argv[2];
const jobs = drawings().filter((d) => !only || new RegExp(only).test(d.file));
const browser = await chromium.launch();
let i = 0;
async function worker() {
  const page = await browser.newPage();
  while (i < jobs.length) {
    const { file, svg } = jobs[i++];
    // El navegador rasteriza y codifica: 640 px para la ficha y 224 px para las miniaturas.
    const [full, thumb] = await page.evaluate(async (src) => {
      const img = new Image();
      img.src = URL.createObjectURL(new Blob([src], { type: 'image/svg+xml' }));
      await img.decode();
      const c = Object.assign(document.createElement('canvas'), { width: 640, height: 640 });
      c.getContext('2d').drawImage(img, 0, 0, 640, 640);
      const s = Object.assign(document.createElement('canvas'), { width: 224, height: 224 });
      const x = s.getContext('2d');
      x.imageSmoothingQuality = 'high';
      x.drawImage(c, 0, 0, 224, 224);
      return [c.toDataURL('image/webp', 0.74), s.toDataURL('image/webp', 0.76)];
    }, svg.replace('width="400" height="400">', 'width="640" height="640">'));
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(`${file}--drawn.webp`, Buffer.from(thumb.split(',')[1], 'base64'));
    writeFileSync(`${file}--drawn--full.webp`, Buffer.from(full.split(',')[1], 'base64'));
  }
}
await Promise.all([worker(), worker(), worker(), worker()]);
await browser.close();
console.log(`${jobs.length} ilustraciones`);
