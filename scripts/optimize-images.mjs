import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const ASSETS = path.join(ROOT, 'assets');
const ARCHIVE_ASSETS = path.join(ROOT, '_local_archive', 'assets');
const CERTS_DIR = path.join(ASSETS, 'certificates');
const RAW_CERTS_CANDIDATES = [
  path.join(ROOT, 'raw-certificates'),
  path.join(ROOT, '_local_archive', 'raw-certificates'),
  CERTS_DIR,
];
const SCRATCH = 'C:\\Users\\Acer\\.gemini\\antigravity\\brain\\5478d572-fac2-4ac8-b4df-11490f444c1f\\scratch';

const CERT_SLUGS = [
  'ihg-academy-front-office-2025',
  'lsp-dmi-competency-perhotelan-2026',
  'lsp-dmi-daftar-kompetensi-2026',
  'osp-2024-juara-harapan-1-english',
  'english-practice-tourism-site-2023',
  'fire-safety-damkar-badung-2023',
  'juara-1-cerpen-bulan-bahasa-bali-2024',
  'halo-penulis-dia-sahabatku-2024',
  'gsmb-nyalanesia-writing-2022',
];

async function resolveSourceAsset(filename) {
  const archived = path.join(ARCHIVE_ASSETS, filename);
  try {
    await fs.access(archived);
    return archived;
  } catch {}
  return path.join(ASSETS, filename);
}

async function resolveRawCert(slug) {
  const exts = ['.jpg', '.jpeg', '.png'];
  for (const dir of RAW_CERTS_CANDIDATES) {
    for (const ext of exts) {
      const candidate = path.join(dir, `${slug}${ext}`);
      try {
        await fs.access(candidate);
        return candidate;
      } catch {}
    }
  }
  return null;
}

function cleanCutoutBuffer(data, width, height) {
  const pxCount = width * height;
  const origAlpha = new Uint8Array(pxCount);
  const newData = new Uint8ClampedArray(data);

  for (let i = 0; i < pxCount; i++) {
    origAlpha[i] = data[i * 4 + 3];
  }

  const near1 = new Uint8Array(pxCount);
  const near2 = new Uint8Array(pxCount);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = y * width + x;
      if (origAlpha[idx] < 16) continue;
      let d1 = false;
      let d2 = false;
      for (let dy = -2; dy <= 2; dy++) {
        const ny = y + dy;
        if (ny < 0 || ny >= height) {
          if (Math.abs(dy) <= 1) d1 = true;
          d2 = true;
          continue;
        }
        for (let dx = -2; dx <= 2; dx++) {
          const nx = x + dx;
          if (nx < 0 || nx >= width) {
            if (Math.abs(dx) <= 1 && Math.abs(dy) <= 1) d1 = true;
            d2 = true;
            continue;
          }
          if (origAlpha[ny * width + nx] < 16) {
            if (Math.abs(dx) <= 1 && Math.abs(dy) <= 1) d1 = true;
            d2 = true;
          }
        }
      }
      if (d1) near1[idx] = 1;
      if (d2) near2[idx] = 1;
    }
  }

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = y * width + x;
      const o = idx * 4;
      const a = origAlpha[idx];
      if (a === 0) continue;

      const r = data[o];
      const g = data[o + 1];
      const b = data[o + 2];
      const minC = Math.min(r, g, b);
      const maxC = Math.max(r, g, b);
      const spread = maxC - minC;
      const isBrightNeutral = minC > 155 && spread < 42;
      const isVeryBrightNeutral = minC > 195 && spread < 35;

      if (near1[idx]) {
        if (a < 100) newData[o + 3] = 0;
        else if (a < 120) newData[o + 3] = Math.round(((a - 100) / 20) * 65);
        else if (a < 230 && isBrightNeutral) newData[o + 3] = Math.max(0, Math.round(a * 0.25));
        else if (isVeryBrightNeutral) newData[o + 3] = Math.round(a * 0.45);
      } else if (near2[idx]) {
        if (a < 64) newData[o + 3] = 0;
        else if (a < 200 && isBrightNeutral) newData[o + 3] = Math.round(a * 0.55);
        else if (isVeryBrightNeutral) newData[o + 3] = Math.round(a * 0.65);
      }
    }
  }

  const isCleanOpaque = new Uint8Array(pxCount);
  for (let i = 0; i < pxCount; i++) {
    if (newData[i * 4 + 3] >= 245 && !near1[i]) isCleanOpaque[i] = 1;
  }

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = y * width + x;
      const o = idx * 4;
      const a = newData[o + 3];
      if (a === 0 || (a >= 245 && !near1[idx])) continue;

      let sumR = 0;
      let sumG = 0;
      let sumB = 0;
      let weightSum = 0;

      for (let dy = -3; dy <= 3; dy++) {
        const ny = y + dy;
        if (ny < 0 || ny >= height) continue;
        for (let dx = -3; dx <= 3; dx++) {
          const nx = x + dx;
          if (nx < 0 || nx >= width) continue;
          const nIdx = ny * width + nx;
          if (!isCleanOpaque[nIdx] && origAlpha[nIdx] < 245) continue;
          const dist2 = dx * dx + dy * dy;
          if (dist2 === 0 || dist2 > 9) continue;
          const w = (isCleanOpaque[nIdx] ? 2.0 : 0.7) / dist2;
          const no = nIdx * 4;
          sumR += data[no] * w;
          sumG += data[no + 1] * w;
          sumB += data[no + 2] * w;
          weightSum += w;
        }
      }

      if (weightSum > 0) {
        const blend = a < 245 ? 0.92 : 0.55;
        newData[o] = Math.round(data[o] * (1 - blend) + (sumR / weightSum) * blend);
        newData[o + 1] = Math.round(data[o + 1] * (1 - blend) + (sumG / weightSum) * blend);
        newData[o + 2] = Math.round(data[o + 2] * (1 - blend) + (sumB / weightSum) * blend);
      }
    }
  }

  return Buffer.from(newData.buffer, newData.byteOffset, newData.byteLength);
}

function measureBBox(data, width, height, alphaThreshold = 24) {
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;
  let weightedX = 0;
  let headWeight = 0;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const a = data[(y * width + x) * 4 + 3];
      if (a >= alphaThreshold) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  const subjectH = Math.max(1, maxY - minY + 1);
  const headBottom = minY + Math.round(subjectH * 0.28);
  for (let y = minY; y <= Math.min(height - 1, headBottom); y++) {
    for (let x = minX; x <= maxX; x++) {
      const a = data[(y * width + x) * 4 + 3];
      if (a >= alphaThreshold) {
        weightedX += x * a;
        headWeight += a;
      }
    }
  }
  const centerX = headWeight > 0 ? Math.round(weightedX / headWeight) : Math.round((minX + maxX) / 2);
  return { minX, minY, maxX, maxY, width: maxX - minX + 1, height: subjectH, centerX };
}

async function processHeroPortrait() {
  const inPath = await resolveSourceAsset('spotlight-portrait.png');
  const outPath = path.join(ASSETS, 'spotlight-portrait.webp');
  const { data, info } = await sharp(inPath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const cleaned = cleanCutoutBuffer(data, info.width, info.height);
  const bbox = measureBBox(cleaned, info.width, info.height, 24);
  const cropH = Math.min(info.height, Math.round(bbox.height * 0.72));
  const top = Math.max(0, bbox.minY - Math.round(cropH * 0.035));
  const height = Math.min(info.height - top, cropH);
  const width = Math.min(info.width, Math.round(height * 0.75));
  const left = Math.max(0, Math.min(info.width - width, Math.round(bbox.centerX - width / 2)));

  let pipeline = sharp(cleaned, { raw: { width: info.width, height: info.height, channels: 4 } })
    .extract({ left, top, width, height });

  const desiredW = Math.round(height * 0.75);
  if (width < desiredW) {
    const padLeft = Math.floor((desiredW - width) / 2);
    pipeline = pipeline.extend({
      left: padLeft,
      right: desiredW - width - padLeft,
      top: 0,
      bottom: 0,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    });
  }

  await pipeline
    .resize(510, 680, { fit: 'cover', position: 'north' })
    .webp({ quality: 88, alphaQuality: 96, effort: 5 })
    .toFile(outPath);

  console.log(`[hero] ${path.relative(ROOT, inPath)} -> spotlight-portrait.webp (510x680)`);
}

async function convertStandardWebp(filename, quality = 84, alphaQuality = 92) {
  const inPath = await resolveSourceAsset(filename);
  const outName = filename.replace(/\.png$/i, '.webp');
  const outPath = path.join(ASSETS, outName);
  await sharp(inPath).webp({ quality, alphaQuality, effort: 5 }).toFile(outPath);
  const stat = await fs.stat(outPath);
  console.log(`[webp] ${outName} (${(stat.size / 1024).toFixed(1)}KB)`);
}

async function generateBrandIcons() {
  const svg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
    <rect x="20" y="20" width="472" height="472" rx="76" fill="#f3f1ec" stroke="#141311" stroke-width="24"/>
    <path d="M256 108L378 394H324.5L298.8 327.6H213.2L187.5 394H134L256 108ZM256 193.5L229.2 278.4H282.8L256 193.5Z" fill="#983b20"/>
    <line x1="168" y1="422" x2="344" y2="422" stroke="#141311" stroke-width="10" stroke-linecap="round" opacity="0.22"/>
  </svg>`);

  for (const size of [192, 512]) {
    const outPath = path.join(ASSETS, `icon-${size}.png`);
    await sharp(svg).resize(size, size).png({ compressionLevel: 9 }).toFile(outPath);
    const stat = await fs.stat(outPath);
    console.log(`[icon] icon-${size}.png (${size}x${size}, ${(stat.size / 1024).toFixed(1)}KB)`);
  }
}

async function processCertificates() {
  await fs.mkdir(CERTS_DIR, { recursive: true });
  await fs.mkdir(SCRATCH, { recursive: true });

  for (const slug of CERT_SLUGS) {
    const rawPath = await resolveRawCert(slug);
    if (!rawPath) {
      throw new Error(`Missing raw certificate image for slug: ${slug}`);
    }

    const fullOut = path.join(CERTS_DIR, `${slug}.webp`);
    const thumbOut = path.join(CERTS_DIR, `${slug}-thumb.webp`);

    const fullMeta = await sharp(rawPath)
      .rotate()
      .resize({ width: 1400, withoutEnlargement: true })
      .webp({ quality: 84, effort: 5 })
      .toFile(fullOut);

    const thumbMeta = await sharp(rawPath)
      .rotate()
      .resize({ width: 640, height: 480, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82, effort: 5 })
      .toFile(thumbOut);

    console.log(
      `[cert] ${slug}: full=${fullMeta.width}x${fullMeta.height} (${(fullMeta.size / 1024).toFixed(1)}KB) | ` +
        `thumb=${thumbMeta.width}x${thumbMeta.height} (${(thumbMeta.size / 1024).toFixed(1)}KB)`
    );
  }
}

async function main() {
  await generateBrandIcons();
  await processHeroPortrait();

  for (const f of [
    'demo-pasraman-1.png',
    'demo-pasraman-2.png',
    'demo-pasraman-3.png',
    'demo-pasraman-4.png',
    'demo-sitwithme-1.png',
    'demo-sitwithme-2.png',
    'demo-sitwithme-3.png',
    'demo-sitwithme-4.png',
    'demo-sitwithme-5.png',
  ]) {
    await convertStandardWebp(f, 84, 92);
  }

  for (const f of ['logo-pasraman.png', 'logo-sitwithme.png', 'logo-naura.png']) {
    await convertStandardWebp(f, 90, 95);
  }

  await processCertificates();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
