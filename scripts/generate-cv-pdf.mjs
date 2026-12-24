import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { PORTFOLIO_DATA } from '../js/data.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const ASSETS = path.join(ROOT, 'assets');

function esc(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function countPdfPages(buf) {
  const str = buf.toString('latin1');
  const matches = str.match(/\/Type\s*\/Page\b/g);
  return matches ? matches.length : 0;
}

function buildHospitalityHtml(lang, avatarDataUri) {
  const { meta, experience } = PORTFOLIO_DATA;
  const cv = PORTFOLIO_DATA.resume[lang];
  const labels = PORTFOLIO_DATA.ui[lang].cv.sections;
  const linkedinDisplay = cv.linkedinDisplay || 'linkedin.com/in/aryandita-praftian-00032732a';
  const footerLeft =
    lang === 'id'
      ? 'Siap Mulai: Januari 2027 · 3 Shift & Akhir Pekan · DW / Full-Time'
      : 'Available: January 2027 · 3-Shift & Weekends · DW / Full-Time';

  const expHtml = experience
    .map((item) => {
      const bullets = (item.responsibilities?.[lang] || []).map((b) => `<li>${esc(b)}</li>`).join('');
      return `
        <div class="entry">
          <div class="entry-top">
            <strong>${esc(item.role[lang])}</strong>
            <span class="period">${esc(item.period[lang])}</span>
          </div>
          <div class="org">${esc(item.org)}</div>
          <p class="desc">${esc(item.summary[lang])}</p>
          ${bullets ? `<ul class="bullets">${bullets}</ul>` : ''}
        </div>`;
    })
    .join('');

  const eduHtml = cv.education
    .map(
      (ed) => `
        <div class="entry">
          <div class="entry-top">
            <strong>${esc(ed.program)}</strong>
            <span class="period">${esc(ed.period)}</span>
          </div>
          <div class="org">${esc(ed.institution)}</div>
          <p class="desc">${esc(ed.detail)}</p>
        </div>`
    )
    .join('');

  const compHtml = cv.competencies.map((c) => `<li>${esc(c)}</li>`).join('');
  const langHtml = cv.languages.map((l) => `<li><strong>${esc(l.name)}</strong> · ${esc(l.level)}</li>`).join('');

  return `<!DOCTYPE html>
<html lang="${esc(lang)}">
<head>
<meta charset="UTF-8">
<style>
  @page { size: A4; margin: 11mm 13mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: 'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif;
    color: #141311;
    background: #ffffff;
    font-size: 9pt;
    line-height: 1.38;
  }
  a { color: inherit; text-decoration: none; }
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 14px;
    padding-bottom: 10px;
    border-bottom: 1.8pt solid #141311;
    margin-bottom: 13px;
  }
  .header-main { min-width: 0; flex: 1; }
  .name {
    margin: 0 0 3px;
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 20.5pt;
    line-height: 1.05;
    color: #141311;
  }
  .headline {
    margin: 0 0 5px;
    font-size: 9.8pt;
    font-weight: 700;
    color: #983b20;
  }
  .contact {
    margin: 0;
    font-family: 'IBM Plex Mono', Consolas, monospace;
    font-size: 6.45pt;
    line-height: 1.25;
    color: #4f4941;
    white-space: nowrap;
  }
  .photo {
    width: 66px;
    height: 84px;
    object-fit: cover;
    object-position: center 4%;
    border: 1pt solid #141311;
    border-radius: 3px;
    background: #efe8dc;
    flex-shrink: 0;
  }
  section { margin-bottom: 12px; }
  h2 {
    margin: 0 0 6px;
    font-family: 'IBM Plex Mono', Consolas, monospace;
    font-size: 7.7pt;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #983b20;
    padding-bottom: 2.5px;
    border-bottom: 0.75pt solid #d4cdc0;
  }
  p { margin: 0; color: #2b2723; }
  .entry { margin-bottom: 9px; }
  .entry:last-child { margin-bottom: 0; }
  .entry-top {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 10px;
    font-size: 9.3pt;
  }
  .period {
    font-family: 'IBM Plex Mono', Consolas, monospace;
    font-size: 7.7pt;
    font-weight: 600;
    color: #983b20;
    white-space: nowrap;
  }
  .org {
    font-size: 8.5pt;
    color: #4f4941;
    margin: 1px 0 3px;
  }
  .desc { font-size: 8.75pt; line-height: 1.38; }
  .bullets {
    margin: 4px 0 0;
    padding-left: 15px;
    font-size: 8.45pt;
    line-height: 1.35;
    color: #2b2723;
  }
  .bullets li { margin-bottom: 2.5px; }
  .cols {
    display: grid;
    grid-template-columns: 1.12fr 0.88fr;
    gap: 16px;
  }
  .list-plain {
    margin: 0;
    padding-left: 14px;
    font-size: 8.45pt;
    line-height: 1.36;
    color: #2b2723;
  }
  .list-plain li { margin-bottom: 3px; }
  .langs-list li { white-space: nowrap; }
  .interests { font-size: 8.5pt; line-height: 1.38; color: #4f4941; }
  .footer-note {
    margin-top: 14px;
    padding-top: 7px;
    border-top: 0.6pt dashed #c8c0b4;
    font-family: 'IBM Plex Mono', Consolas, monospace;
    font-size: 7.2pt;
    color: #6b6359;
    display: flex;
    justify-content: space-between;
  }
</style>
</head>
<body>
  <header class="header">
    <div class="header-main">
      <h1 class="name">${esc(meta.name)}</h1>
      <p class="headline">${esc(cv.headline)}</p>
      <p class="contact">${esc(cv.location)} · <a href="mailto:${esc(meta.email)}">${esc(meta.email)}</a> · <a href="https://${esc(meta.domain)}">${esc(meta.domain)}</a> · <a href="${esc(meta.links.linkedin)}">${esc(linkedinDisplay)}</a></p>
    </div>
    <img class="photo" src="${avatarDataUri}" alt="${esc(meta.name)}">
  </header>

  <section>
    <h2>${esc(labels.summary)}</h2>
    <p>${esc(cv.summary)}</p>
  </section>

  <section>
    <h2>${esc(labels.experience)}</h2>
    ${expHtml}
  </section>

  <section>
    <h2>${esc(labels.education)}</h2>
    ${eduHtml}
  </section>

  <section class="cols">
    <div>
      <h2>${esc(labels.competencies)}</h2>
      <ul class="list-plain">${compHtml}</ul>
    </div>
    <div>
      <h2>${esc(labels.languages)}</h2>
      <ul class="list-plain langs-list">${langHtml}</ul>
    </div>
  </section>

  <section>
    <h2>${esc(labels.interests)}</h2>
    <p class="interests">${esc(cv.interests)}</p>
  </section>

  <div class="footer-note">
    <span>${esc(footerLeft)}</span>
    <span>Holiday Inn Resort Bali Canggu (2× 6-Mo OJT)</span>
  </div>
</body>
</html>`;
}

function buildAtsHtml() {
  const { meta, experience } = PORTFOLIO_DATA;
  const cv = PORTFOLIO_DATA.resume.en;
  const linkedinDisplay = cv.linkedinDisplay || 'linkedin.com/in/aryandita-praftian-00032732a';

  const expHtml = experience
    .map((item) => {
      const bullets = (item.responsibilities?.en || []).map((b) => `<li>${esc(b)}</li>`).join('');
      return `
        <div class="entry">
          <div class="entry-top">
            <strong>${esc(item.role.en)}</strong>
            <span class="period">${esc(item.period.en)}</span>
          </div>
          <div class="org">${esc(item.org)}</div>
          <p class="desc">${esc(item.summary.en)}</p>
          ${bullets ? `<ul class="bullets">${bullets}</ul>` : ''}
        </div>`;
    })
    .join('');

  const eduHtml = cv.education
    .map(
      (ed) => `
        <div class="entry">
          <div class="entry-top">
            <strong>${esc(ed.program)}</strong>
            <span class="period">${esc(ed.period)}</span>
          </div>
          <div class="org">${esc(ed.institution)}</div>
          <p class="desc">${esc(ed.detail)}</p>
        </div>`
    )
    .join('');

  const compHtml = cv.competencies.map((c) => `<li>${esc(c)}</li>`).join('');
  const langHtml = cv.languages.map((l) => `<li><strong>${esc(l.name)}</strong>: ${esc(l.level)}</li>`).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<style>
  @page { size: A4; margin: 12mm 14mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: Arial, Helvetica, sans-serif;
    color: #111111;
    background: #ffffff;
    font-size: 9.2pt;
    line-height: 1.38;
  }
  a { color: #111111; text-decoration: none; }
  header {
    padding-bottom: 8px;
    border-bottom: 1.5pt solid #111111;
    margin-bottom: 11px;
  }
  h1 {
    margin: 0 0 2px;
    font-size: 17pt;
    font-weight: 700;
    letter-spacing: 0.01em;
    color: #111111;
  }
  .headline {
    margin: 0 0 3px;
    font-size: 9.8pt;
    font-weight: 700;
    color: #111111;
  }
  .contact {
    margin: 0;
    font-size: 7.45pt;
    line-height: 1.25;
    color: #222222;
    white-space: nowrap;
  }
  .availability {
    margin: 4px 0 0;
    font-size: 8.2pt;
    font-weight: 700;
    color: #111111;
  }
  section { margin-bottom: 11px; }
  h2 {
    margin: 0 0 5px;
    font-size: 8.7pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #111111;
    border-bottom: 0.75pt solid #111111;
    padding-bottom: 2px;
  }
  p { margin: 0; }
  .entry { margin-bottom: 7.5px; }
  .entry:last-child { margin-bottom: 0; }
  .entry-top {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 10px;
    font-size: 9.2pt;
  }
  .period {
    font-size: 8.4pt;
    font-weight: 700;
    white-space: nowrap;
  }
  .org {
    font-size: 8.6pt;
    font-style: italic;
    margin: 1px 0 2.5px;
  }
  .desc { font-size: 8.75pt; line-height: 1.34; }
  .bullets {
    margin: 3px 0 0;
    padding-left: 16px;
    font-size: 8.55pt;
    line-height: 1.32;
  }
  .bullets li { margin-bottom: 2px; }
  .plain-list {
    margin: 0;
    padding-left: 16px;
    font-size: 8.6pt;
    line-height: 1.34;
  }
  .plain-list li { margin-bottom: 2px; }
  .interests { font-size: 8.55pt; line-height: 1.34; }
</style>
</head>
<body>
  <header>
    <h1>${esc(meta.name)}</h1>
    <p class="headline">${esc(cv.headline)}</p>
    <p class="contact">${esc(cv.location)} | <a href="mailto:${esc(meta.email)}">${esc(meta.email)}</a> | <a href="https://${esc(meta.domain)}">${esc(meta.domain)}</a> | <a href="${esc(meta.links.linkedin)}">${esc(linkedinDisplay)}</a></p>
    <p class="availability">${esc(cv.availability)}</p>
  </header>

  <section>
    <h2>Profile Summary</h2>
    <p>${esc(cv.summary)}</p>
  </section>

  <section>
    <h2>Hospitality Experience</h2>
    ${expHtml}
  </section>

  <section>
    <h2>Education &amp; Training</h2>
    ${eduHtml}
  </section>

  <section>
    <h2>Core Competencies</h2>
    <ul class="plain-list">${compHtml}</ul>
  </section>

  <section>
    <h2>Languages</h2>
    <ul class="plain-list">${langHtml}</ul>
  </section>

  <section>
    <h2>Personal Interests</h2>
    <p class="interests">${esc(cv.interests)}</p>
  </section>
</body>
</html>`;
}

async function renderPdf(browser, html, outPath, label) {
  const ctx = await browser.newContext({ viewport: { width: 794, height: 1123 } });
  const page = await ctx.newPage();
  await page.setContent(html, { waitUntil: 'load' });

  const layoutCheck = await page.evaluate(() => {
    const c = document.querySelector('.contact');
    const cRect = c ? c.getBoundingClientRect() : null;
    const h = document.querySelector('header');
    const hRect = h ? h.getBoundingClientRect() : null;
    const langs = Array.from(document.querySelectorAll('.langs-list li')).map((li) => Math.round(li.getBoundingClientRect().height));
    return {
      contactH: cRect ? Math.round(cRect.height) : 0,
      contactOverflow: cRect && hRect ? cRect.right > hRect.right + 1 : false,
      langsHeights: langs,
    };
  });

  const pdfBuf = await page.pdf({
    path: outPath,
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
  });
  await ctx.close();

  const pages = countPdfPages(pdfBuf);
  console.log(
    `[pdf] ${label} -> ${path.relative(ROOT, outPath)} (${(pdfBuf.length / 1024).toFixed(1)}KB, pages=${pages}, contactH=${layoutCheck.contactH}px, overflow=${layoutCheck.contactOverflow}, langsH=[${layoutCheck.langsHeights.join(',')}])`
  );
  if (pages !== 1 || pdfBuf.length < 10000) {
    throw new Error(`${label} failed strict 1-page check (pages=${pages}, bytes=${pdfBuf.length})`);
  }
  if (layoutCheck.contactH > 18 || layoutCheck.contactOverflow) {
    throw new Error(`${label} contact line wrapped or overflowed (${JSON.stringify(layoutCheck)})`);
  }
  if (layoutCheck.langsHeights.some((h) => h > 22)) {
    throw new Error(`${label} language bullet wrapped onto 2 lines (${JSON.stringify(layoutCheck)})`);
  }
}

async function main() {
  const avatarBuf = await fs.readFile(path.join(ASSETS, 'spotlight-portrait.webp'));
  const avatarDataUri = `data:image/webp;base64,${avatarBuf.toString('base64')}`;

  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    await renderPdf(
      browser,
      buildHospitalityHtml('en', avatarDataUri),
      path.join(ASSETS, 'CV-I-Gede-Aryandita-Praftian.pdf'),
      'EN Hospitality CV (With Photo)'
    );
    await renderPdf(
      browser,
      buildAtsHtml(),
      path.join(ASSETS, 'CV-I-Gede-Aryandita-Praftian-ATS.pdf'),
      'EN ATS 1-Page CV (No Photo)'
    );
    await renderPdf(
      browser,
      buildHospitalityHtml('id', avatarDataUri),
      path.join(ASSETS, 'CV-I-Gede-Aryandita-Praftian-ID.pdf'),
      'ID Hospitality CV (With Photo)'
    );
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
