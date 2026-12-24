import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const ASSETS = path.join(ROOT, 'assets');
const OUT_PATH = path.join(ASSETS, 'og-registration-slip.png');

async function main() {
  const portraitBuf = await fs.readFile(path.join(ASSETS, 'spotlight-portrait.webp'));
  const portraitUri = `data:image/webp;base64,${portraitBuf.toString('base64')}`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&family=IBM+Plex+Mono:wght@500;600&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap" rel="stylesheet">
<style>
  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    width: 1200px;
    height: 630px;
    overflow: hidden;
    background: #f3f1ec;
    color: #141311;
    font-family: 'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif;
  }
  .canvas {
    width: 1200px;
    height: 630px;
    padding: 36px;
    background:
      radial-gradient(circle at 86% 18%, rgba(220, 228, 220, 0.72), transparent 45%),
      radial-gradient(circle at 14% 88%, rgba(232, 223, 208, 0.75), transparent 48%),
      #f3f1ec;
    display: flex;
  }
  .slip {
    flex: 1;
    background: #f9f7f2;
    border: 2.5px solid #141311;
    border-radius: 10px;
    box-shadow: 8px 8px 0 #141311;
    padding: 38px 44px;
    display: grid;
    grid-template-columns: minmax(0, 1fr) 310px;
    gap: 38px;
    align-items: stretch;
  }
  .left {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 16px;
    border-bottom: 2px solid #141311;
    font-family: 'IBM Plex Mono', Consolas, monospace;
    font-size: 15px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .topbar-label { color: #355246; }
  .topbar-code { color: #983b20; }
  .main-copy {
    padding: 20px 0 10px;
  }
  .role {
    margin: 0 0 14px;
    font-family: 'IBM Plex Mono', Consolas, monospace;
    font-size: 18px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: #983b20;
  }
  h1 {
    margin: 0;
    font-family: 'Barlow Condensed', Impact, sans-serif;
    font-size: 86px;
    font-weight: 800;
    line-height: 0.88;
    letter-spacing: -0.015em;
    text-transform: uppercase;
    color: #141311;
  }
  .ledger {
    margin-top: 26px;
    padding-top: 16px;
    border-top: 1.5px dashed rgba(20, 19, 17, 0.28);
    display: grid;
    gap: 8px;
  }
  .ledger-row {
    display: flex;
    gap: 14px;
    align-items: baseline;
    font-size: 20px;
    line-height: 1.35;
  }
  .ledger-k {
    font-family: 'IBM Plex Mono', Consolas, monospace;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.07em;
    text-transform: uppercase;
    color: #4f4941;
    width: 118px;
    flex-shrink: 0;
  }
  .ledger-v {
    font-weight: 700;
    color: #141311;
  }
  .bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 16px;
    border-top: 1.5px solid #141311;
  }
  .domain-pill {
    display: inline-flex;
    align-items: center;
    padding: 9px 18px;
    background: #141311;
    color: #f9f7f2;
    border-radius: 5px;
    font-family: 'IBM Plex Mono', Consolas, monospace;
    font-size: 17px;
    font-weight: 600;
    letter-spacing: 0.05em;
  }
  .avail {
    font-family: 'IBM Plex Mono', Consolas, monospace;
    font-size: 13.5px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: #355246;
  }
  .portrait-frame {
    position: relative;
    border: 2px solid #141311;
    border-radius: 8px;
    overflow: hidden;
    background: radial-gradient(circle at 50% 34%, #f0e8da 0%, #e0d5c2 80%);
    display: flex;
  }
  .portrait-frame::after {
    content: '';
    position: absolute;
    inset: 0;
    box-shadow: inset 0 0 26px rgba(20, 19, 17, 0.14);
    pointer-events: none;
  }
  .portrait-frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
  }
</style>
</head>
<body>
  <div class="canvas">
    <div class="slip">
      <div class="left">
        <div class="topbar">
          <span class="topbar-label">Registration Slip · Hospitality Folio</span>
          <span class="topbar-code">NO. 02-OJT</span>
        </div>

        <div class="main-copy">
          <p class="role">Front Office · Bellman &amp; Concierge</p>
          <h1>I Gede<br>Aryandita Praftian</h1>
          <div class="ledger">
            <div class="ledger-row">
              <span class="ledger-k">Training</span>
              <span class="ledger-v">Holiday Inn Resort Bali Canggu (2× 6-Mo OJT)</span>
            </div>
            <div class="ledger-row">
              <span class="ledger-k">Location</span>
              <span class="ledger-v">Badung, Bali · Languages: ID · EN · Basa Bali</span>
            </div>
          </div>
        </div>

        <div class="bottom">
          <span class="domain-pill">aryandita.cv</span>
          <span class="avail">Available Jan 2027 · DW / Full-Time</span>
        </div>
      </div>

      <div class="portrait-frame">
        <img src="${portraitUri}" alt="I Gede Aryandita Praftian">
      </div>
    </div>
  </div>
</body>
</html>`;

  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    const ctx = await browser.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    await page.setContent(html, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(200);
    await page.screenshot({ path: OUT_PATH, fullPage: false });
    await ctx.close();
  } finally {
    await browser.close();
  }

  const meta = await sharp(OUT_PATH).metadata();
  const stat = await fs.stat(OUT_PATH);
  console.log(`[og] ${path.relative(ROOT, OUT_PATH)} -> ${meta.width}x${meta.height} (${(stat.size / 1024).toFixed(1)}KB)`);
  if (meta.width !== 1200 || meta.height !== 630) {
    throw new Error(`Expected 1200x630 OG image, got ${meta.width}x${meta.height}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
