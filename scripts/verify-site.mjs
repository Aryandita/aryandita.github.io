import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SCRATCH = 'C:\\Users\\Acer\\.gemini\\antigravity\\brain\\5478d572-fac2-4ac8-b4df-11490f444c1f\\scratch';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.mp3': 'audio/mpeg',
  '.ttf': 'font/ttf',
  '.woff2': 'font/woff2',
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer(async (req, res) => {
      try {
        const urlObj = new URL(req.url || '/', 'http://127.0.0.1');
        let pathname = decodeURIComponent(urlObj.pathname);
        if (pathname === '/pasraman-aksara-bali' || pathname === '/pasraman-aksara-bali/') {
          res.writeHead(302, { Location: 'https://aryandita.cv/pasraman-aksara-bali/' });
          res.end();
          return;
        }
        if (pathname === '/') pathname = '/index.html';
        const filePath = path.resolve(ROOT, '.' + pathname);
        if (!filePath.startsWith(ROOT)) {
          res.writeHead(403);
          res.end('Forbidden');
          return;
        }
        let stat = await fs.stat(filePath).catch(() => null);
        let finalPath = filePath;
        if (stat && stat.isDirectory()) {
          finalPath = path.join(filePath, 'index.html');
          stat = await fs.stat(finalPath).catch(() => null);
        }
        if (!stat || !stat.isFile()) {
          res.writeHead(404);
          res.end('Not Found');
          return;
        }
        const ext = path.extname(finalPath).toLowerCase();
        const data = await fs.readFile(finalPath);
        res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
        res.end(data);
      } catch (err) {
        res.writeHead(500);
        res.end(String(err));
      }
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function waitAllImages(page) {
  await page.evaluate(async () => {
    const imgs = Array.from(document.querySelectorAll('img'));
    await Promise.all(
      imgs.map((img) => {
        if (img.loading === 'lazy') img.loading = 'eager';
        if (img.complete) return Promise.resolve();
        return new Promise((res) => {
          img.addEventListener('load', res, { once: true });
          img.addEventListener('error', res, { once: true });
          setTimeout(res, 5000);
        });
      })
    );
  });
  return page.evaluate(() =>
    Array.from(document.querySelectorAll('img'))
      .filter((img) => {
        const s = img.getAttribute('src') || '';
        return s !== '' && (!img.complete || img.naturalWidth === 0);
      })
      .map((img) => img.getAttribute('src'))
  );
}

const EXPECTED_CERT_FILES = [
  'ihg-academy-front-office-2025.webp',
  'lsp-dmi-competency-perhotelan-2026.webp',
  'lsp-dmi-daftar-kompetensi-2026.webp',
  'osp-2024-juara-harapan-1-english.webp',
  'english-practice-tourism-site-2023.webp',
  'fire-safety-damkar-badung-2023.webp',
  'juara-1-cerpen-bulan-bahasa-bali-2024.webp',
  'halo-penulis-dia-sahabatku-2024.webp',
  'gsmb-nyalanesia-writing-2022.webp',
];

async function main() {
  await fs.mkdir(SCRATCH, { recursive: true });
  const { server, baseUrl } = await startServer();
  const browser = await chromium.launch({ channel: 'chrome', headless: true });

  const failures = [];
  const logOk = (msg) => console.log(`PASS: ${msg}`);
  const check = (cond, msg) => {
    if (cond) logOk(msg);
    else {
      console.error(`FAIL: ${msg}`);
      failures.push(msg);
    }
  };

  try {
    // 1. Desktop (1440x900) Light Mode
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: 'light' });
    const page = await context.newPage();

    const consoleErrors = [];
    const pageErrors = [];
    const bannedCdnRequests = [];
    const lenisCssRequests = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => pageErrors.push(String(err)));
    page.on('request', (req) => {
      if (/gsap|ScrollTrigger|SplitText|cdn\.jsdelivr\.net\/npm\/motion/i.test(req.url())) {
        bannedCdnRequests.push(req.url());
      }
      if (/lenis\.css/i.test(req.url())) {
        lenisCssRequests.push(req.url());
      }
    });

    await page.goto(baseUrl, { waitUntil: 'domcontentloaded' });

    // Preloader check (pre-paint curtain — checked immediately before async fonts settle)
    const curtainVisible = await page.locator('#intro-curtain').isVisible();
    check(curtainVisible, 'Desktop preloader visible immediately via pre-paint script');
    if (curtainVisible) {
      const spacing = await page.evaluate(() => {
        const b = document.querySelector('.intro-balinese')?.getBoundingClientRect();
        const l = document.querySelector('.intro-latin')?.getBoundingClientRect();
        return b && l ? { gap: l.top - b.bottom } : null;
      });
      check(spacing && spacing.gap >= 12, `Desktop preloader vertical gap >= 12px (got ${spacing?.gap?.toFixed(1)}px)`);
      await page.locator('#intro-curtain').click({ timeout: 2000 }).catch(() => {});
      await page.locator('#intro-curtain').waitFor({ state: 'hidden', timeout: 3000 });
    }
    await page.evaluate(() => document.fonts.ready);

    // Performance & head hygiene checks (no document.write, hero preload, no ttf preload, <=1 render-blocking CSS)
    const htmlSource = await fs.readFile(path.join(ROOT, 'index.html'), 'utf8');
    check(!/document\.write\s*\(/i.test(htmlSource), 'index.html contains no document.write()');
    const headChecks = await page.evaluate(() => {
      const heroPreload = document.querySelector('link[rel="preload"][as="image"][href="./assets/spotlight-portrait.webp"][fetchpriority="high"]');
      const ttfPreload = document.querySelector('link[rel="preload"][href*="NotoSansBalinese"]');
      const blocking = performance.getEntriesByType('resource')
        .filter((r) => r.renderBlockingStatus === 'blocking')
        .map((r) => r.name);
      return {
        hasHeroPreload: Boolean(heroPreload),
        hasTtfPreload: Boolean(ttfPreload),
        blockingCount: blocking.length,
        blocking,
      };
    });
    check(headChecks.hasHeroPreload && !headChecks.hasTtfPreload, `Hero WebP preloaded with fetchpriority=high and Balinese TTF not preloaded (${JSON.stringify(headChecks)})`);
    check(headChecks.blockingCount === 1 && /css\/styles\.css/.test(headChecks.blocking[0] || ''), `Exactly 1 render-blocking stylesheet (local css/styles.css): ${JSON.stringify(headChecks.blocking)}`);
    await page.waitForLoadState('networkidle');
    check(!(await page.locator('#intro-curtain').isVisible()), 'Desktop preloader dismissed cleanly');

    // Capture certificate loading="lazy" attributes before waitAllImages() forces eager loading
    const initialCertLoading = await page.evaluate(() =>
      Array.from(document.querySelectorAll('#certificates-grid .cert-card img')).map((i) => i.getAttribute('loading'))
    );

    // Header spacing check at 1440px (WITA must NOT collide with /ABOUT)
    const headerGap = await page.evaluate(() => {
      const st = document.querySelector('#header-status');
      const nav = document.querySelector('.nav-desktop');
      const btn = document.querySelector('#header-cv-btn');
      const h = document.querySelector('.header-inner');
      if (!nav || !btn || !h) return { ok: false };
      const stHidden = !st || getComputedStyle(st).display === 'none';
      const gap = stHidden ? 999 : Math.round(nav.getBoundingClientRect().left - st.getBoundingClientRect().right);
      const fitsRight = btn.getBoundingClientRect().right <= h.getBoundingClientRect().right + 2;
      return { ok: gap >= 16 && fitsRight, gap, stHidden, fitsRight };
    });
    check(headerGap.ok, `Desktop 1440px header spacing clean (${JSON.stringify(headerGap)})`);

    // Hero name check ("I Gede" prefix intentionally removed for international clarity)
    const heroName = (await page.locator('.hero-name').innerText()).replace(/\s+/g, ' ').trim().toUpperCase();
    check(heroName === 'ARYANDITA PRAFTIAN' && !heroName.includes('I GEDE'), `Hero H1 displays "ARYANDITA PRAFTIAN" cleanly without prefix (got "${heroName}")`);
    await page.screenshot({ path: path.join(SCRATCH, 'hero-no-prefix-desktop.png') });

    // Default hobby tab matches first tab
    const firstTabId = await page.locator('#hobby-tabs .hobby-tab').first().getAttribute('data-hobby-tab');
    const firstTabSelected = await page.locator('#hobby-tabs .hobby-tab').first().getAttribute('aria-selected');
    check(firstTabId === 'pasraman' && firstTabSelected === 'true', `First hobby tab ("${firstTabId}") is active by default`);

    // Dual-Mode CV Modal checks + desktop photo right-alignment check
    await page.locator('#header-cv-btn').click();
    await page.waitForTimeout(260);
    check(await page.locator('#cv-modal[open]').isVisible(), 'Header RESUME / CV opens #cv-modal');
    check(await page.locator('#cv-sheet .cv-avatar').isVisible(), 'Hospitality CV tab displays portrait photo');
    const cvHeaderLayout = await page.evaluate(() => {
      const main = document.querySelector('#cv-sheet .cv-header-main')?.getBoundingClientRect();
      const avatar = document.querySelector('#cv-sheet .cv-avatar')?.getBoundingClientRect();
      const contact = document.querySelector('#cv-sheet .cv-contact-line')?.getBoundingClientRect();
      const contactEl = document.querySelector('#cv-sheet .cv-contact-line');
      if (!main || !avatar || !contact || !contactEl) return { ok: false };
      const sideBySide = avatar.left >= main.right - 2 && avatar.top < contact.bottom;
      const noEllipsis = contactEl.scrollWidth <= contactEl.clientWidth + 1 && /LinkedIn\s*↗/.test(contactEl.textContent || '');
      return { ok: sideBySide && noEllipsis, sideBySide, noEllipsis, avatarLeft: Math.round(avatar.left), mainRight: Math.round(main.right), contactScrollW: Math.round(contactEl.scrollWidth), contactClientW: Math.round(contactEl.clientWidth), w: Math.round(avatar.width), h: Math.round(avatar.height) };
    });
    check(cvHeaderLayout.ok, `CV modal Hospitality photo right-aligned & LinkedIn contact line unclipped (${JSON.stringify(cvHeaderLayout)})`);
    await page.screenshot({ path: path.join(SCRATCH, 'cv-modal-hospitality-finish.png') });
    check(!/SMP Negeri 3 Mengwi/i.test(await page.locator('#cv-sheet').innerText()), 'Hospitality CV omits SMP');
    check((await page.locator('#cv-download-link').getAttribute('href')) === './assets/CV-I-Gede-Aryandita-Praftian.pdf', 'EN Hospitality CV links to EN PDF');
    await page.locator('#cv-tab-ats').click();
    await page.waitForTimeout(120);
    check(await page.locator('#cv-sheet.is-ats').isVisible(), 'ATS tab adds .is-ats');
    check(/Availability:\s*Immediate\s*\(Jan 2027\)/i.test(await page.locator('#cv-sheet').innerText()), 'ATS CV shows Immediate availability');
    check((await page.locator('#cv-download-link').getAttribute('href')) === './assets/CV-I-Gede-Aryandita-Praftian-ATS.pdf', 'ATS CV links to ATS PDF');
    await page.locator('#cv-tab-hospitality').click();
    await page.waitForTimeout(100);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(150);
    check(!(await page.locator('#cv-modal[open]').count()), 'Escape closes #cv-modal');

    // No "SMP Negeri 3 Mengwi" anywhere on page + "Dia Sahabatku" consistency in #highlights
    const mainTextEn = await page.locator('#main-content').innerText();
    check(!/SMP Negeri 3 Mengwi/i.test(mainTextEn), 'Main page EN omits SMP Negeri 3 Mengwi');
    const highlightsText = await page.locator('#highlights').innerText();
    check(highlightsText.includes('Dia Sahabatku') && !/Aku dan Pilihan Terbaikku/i.test(highlightsText), '#highlights references "Dia Sahabatku" consistently');
    const eduText = await page.locator('#education').innerText();
    check(eduText.includes('Dia Sahabatku') && !/SMP Negeri 3 Mengwi/i.test(eduText), '#education omits SMP and references "Dia Sahabatku"');

    // Scroll to bottom -> /contact MUST be active AND .scroll-progress must advance!
    // Reading progress bar thickness (3px) & advances on scroll
    const progressH = await page.locator('#scroll-progress').evaluate((el) => getComputedStyle(el).height);
    check(progressH === '3px', `.scroll-progress thickness is 3px (got ${progressH})`);
    const progressBefore = await page.locator('#scroll-progress').evaluate((el) => getComputedStyle(el).transform);
    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
    await page.waitForTimeout(300);
    const contactActive = await page.locator('[data-section-link="contact"]').evaluate((el) => el.classList.contains('is-active'));
    const progressAfter = await page.locator('#scroll-progress').evaluate((el) => el.style.transform);
    check(contactActive, 'Scroll-spy activates /contact at bottom of page');
    check(progressBefore !== progressAfter && progressAfter.includes('scaleX'), `Reading progress bar updates on scroll (${progressBefore} -> ${progressAfter})`);

    // Certificates (9 real WebPs, exact order, object-fit: contain, lightbox portrait test)
    await page.locator('#certificates').scrollIntoViewIfNeeded();
    await page.waitForTimeout(450);
    const certData = await page.evaluate(async (initLoading) => {
      const cards = Array.from(document.querySelectorAll('#certificates-grid .cert-card'));
      const imgs = cards.map((c) => c.querySelector('img'));
      imgs.forEach((i) => { if (i) i.loading = 'eager'; });
      await Promise.all(
        imgs.map((i) =>
          !i || i.complete
            ? Promise.resolve()
            : new Promise((r) => {
                i.addEventListener('load', r, { once: true });
                i.addEventListener('error', r, { once: true });
                setTimeout(r, 4000);
              })
        )
      );
      return cards.map((c, idx) => {
        const img = imgs[idx];
        return {
          full: c.getAttribute('data-cert-full') || '',
          loading: initLoading[idx],
          decoding: img?.getAttribute('decoding'),
          fit: img ? getComputedStyle(img).objectFit : '',
          naturalWidth: img?.naturalWidth || 0,
          naturalHeight: img?.naturalHeight || 0,
          hasAriaOverride: c.hasAttribute('aria-label'),
          ornCount: c.querySelectorAll('.cert-orn').length,
          midCount: c.querySelectorAll('.cert-mid').length,
          midSideCount: c.querySelectorAll('.cert-mid-side').length,
          allOrnsHidden: Array.from(c.querySelectorAll('.cert-orn, .cert-mid, .cert-mid-side')).every((o) => o.getAttribute('aria-hidden') === 'true'),
        };
      });
    }, initialCertLoading);

    check(certData.length === 9, `Certificates renders all 9 real certificates (got ${certData.length})`);
    check(
      EXPECTED_CERT_FILES.every((file, i) => certData[i]?.full.endsWith(file)),
      'Certificates match exact hospitality recruitment priority order'
    );
    check(
      certData.every((c) => c.loading === 'lazy' && c.decoding === 'async' && c.fit === 'contain' && c.naturalWidth > 0 && !c.hasAriaOverride),
      `All 9 certs lazy/decoded/contain/loaded with no aria-label mismatch`
    );
    check(
      certData.every((c) => c.ornCount === 4 && c.midCount === 2 && c.midSideCount === 2 && c.allOrnsHidden),
      'All 9 cert cards have complete 4-sided Candi Bentar frame (4 corners + 4 mid diamonds, all aria-hidden="true")'
    );
    check(
      certData[0]?.naturalHeight > certData[0]?.naturalWidth,
      `IHG Academy certificate is portrait (${certData[0]?.naturalWidth}x${certData[0]?.naturalHeight})`
    );
    await page.locator('#certificates').screenshot({ path: path.join(SCRATCH, 'certificates-real-desktop.png') });

    // Check unified EN CV button labels & LSP DMI non-breaking space
    const headerCvLabelEn = (await page.locator('#header-cv-btn').innerText()).trim().toUpperCase();
    const footerCvLabelEn = (await page.locator('#footer-cv-btn').innerText()).trim().toUpperCase();
    check(headerCvLabelEn === 'RESUME / CV' && footerCvLabelEn === 'RESUME / CV', `EN CV buttons unified as RESUME / CV (header="${headerCvLabelEn}", footer="${footerCvLabelEn}")`);
    const lspNbspOk = await page.evaluate(() => {
      const meta = document.querySelector('[data-i18n="certificates.meta"]')?.textContent || '';
      const issuers = Array.from(document.querySelectorAll('#certificates-grid .cert-issuer')).map((p) => p.textContent || '');
      const lspIssuer = issuers.find((t) => t.includes('DMI')) || '';
      return meta.includes('LSP\u00A0DMI') && lspIssuer.includes('LSP\u00A0DMI');
    });
    check(lspNbspOk, 'LSP DMI uses non-breaking space in certificates meta & card issuer');

    // Open portrait IHG Academy certificate in reused #lightbox-modal
    await page.locator('#certificates-grid .cert-card').first().click();
    await page.waitForFunction(() => {
      const img = document.querySelector('#lightbox-img');
      return Boolean(img && img.complete && img.naturalWidth > 0 && img.classList.contains('is-loaded'));
    }, { timeout: 5000 });
    await page.waitForTimeout(260);
    check(await page.locator('#lightbox-modal[open]').isVisible(), 'IHG Academy cert click opens #lightbox-modal');
    const lbFit = await page.evaluate(() => {
      const body = document.querySelector('.lightbox-body');
      const img = document.querySelector('#lightbox-img');
      return {
        fit: img ? getComputedStyle(img).objectFit : '',
        w: img?.naturalWidth || 0,
        h: img?.naturalHeight || 0,
        filter: img ? getComputedStyle(img).filter : '',
        opacity: img ? getComputedStyle(img).opacity : '',
        isLoaded: Boolean(img?.classList.contains('is-loaded')),
        minH: body ? parseFloat(getComputedStyle(body).minHeight) : 0,
      };
    });
    check(
      lbFit.fit === 'contain' && lbFit.h > lbFit.w && lbFit.filter === 'none' && lbFit.isLoaded && lbFit.minH >= 260,
      `Lightbox displays portrait IHG cert uncropped with smooth loaded state (${JSON.stringify(lbFit)})`
    );
    await page.screenshot({ path: path.join(SCRATCH, 'lightbox-ihg-portrait.png') });
    await page.keyboard.press('Escape');
    await page.waitForTimeout(150);

    // Demo Gallery keyboard focus retention test (Sit With Me)
    await page.locator('[data-hobby-tab="sitwithme"]').click();
    await page.waitForTimeout(150);
    await page.locator('#demo-next').focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(100);
    const activeAfterDemoNext = await page.evaluate(() => document.activeElement?.id);
    check(activeAfterDemoNext === 'demo-next', `Demo gallery retains focus on #demo-next after Enter (got "${activeAfterDemoNext}")`);

    // Keyboard tablist idempotency test (zero listener leak)
    await page.locator('[data-hobby-tab="pasraman"]').focus();
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(100);
    const tabAfterArrow = await page.evaluate(() => document.activeElement?.getAttribute('data-hobby-tab'));
    check(tabAfterArrow === 'sitwithme', `ArrowRight moves strictly 1 tab (got "${tabAfterArrow}")`);

    // Check ARIA tabs pattern
    const hobbyPanelLabelledBy = await page.locator('#hobby-panel').getAttribute('aria-labelledby');
    check(hobbyPanelLabelledBy === 'hobby-tab-sitwithme', `Hobby panel aria-labelledby tracks active tab (got "${hobbyPanelLabelledBy}")`);

    // Ensure all images loaded & switch to Pasraman for EN single-row button + App Preview checks
    await page.locator('[data-hobby-tab="pasraman"]').click();
    await page.waitForTimeout(180);
    const pasramanEn = await page.evaluate(() => {
      const links = Array.from(document.querySelectorAll('#hobby-panel .hobby-links-row a'));
      const firstTop = links[0]?.getBoundingClientRect().top ?? 0;
      const singleRow = links.length === 4 && links.every((a) => Math.abs(a.getBoundingClientRect().top - firstTop) <= 2);
      const tabs = Array.from(document.querySelectorAll('#hobby-tabs .hobby-tab'));
      const tabFirstTop = tabs[0]?.getBoundingClientRect().top ?? 0;
      const tabsSingleRow = tabs.length === 6 && tabs.every((t) => Math.abs(t.getBoundingClientRect().top - tabFirstTop) <= 2);
      const label = document.querySelector('#hobby-panel .demo-gallery-label')?.textContent?.trim() || '';
      const imgSrc = document.querySelector('#hobby-panel #demo-zoom-btn img')?.getAttribute('src') || '';
      const hasIdText = /Pratinjau Aplikasi/i.test(document.querySelector('#hobby-panel')?.innerText || '');
      return { singleRow, tabsSingleRow, tabCount: tabs.length, count: links.length, label, imgSrc, hasIdText, tops: links.map((a) => Math.round(a.getBoundingClientRect().top)) };
    });
    check(pasramanEn.tabsSingleRow, `All 6 hobby tabs align in 1 row on Desktop (${JSON.stringify({ tabsSingleRow: pasramanEn.tabsSingleRow, tabCount: pasramanEn.tabCount })})`);
    check(pasramanEn.singleRow, `Pasraman EN 4 action buttons align in 1 row (${JSON.stringify(pasramanEn)})`);
    check(
      pasramanEn.label.toUpperCase() === 'APP PREVIEW' && pasramanEn.imgSrc.includes('demo-pasraman-1-en.webp') && !pasramanEn.hasIdText,
      `Pasraman EN gallery uses "App Preview" label & EN image (${JSON.stringify(pasramanEn)})`
    );
    await page.locator('#hobbies').screenshot({ path: path.join(SCRATCH, 'hobbies-pasraman-en-finish.png') });

    // Interactive Pasraman Live Browser Embed (?embed=1) + Theater toggle test
    await page.locator('#demo-live-toggle').click();
    await page.waitForTimeout(350);
    const liveFrameSrc = await page.locator('#hobby-panel iframe.demo-live-frame').getAttribute('src');
    check(liveFrameSrc === 'https://aryandita.cv/pasraman-aksara-bali/?embed=1', `Pasraman "Try Live Here" mounts interactive ?embed=1 iframe (${liveFrameSrc})`);
    await page.locator('#demo-theater-toggle').click();
    await page.waitForTimeout(250);
    const isTheaterOn = await page.locator('#hobby-panel .hobby-panel-grid.is-theater').isVisible();
    check(isTheaterOn, 'Theater toggle expands Pasraman live embed to full panel width');
    await page.locator('#hobby-panel iframe.demo-live-frame').evaluate((f) => new Promise((r) => {
      if (f.contentDocument?.readyState === 'complete') r();
      f.addEventListener('load', r, { once: true });
      setTimeout(r, 4500);
    })).catch(() => {});
    await page.waitForTimeout(1200);
    await page.locator('#hobbies').screenshot({ path: path.join(SCRATCH, 'hobbies-pasraman-theater.png') });
    await page.locator('#demo-theater-toggle').click();
    await page.waitForTimeout(150);
    await page.locator('#demo-live-toggle').click();
    await page.waitForTimeout(150);
    check((await page.locator('#hobby-panel iframe.demo-live-frame').count()) === 0, 'Toggling back unmounts live iframe cleanly');

    // New Roblox Game tab: The Lost Archive (single screenshot -> no prev/next buttons, crisp WebP)
    await page.locator('[data-hobby-tab="lost-archive"]').click();
    await page.waitForTimeout(250);
    const lostArchiveStats = await page.evaluate(async () => {
      const title = document.querySelector('#hobby-panel .hobby-title')?.textContent?.trim() || '';
      const img = document.querySelector('#hobby-panel #demo-zoom-btn img');
      if (img) { img.loading = 'eager'; if (!img.complete) await new Promise((r) => { img.addEventListener('load', r, { once: true }); img.addEventListener('error', r, { once: true }); setTimeout(r, 4000); }); }
      return {
        title,
        src: img?.getAttribute('src') || '',
        naturalWidth: img?.naturalWidth || 0,
        hasPrevNext: Boolean(document.querySelector('#demo-prev') || document.querySelector('#demo-next')),
      };
    });
    check(
      lostArchiveStats.title.includes('The Lost Archive') && lostArchiveStats.naturalWidth > 0 && !lostArchiveStats.hasPrevNext,
      `The Lost Archive Roblox tab renders cleanly with Blender 3D props (${JSON.stringify(lostArchiveStats)})`
    );
    await page.locator('#hobbies').screenshot({ path: path.join(SCRATCH, 'hobbies-lost-archive.png') });
    await page.locator('[data-hobby-tab="pasraman"]').click();
    await page.waitForTimeout(150);
    check((await waitAllImages(page)).length === 0, 'Desktop Light zero broken images');

    // Toggle to ID mode and verify translations + PDF sync + ID CV modal topbar single row
    await page.locator('#lang-toggle').click();
    await page.waitForTimeout(300);
    const idNavTexts = await page.evaluate(() =>
      Array.from(document.querySelectorAll('.nav-desktop .nav-link')).map((a) => a.textContent.trim().toLowerCase())
    );
    check(
      JSON.stringify(idNavTexts) === JSON.stringify(['/tentang', '/pengalaman', '/keahlian', '/sertifikat', '/di-luar-shift', '/kontak']),
      `ID navbar translated cleanly (got ${JSON.stringify(idNavTexts)})`
    );
    const idHobbyAria = await page.locator('#hobby-tabs').getAttribute('aria-label');
    check(idHobbyAria === 'Proyek Hobi', `ARIA labels localized in ID mode (got "${idHobbyAria}")`);
    const pasramanId = await page.evaluate(() => ({
      label: document.querySelector('#hobby-panel .demo-gallery-label')?.textContent?.trim() || '',
      imgSrc: document.querySelector('#hobby-panel #demo-zoom-btn img')?.getAttribute('src') || '',
    }));
    check(
      pasramanId.label.toUpperCase() === 'PRATINJAU APLIKASI' && pasramanId.imgSrc.endsWith('demo-pasraman-1.webp'),
      `Pasraman ID gallery switches to "Pratinjau Aplikasi" & ID image (${JSON.stringify(pasramanId)})`
    );
    const headerCvLabelId = (await page.locator('#header-cv-btn').innerText()).trim().toUpperCase();
    const footerCvLabelId = (await page.locator('#footer-cv-btn').innerText()).trim().toUpperCase();
    check(headerCvLabelId === 'LIHAT CV' && footerCvLabelId === 'LIHAT CV', `ID CV buttons unified as LIHAT CV (header="${headerCvLabelId}", footer="${footerCvLabelId}")`);

    // Open #cv-modal in ID mode to verify header action buttons sit in 1 row & label is UNDUH PDF (ID)
    await page.locator('#header-cv-btn').click();
    await page.waitForTimeout(260);
    const cvIdTopbar = await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('#cv-modal .cv-topbar-actions > a, #cv-modal .cv-topbar-actions > button')).filter((el) => !el.hidden);
      const firstTop = btns[0]?.getBoundingClientRect().top ?? 0;
      const singleRow = btns.every((b) => Math.abs(b.getBoundingClientRect().top - firstTop) <= 2);
      const dlText = document.querySelector('#cv-download-label')?.textContent?.trim() || '';
      const dlHref = document.querySelector('#cv-download-link')?.getAttribute('href') || '';
      const closeRect = document.querySelector('#cv-close-btn')?.getBoundingClientRect();
      const topbarRect = document.querySelector('#cv-modal .modal-topbar')?.getBoundingClientRect();
      const fitsInside = Boolean(closeRect && topbarRect && closeRect.right <= topbarRect.right + 1);
      return { singleRow, dlText, dlHref, fitsInside, count: btns.length };
    });
    check(
      cvIdTopbar.singleRow && cvIdTopbar.fitsInside && cvIdTopbar.dlText.toUpperCase() === 'UNDUH PDF (ID)' && cvIdTopbar.dlHref === './assets/CV-I-Gede-Aryandita-Praftian-ID.pdf',
      `ID #cv-modal topbar keeps all buttons on 1 line with "UNDUH PDF (ID)" (${JSON.stringify(cvIdTopbar)})`
    );
    await page.screenshot({ path: path.join(SCRATCH, 'cv-modal-id-finish.png') });
    await page.keyboard.press('Escape');
    await page.waitForTimeout(150);
    check(
      !/SMP Negeri 3 Mengwi/i.test(await page.locator('#main-content').innerText()) &&
        (await page.locator('#highlights').innerText()).includes('Dia Sahabatku'),
      'ID mode omits SMP and references "Dia Sahabatku" in #highlights'
    );

    // Back to EN
    await page.locator('#lang-toggle').click();
    await page.waitForTimeout(300);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForTimeout(300);

    // Verify all 3 CV PDFs, manifest, icons, sitemap
    for (const pdfRel of [
      '/assets/CV-I-Gede-Aryandita-Praftian.pdf',
      '/assets/CV-I-Gede-Aryandita-Praftian-ATS.pdf',
      '/assets/CV-I-Gede-Aryandita-Praftian-ID.pdf',
    ]) {
      const pr = await fetch(`${baseUrl}${pdfRel}`);
      const len = (await pr.arrayBuffer()).byteLength;
      check(pr.status === 200 && len > 10000, `${pdfRel} returned HTTP ${pr.status} (${(len / 1024).toFixed(1)}KB)`);
    }
    const manifest = await (await fetch(`${baseUrl}/manifest.webmanifest`)).json();
    const icon192 = await sharp(path.join(ROOT, 'assets', 'icon-192.png')).metadata();
    const icon512 = await sharp(path.join(ROOT, 'assets', 'icon-512.png')).metadata();
    const sitemap = await (await fetch(`${baseUrl}/sitemap.xml`)).text();
    check(
      manifest.theme_color === '#f3f1ec' &&
        manifest.icons.every((i) => i.purpose === 'any maskable') &&
        icon192.width === 192 &&
        icon512.width === 512 &&
        sitemap.includes('2026-12-23'),
      'Manifest (theme_color aligned + maskable icons), 192/512 PNGs, and sitemap valid'
    );

    // Check Axe-Core Light mode (0 critical/serious)
    const axeLight = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    const seriousLight = axeLight.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious');
    check(
      seriousLight.length === 0,
      `Axe Light mode 0 critical/serious violations (got ${seriousLight.length}: ${seriousLight.map((v) => v.id).join(', ')})`
    );
    await page.screenshot({ path: path.join(SCRATCH, 'desktop-light-candi.png'), fullPage: true });

    // Capture closeup of Candi Bentar row (temporarily hide sticky header for clean crop)
    await page.locator('#certificates').scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await page.evaluate(() => { const h = document.querySelector('.site-header'); if (h) h.style.visibility = 'hidden'; });
    await page.locator('#certificates').screenshot({ path: path.join(SCRATCH, 'certificates-candi-light.png') });
    await page.evaluate(() => { const h = document.querySelector('.site-header'); if (h) h.style.visibility = ''; });
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));

    // Check Dark mode + dynamic theme-color meta + Axe-Core Dark
    await page.locator('#theme-toggle').click();
    await page.waitForTimeout(350);
    const darkMetaColor = await page.locator('#meta-theme-color').getAttribute('content');
    check(darkMetaColor === '#171513', `Dark mode updates meta theme-color to #171513 (got ${darkMetaColor})`);
    const axeDark = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    const seriousDark = axeDark.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious');
    check(
      seriousDark.length === 0,
      `Axe Dark mode 0 critical/serious violations (got ${seriousDark.length}: ${seriousDark.map((v) => v.id).join(', ')})`
    );
    await page.screenshot({ path: path.join(SCRATCH, 'desktop-dark-candi.png'), fullPage: true });
    await page.locator('#certificates').scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    const darkCertFilter = await page.locator('#certificates-grid .cert-card img').first().evaluate((el) => getComputedStyle(el).filter);
    check(darkCertFilter.includes('brightness(0.93)') && darkCertFilter.includes('contrast(1.03)'), `Dark mode softens certificate glare (${darkCertFilter})`);
    await page.evaluate(() => { const h = document.querySelector('.site-header'); if (h) h.style.visibility = 'hidden'; });
    await page.locator('#certificates').screenshot({ path: path.join(SCRATCH, 'certificates-candi-dark.png') });
    await page.evaluate(() => { const h = document.querySelector('.site-header'); if (h) h.style.visibility = ''; });

    check(lenisCssRequests.length === 0, `Zero external lenis.css network requests`);
    check(bannedCdnRequests.length === 0, `Zero GSAP/ScrollTrigger/SplitText/Motion CDN requests`);

    // Repeated interaction hygiene check (6x lang toggle, 5x hobby tab cycle, 4x CV & Lightbox modal open/close)
    const nodesBefore = await page.evaluate(() => document.getElementsByTagName('*').length);
    for (let i = 0; i < 6; i++) {
      await page.locator('#lang-toggle').click();
      await page.waitForTimeout(140);
    }
    const hobbyIds = ['sitwithme', 'naura-v2', 'lost-archive', 'lucian-trilogy', 'journey-anthology', 'pasraman'];
    for (const hid of hobbyIds) {
      await page.locator(`[data-hobby-tab="${hid}"]`).click();
      await page.waitForTimeout(80);
    }
    for (let i = 0; i < 4; i++) {
      await page.locator('#header-cv-btn').click();
      await page.waitForTimeout(80);
      await page.keyboard.press('Escape');
      await page.waitForTimeout(80);
    }
    for (let i = 0; i < 4; i++) {
      await page.locator('#certificates-grid .cert-card').first().click();
      await page.waitForTimeout(80);
      await page.keyboard.press('Escape');
      await page.waitForTimeout(80);
    }
    const nodesAfter = await page.evaluate(() => document.getElementsByTagName('*').length);
    check(Math.abs(nodesAfter - nodesBefore) <= 10, `DOM node count stable after repeated cycles (${nodesBefore} -> ${nodesAfter})`);

    check(consoleErrors.length === 0, `Desktop 0 console errors (got ${consoleErrors.join(' | ')})`);
    check(pageErrors.length === 0, `Desktop 0 page errors (got ${pageErrors.join(' | ')})`);
    await context.close();

    // 2. OS Dark Mode check (fresh context with no localStorage)
    const darkOsCtx = await browser.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: 'dark' });
    const darkOsPage = await darkOsCtx.newPage();
    await darkOsPage.goto(baseUrl, { waitUntil: 'domcontentloaded' });
    const osTheme = await darkOsPage.evaluate(() => document.documentElement.dataset.theme);
    const osMeta = await darkOsPage.locator('#meta-theme-color').getAttribute('content');
    check(osTheme === 'dark' && osMeta === '#171513', `OS dark mode automatically activates dark theme (theme=${osTheme}, meta=${osMeta})`);
    await darkOsCtx.close();

    // 3. No-JS check (static EN HTML prerendered!)
    const noJsCtx = await browser.newContext({ viewport: { width: 1280, height: 800 }, javaScriptEnabled: false });
    const noJsPage = await noJsCtx.newPage();
    await noJsPage.goto(baseUrl, { waitUntil: 'domcontentloaded' });
    const noJsLen = await noJsPage.evaluate(() => document.querySelector('main')?.innerText.trim().length || 0);
    const noJsHasCerts = await noJsPage.evaluate(() => document.querySelectorAll('#certificates-grid .cert-card').length);
    check(noJsLen > 3000 && noJsHasCerts === 9, `No-JS renders full static EN content (mainLen=${noJsLen}, certs=${noJsHasCerts})`);
    await noJsCtx.close();

    // 4. Mobile 375x812 check (single-row scrollable hobby tabs + compact hero + no overflow)
    const mCtx = await browser.newContext({ viewport: { width: 375, height: 812 } });
    const mPage = await mCtx.newPage();
    await mPage.goto(baseUrl, { waitUntil: 'domcontentloaded' });
    await mPage.locator('#intro-curtain').click({ timeout: 2000 }).catch(() => {});
    await mPage.locator('#intro-curtain').waitFor({ state: 'hidden', timeout: 3000 }).catch(() => {});
    await mPage.waitForLoadState('networkidle');
    const mobileStats = await mPage.evaluate(() => {
      const noHorizOverflow = document.documentElement.scrollWidth <= window.innerWidth + 1;
      const tabStrip = document.querySelector('#hobby-tabs');
      const tabs = Array.from(document.querySelectorAll('#hobby-tabs .hobby-tab'));
      const firstTop = tabs[0]?.getBoundingClientRect().top ?? 0;
      const singleRow = tabs.every((t) => Math.abs(t.getBoundingClientRect().top - firstTop) <= 4);
      const scrollAuto = tabStrip ? getComputedStyle(tabStrip).overflowX === 'auto' : false;
      const headerItems = Array.from(document.querySelectorAll('.header-inner .brand-link, .header-actions > button')).filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      });
      const hCenter = headerItems[0] ? headerItems[0].getBoundingClientRect().top + headerItems[0].getBoundingClientRect().height / 2 : 0;
      const headerSingleRow = headerItems.every((el) => {
        const r = el.getBoundingClientRect();
        return Math.abs(r.top + r.height / 2 - hCenter) <= 6 && r.right <= window.innerWidth + 1;
      });
      const smallTargets = Array.from(document.querySelectorAll('a, button')).filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && (r.width < 44 || r.height < 44);
      }).map((el) => {
        const r = el.getBoundingClientRect();
        return { id: el.id || el.className, w: Math.round(r.width), h: Math.round(r.height) };
      });
      return { noHorizOverflow, singleRow, scrollAuto, headerSingleRow, smallCount: smallTargets.length, smallTargets };
    });
    check(
      mobileStats.noHorizOverflow && mobileStats.singleRow && mobileStats.scrollAuto && mobileStats.headerSingleRow,
      `Mobile 375px layout clean, 1-row header & scrollable hobby tabs (${JSON.stringify({ noHorizOverflow: mobileStats.noHorizOverflow, singleRow: mobileStats.singleRow, scrollAuto: mobileStats.scrollAuto, headerSingleRow: mobileStats.headerSingleRow })})`
    );
    check(
      mobileStats.smallCount === 0,
      `Mobile 375px zero interactive tap targets < 44px (got ${mobileStats.smallCount}: ${JSON.stringify(mobileStats.smallTargets)})`
    );
    await mPage.screenshot({ path: path.join(SCRATCH, 'mobile-375-hero.png') });
    await mPage.locator('#hobbies').scrollIntoViewIfNeeded();
    await mPage.waitForTimeout(350);
    await mPage.screenshot({ path: path.join(SCRATCH, 'mobile-375-after-hours.png') });
    await mCtx.close();
  } finally {
    await browser.close();
    server.close();
  }

  if (failures.length > 0) {
    console.error(`\nVerification finished with ${failures.length} failure(s):`);
    for (const f of failures) console.error(' - ' + f);
    process.exit(1);
  }
  console.log('\nALL PLAYWRIGHT VERIFICATION CHECKS PASSED!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
