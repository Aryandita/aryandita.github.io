import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PORTFOLIO_DATA } from '../js/data.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const INDEX_PATH = path.join(ROOT, 'index.html');

function esc(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function replaceById(html, id, tagName, innerHtml) {
  const re = new RegExp(`(<${tagName}[^>]*\\bid="${id}"[^>]*>)[\\s\\S]*?(</${tagName}>)`, 'i');
  if (!re.test(html)) {
    throw new Error(`Could not find <${tagName} id="${id}"> in index.html`);
  }
  return html.replace(re, `$1${innerHtml}$2`);
}

function buildStaticEnSections() {
  const ui = PORTFOLIO_DATA.ui.en;

  const regSlipRows = ui.regSlip.rows
    .map(
      (r) => `\n            <div class="reg-row"><dt>${esc(r.label)}</dt><dd>${esc(r.value)}</dd></div>`
    )
    .join('') + '\n          ';

  const aboutBody = ui.about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('');

  const expStack = PORTFOLIO_DATA.experience
    .map((entry) => {
      const bullets = (entry.responsibilities.en || []).map((i) => `<li>${esc(i)}</li>`).join('');
      return `
        <article class="folio ${esc(entry.tone || '')}">
          <span class="folio-tab">${esc(entry.tab.en)}</span>
          <div class="folio-sheet">
            <div class="folio-top">
              <h3 class="folio-role">${esc(entry.role.en)}</h3>
              <span class="folio-period tabular-nums">${esc(entry.period.en)}</span>
            </div>
            <p class="folio-org">${esc(entry.org)}</p>
            <p class="folio-desc">${esc(entry.summary.en)}</p>
            ${bullets ? `<ul class="folio-bullets">${bullets}</ul>` : ''}
          </div>
        </article>`;
    })
    .join('');

  const skillsFolio = `
      <article class="folio linen">
        <span class="folio-tab">${esc(ui.skills.tab)}</span>
        <div class="folio-sheet">
          <div class="cap-cols">${PORTFOLIO_DATA.capabilities
            .map(
              (grp) => `<div><h3>${esc(grp.title.en)}</h3><ul>${grp.items.en.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>`
            )
            .join('')}</div>
        </div>
      </article>`;

  const conciergeGrid = PORTFOLIO_DATA.conciergePicks
    .map(
      (item) => `
        <article class="concierge-card">
          <span class="concierge-tag">${esc(item.tag.en)}</span>
          <h3 class="concierge-title">${esc(item.title.en)}</h3>
          <p class="concierge-desc">${esc(item.desc.en)}</p>
        </article>`
    )
    .join('');

  const highlightsGrid = PORTFOLIO_DATA.highlights
    .map(
      (item) => `
        <article class="highlight-card tone-${esc(item.tone || 'linen')}">
          <span class="highlight-tag">${esc(item.tag.en)}</span>
          <h3 class="highlight-title">${esc(item.title.en)}</h3>
          <p class="highlight-desc">${esc(item.desc.en)}</p>
        </article>`
    )
    .join('');

  const eduFolio = `
      <article class="folio sand">
        <span class="folio-tab">${esc(ui.education.tab)}</span>
        <div class="folio-sheet edu-cred-grid">
          <div>
            <h3 class="mini-label">${esc(ui.education.eduCol)}</h3>
            ${PORTFOLIO_DATA.education
              .map(
                (ed) => `<div class="edu-row"><strong>${esc(ed.program.en)}</strong><span class="tabular-nums">${esc(ed.institution)} · ${esc(ed.period.en)}</span></div>`
              )
              .join('')}
          </div>
          <div>
            <h3 class="mini-label">${esc(ui.education.credCol)}</h3>
            ${PORTFOLIO_DATA.credentials
              .map(
                (cr) => `<div class="edu-row"><strong>${esc(cr.title.en)}</strong><span class="tabular-nums">${esc(cr.org)} · ${esc(cr.period.en)}</span></div>`
              )
              .join('')}
          </div>
        </div>
      </article>`;

  const certGrid = PORTFOLIO_DATA.certificates
    .map(
      (item) => `
        <button type="button" class="cert-card" data-cert-full="${esc(item.full)}" data-cert-caption="${esc(item.caption.en)}">
          <div class="cert-frame">
            <img src="${esc(item.thumb)}" alt="${esc(item.caption.en)}" width="640" height="480" loading="lazy" decoding="async">
          </div>
          <div class="cert-meta">
            <div class="cert-top-row">
              <span class="cert-badge">${esc(item.category.en)}</span>
              <span class="cert-year tabular-nums">${esc(item.year.en)}</span>
            </div>
            <h3 class="cert-title">${esc(item.title.en)}</h3>
            <p class="cert-issuer">${esc(item.issuer)}</p>
            <span class="cert-cta">${esc(ui.certificates.zoomHint)} ↗</span>
          </div>
        </button>`
    )
    .join('');

  const defaultHobby = PORTFOLIO_DATA.hobbies[0];
  const hobbyTabs = PORTFOLIO_DATA.hobbies
    .map((h, i) => {
      const logo = h.logo ? `<img src="${esc(h.logo)}" alt="" class="tab-logo" loading="lazy" decoding="async" aria-hidden="true">` : '';
      return `<button type="button" id="hobby-tab-${esc(h.id)}" role="tab" class="hobby-tab ${i === 0 ? 'is-active' : ''}" data-hobby-tab="${esc(h.id)}" aria-selected="${i === 0 ? 'true' : 'false'}" aria-controls="hobby-panel" tabindex="${i === 0 ? '0' : '-1'}">${logo}<span>${esc(h.shortLabel || h.title)}</span></button>`;
    })
    .join('');

  const facts = Array.isArray(defaultHobby.facts) ? defaultHobby.facts : defaultHobby.facts.en;
  const demo = defaultHobby.demos?.[0];
  const hobbyPanel = `
      <div class="hobby-panel-grid">
        <div>
          <div class="hobby-identity">
            ${defaultHobby.logo ? `<img src="${esc(defaultHobby.logo)}" alt="${esc(defaultHobby.title)} logo" class="app-logo-large" loading="lazy" decoding="async">` : ''}
            <div>
              <div class="hobby-eyebrow">${esc(defaultHobby.year)} · ${esc(ui.hobbies.appLabel)}</div>
              <h3 class="hobby-title">${esc(defaultHobby.title)}</h3>
            </div>
          </div>
          <p class="hobby-summary">${esc(defaultHobby.summary.en)}</p>
          <div class="hobby-facts">${facts.map((f) => `<span>${esc(f)}</span>`).join('')}</div>
          <div class="hobby-links-row">${defaultHobby.links
            .map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer" class="stamp-btn ${l.primary ? 'solid' : ''}">${esc(l.label.en)} ↗</a>`)
            .join('')}</div>
        </div>
        ${
          demo
            ? `<div class="demo-gallery" aria-label="${esc(ui.hobbies.demoLabel)}">
                <button type="button" class="demo-stage-btn ${defaultHobby.demoBg === 'warm' ? 'is-warm' : ''}" id="demo-zoom-btn" data-zoom-src="${esc(demo.src)}" data-zoom-cap="${esc(demo.caption.en)}">
                  <img src="${esc(demo.src)}" alt="${esc(defaultHobby.title)}: ${esc(demo.label.en)}" class="hobby-preview-thumb" width="640" height="360" loading="lazy" decoding="async">
                </button>
              </div>`
            : ''
        }
      </div>`;

  return {
    regSlipRows,
    aboutBody,
    expStack,
    skillsFolio,
    conciergeGrid,
    highlightsGrid,
    eduFolio,
    certGrid,
    hobbyTabs,
    hobbyPanel,
  };
}

async function main() {
  let html = await fs.readFile(INDEX_PATH, 'utf8');
  const ui = PORTFOLIO_DATA.ui.en;
  const s = buildStaticEnSections();

  // Populate hero text nodes that were previously empty in HTML
  html = html.replace(
    /<p class="hero-tagline" data-i18n="hero\.tagline">[\s\S]*?<\/p>/,
    `<p class="hero-tagline" data-i18n="hero.tagline">${esc(ui.hero.tagline)}</p>`
  );
  html = html.replace(
    /<p data-i18n="hero\.bioPrimary">[\s\S]*?<\/p>/,
    `<p data-i18n="hero.bioPrimary">${esc(ui.hero.bioPrimary)}</p>`
  );
  html = html.replace(
    /<p class="bio-secondary" data-i18n="hero\.bioSecondary">[\s\S]*?<\/p>/,
    `<p class="bio-secondary" data-i18n="hero.bioSecondary">${esc(ui.hero.bioSecondary)}</p>`
  );
  html = html.replace(
    /<p class="hobby-note" data-i18n="hobbies\.note">[\s\S]*?<\/p>/,
    `<p class="hobby-note" data-i18n="hobbies.note">${esc(ui.hobbies.note)}</p>`
  );
  html = html.replace(
    /<p class="footer-note" data-i18n="contact\.note">[\s\S]*?<\/p>/,
    `<p class="footer-note" data-i18n="contact.note">${esc(ui.contact.note)}</p>`
  );

  html = replaceById(html, 'reg-slip-rows', 'dl', s.regSlipRows);
  html = replaceById(html, 'about-body', 'div', s.aboutBody);
  html = replaceById(html, 'experience-stack', 'div', s.expStack);
  html = replaceById(html, 'skills-folio', 'div', s.skillsFolio);
  html = replaceById(html, 'concierge-picks-grid', 'div', s.conciergeGrid);
  html = replaceById(html, 'highlights-grid', 'div', s.highlightsGrid);
  html = replaceById(html, 'education-folio', 'div', s.eduFolio);
  html = replaceById(html, 'certificates-grid', 'div', s.certGrid);
  html = replaceById(html, 'hobby-tabs', 'div', s.hobbyTabs);
  html = replaceById(html, 'hobby-panel', 'div', s.hobbyPanel);

  // Sync hobby-panel aria-labelledby with first tab
  html = html.replace(
    /<div id="hobby-panel" class="hobby-panel" role="tabpanel"[^>]*>/,
    `<div id="hobby-panel" class="hobby-panel" role="tabpanel" aria-labelledby="hobby-tab-${esc(PORTFOLIO_DATA.hobbies[0].id)}">`
  );

  await fs.writeFile(INDEX_PATH, html, 'utf8');
  console.log(`[prerender] Updated index.html (${(html.length / 1024).toFixed(1)}KB with full static EN content)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
