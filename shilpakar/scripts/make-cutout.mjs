import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const IMAGES_DIR = path.join(process.cwd(), 'public', 'images');
const CANDIDATE_INPUTS = ['manjushri.png', 'manjushri.jpg', 'manjushri.jpeg'];
const OUTPUT_PATH = path.join(IMAGES_DIR, 'manjushri-cutout.webp');

function findInputImage() {
  for (const filename of CANDIDATE_INPUTS) {
    const fullPath = path.join(IMAGES_DIR, filename);
    if (fs.existsSync(fullPath)) {
      return fullPath;
    }
  }
  return null;
}

function isNearWhite(data, idx) {
  const o = idx * 4;
  const r = data[o];
  const g = data[o + 1];
  const b = data[o + 2];
  const a = data[o + 3];

  if (a < 16) return true;
  const minC = Math.min(r, g, b);
  const maxC = Math.max(r, g, b);
  return minC >= 238 && maxC - minC <= 18;
}

function isPureWhite(data, idx) {
  const o = idx * 4;
  const minC = Math.min(data[o], data[o + 1], data[o + 2]);
  const maxC = Math.max(data[o], data[o + 1], data[o + 2]);
  return minC >= 250 && maxC - minC <= 8;
}

async function run() {
  const inputPath = findInputImage();
  if (!inputPath) {
    console.error(
      'No source photo found. Place public/images/manjushri.png (or .jpg) and retry.',
    );
    process.exit(1);
  }

  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height } = info;
  const total = width * height;
  const visited = new Uint8Array(total);
  const isBg = new Uint8Array(total);
  const queue = new Int32Array(total);

  // 1. Connected-component flood-fill on near-white low-chroma background & enclosed loops
  for (let start = 0; start < total; start++) {
    if (visited[start] || !isNearWhite(data, start)) continue;

    let head = 0;
    let tail = 0;
    let touchesBorder = false;
    let pureWhiteCount = 0;

    queue[tail++] = start;
    visited[start] = 1;

    while (head < tail) {
      const idx = queue[head++];
      const x = idx % width;
      const y = (idx - x) / width;

      if (x === 0 || y === 0 || x === width - 1 || y === height - 1) {
        touchesBorder = true;
      }
      if (isPureWhite(data, idx)) {
        pureWhiteCount++;
      }

      if (x > 0) {
        const left = idx - 1;
        if (!visited[left] && isNearWhite(data, left)) {
          visited[left] = 1;
          queue[tail++] = left;
        }
      }
      if (x < width - 1) {
        const right = idx + 1;
        if (!visited[right] && isNearWhite(data, right)) {
          visited[right] = 1;
          queue[tail++] = right;
        }
      }
      if (y > 0) {
        const up = idx - width;
        if (!visited[up] && isNearWhite(data, up)) {
          visited[up] = 1;
          queue[tail++] = up;
        }
      }
      if (y < height - 1) {
        const down = idx + width;
        if (!visited[down] && isNearWhite(data, down)) {
          visited[down] = 1;
          queue[tail++] = down;
        }
      }
    }

    // Remove outer background and enclosed white cutouts inside arms/halo
    if (touchesBorder || tail >= 20 || pureWhiteCount >= 4) {
      for (let i = 0; i < tail; i++) {
        const p = queue[i];
        isBg[p] = 1;
        data[p * 4 + 3] = 0;
      }
    }
  }

  // 2. Soft anti-aliased edge fringe cleanup to prevent white halos
  const fringeMask = new Uint8Array(total);
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const idx = y * width + x;
      if (isBg[idx]) continue;

      const hasBgNeighbor =
        isBg[idx - 1] ||
        isBg[idx + 1] ||
        isBg[idx - width] ||
        isBg[idx + width] ||
        isBg[idx - width - 1] ||
        isBg[idx - width + 1] ||
        isBg[idx + width - 1] ||
        isBg[idx + width + 1];

      if (hasBgNeighbor) {
        fringeMask[idx] = 1;
      }
    }
  }

  for (let idx = 0; idx < total; idx++) {
    if (!fringeMask[idx]) continue;
    const o = idx * 4;
    const r = data[o];
    const g = data[o + 1];
    const b = data[o + 2];
    const minC = Math.min(r, g, b);
    const maxC = Math.max(r, g, b);
    const chroma = maxC - minC;

    if (minC >= 190 && chroma <= 34) {
      const fade = Math.min(1, Math.max(0, (minC - 190) / 56));
      const newAlpha = Math.max(0, Math.min(255, Math.round((1 - fade) * 255)));
      data[o + 3] = newAlpha;

      // Gently un-premultiply white halo from edge pixels
      if (newAlpha > 0) {
        const aNorm = newAlpha / 255;
        data[o] = Math.max(0, Math.min(255, Math.round((r - 255 * (1 - aNorm)) / aNorm)));
        data[o + 1] = Math.max(0, Math.min(255, Math.round((g - 255 * (1 - aNorm)) / aNorm)));
        data[o + 2] = Math.max(0, Math.min(255, Math.round((b - 255 * (1 - aNorm)) / aNorm)));
      }
    }
  }

  await sharp(data, { raw: { width, height, channels: 4 } })
    .webp({ quality: 92, alphaQuality: 100 })
    .toFile(OUTPUT_PATH);

  console.log(`Created transparent cut-out: ${path.relative(process.cwd(), OUTPUT_PATH)}`);
  console.log(`Original untouched: ${path.relative(process.cwd(), inputPath)}`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
