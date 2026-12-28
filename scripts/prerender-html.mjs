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

function replaceSectionById(html, sectionId, newSectionInner) {
  const openRe = new RegExp(`<section[^>]*\\bid="${sectionId}"[^>]*>`, 'i');
  const openMatch = openRe.exec(html);
  if (!openMatch) throw new Error(`Could not find <section id="${sectionId}">`);
  const contentStart = openMatch.index + openMatch[0].length;
  const closeIdx = html.indexOf('</section>', contentStart);
  if (closeIdx === -1) throw new Error(`Could not find closing </section> for #${sectionId}`);
  return html.slice(0, contentStart) + newSectionInner + html.slice(closeIdx);
}

function replaceByIdBalanced(html, id, tagName, innerHtml) {
  const openRe = new RegExp(`<${tagName}\\b[^>]*\\bid="${id}"[^>]*>`, 'i');
  const openMatch = openRe.exec(html);
  if (!openMatch) {
    throw new Error(`Could not find <${tagName} id="${id}"> in index.html`);
  }
  const contentStart = openMatch.index + openMatch[0].length;
  const tokenRe = new RegExp(`<(/?)${tagName}\\b[^>]*>`, 'gi');
  tokenRe.lastIndex = contentStart;
  let depth = 1;
  let m;
  while ((m = tokenRe.exec(html)) !== null) {
    const isClose = m[1] === '/';
    const isSelfClose = m[0].endsWith('/>');
    if (isSelfClose) continue;
    depth += isClose ? -1 : 1;
    if (depth === 0) {
      return html.slice(0, contentStart) + innerHtml + html.slice(m.index);
    }
  }
  throw new Error(`Unbalanced <${tagName} id="${id}"> in index.html`);
}

function buildStaticEnSections() {
  const ui = PORTFOLIO_DATA.ui.en;

  const regSlipRows =
    ui.regSlip.rows
      .map((r) => `\n            <div class="reg-row"><dt>${esc(r.label)}</dt><dd>${esc(r.value)}</dd></div>`)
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
              (grp) =>
                `<div><h3>${esc(grp.title.en)}</h3><ul>${grp.items.en.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>`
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
                (ed) =>
                  `<div class="edu-row"><strong>${esc(ed.program.en)}</strong><span class="tabular-nums">${esc(ed.institution)} · ${esc(ed.period.en)}</span></div>`
              )
              .join('')}
          </div>
          <div>
            <h3 class="mini-label">${esc(ui.education.credCol)}</h3>
            ${PORTFOLIO_DATA.credentials
              .map(
                (cr) =>
                  `<div class="edu-row"><strong>${esc(cr.title.en)}</strong><span class="tabular-nums">${esc(cr.org)} · ${esc(cr.period.en)}</span></div>`
              )
              .join('')}
          </div>
        </div>
      </article>`;

  const certCornerSvg = `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M2 30V10H6V6H10V2H30" stroke="currentColor" stroke-width="1.4"/><path d="M6 30V14H10V10H14V6H30" stroke="currentColor" stroke-width="0.9" opacity="0.6"/><path d="M2 2H6V6H2V2Z" fill="currentColor" opacity="0.28"/><path d="M10 10L13 13L10 16L7 13L10 10Z" stroke="currentColor" stroke-width="0.95" opacity="0.8"/></svg>`;
  const certMidHSvg = `<svg viewBox="0 0 44 10" fill="none" aria-hidden="true"><path d="M0 5H14M30 5H44" stroke="currentColor" stroke-width="0.9" opacity="0.5"/><path d="M22 1L27 5L22 9L17 5L22 1Z" stroke="currentColor" stroke-width="1.15" fill="var(--cert-mat-bg)"/><circle cx="22" cy="5" r="1.2" fill="currentColor"/></svg>`;
  const certMidVSvg = `<svg viewBox="0 0 10 44" fill="none" aria-hidden="true"><path d="M5 0V14M5 30V44" stroke="currentColor" stroke-width="0.9" opacity="0.5"/><path d="M1 22L5 17L9 22L5 27L1 22Z" stroke="currentColor" stroke-width="1.15" fill="var(--cert-mat-bg)"/><circle cx="5" cy="22" r="1.2" fill="currentColor"/></svg>`;

  const certGrid = PORTFOLIO_DATA.certificates
    .map(
      (item) => `
        <button type="button" class="cert-card" data-cert-full="${esc(item.full)}" data-cert-caption="${esc(item.caption.en)}">
          <div class="cert-frame-box">
            <span class="cert-orn tl" aria-hidden="true">${certCornerSvg}</span>
            <span class="cert-orn tr" aria-hidden="true">${certCornerSvg}</span>
            <span class="cert-orn bl" aria-hidden="true">${certCornerSvg}</span>
            <span class="cert-orn br" aria-hidden="true">${certCornerSvg}</span>
            <span class="cert-mid top" aria-hidden="true">${certMidHSvg}</span>
            <span class="cert-mid bottom" aria-hidden="true">${certMidHSvg}</span>
            <span class="cert-mid-side left" aria-hidden="true">${certMidVSvg}</span>
            <span class="cert-mid-side right" aria-hidden="true">${certMidVSvg}</span>
            <div class="cert-stage">
              <img src="${esc(item.thumb)}" alt="${esc(item.caption.en)}" width="640" height="480" loading="lazy" decoding="async">
            </div>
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
  const demoSrc = demo ? (typeof demo.src === 'string' ? demo.src : demo.src.en) : '';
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
                <div class="demo-gallery-head">
                  <div class="demo-gallery-label">${esc(ui.hobbies.demoLabel)}</div>
                  ${defaultHobby.liveUrl ? `<button type="button" id="demo-live-toggle" class="demo-live-btn" aria-pressed="false">▶ ${esc(ui.hobbies.tryLiveBtn)}</button>` : ''}
                </div>
                <button type="button" class="demo-stage-btn ${defaultHobby.demoBg === 'warm' ? 'is-warm' : ''}" id="demo-zoom-btn" data-zoom-src="${esc(demoSrc)}" data-zoom-cap="${esc(demo.caption.en)}">
                  <img src="${esc(demoSrc)}" alt="${esc(defaultHobby.title)}: ${esc(demo.label.en)}" class="hobby-preview-thumb" width="640" height="360" loading="lazy" decoding="async">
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

  // Populate hero & intro text nodes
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
    /<p class="footer-note" data-i18n="contact\.note">[\s\S]*?<\/p>/,
    `<p class="footer-note" data-i18n="contact.note">${esc(ui.contact.note)}</p>`
  );

  html = replaceByIdBalanced(html, 'reg-slip-rows', 'dl', s.regSlipRows);
  html = replaceByIdBalanced(html, 'about-body', 'div', s.aboutBody);

  // Replace entire section interiors to guarantee zero duplicate leftovers from earlier runs
  html = replaceSectionById(
    html,
    'experience',
    `
      <div class="section-head">
        <h2 data-i18n="experience.heading">${esc(ui.experience.heading)}</h2>
        <span data-i18n="experience.meta">${esc(ui.experience.meta)}</span>
      </div>
      <div id="experience-stack" class="folio-stack">${s.expStack}</div>
    `
  );
  html = replaceSectionById(
    html,
    'skills',
    `
      <div class="section-head">
        <h2 data-i18n="skills.heading">${esc(ui.skills.heading)}</h2>
        <span data-i18n="skills.meta">${esc(ui.skills.meta)}</span>
      </div>
      <div id="skills-folio">${s.skillsFolio}</div>
    `
  );
  html = replaceSectionById(
    html,
    'concierge-picks',
    `
      <div class="section-head">
        <h2 data-i18n="conciergePicks.heading">${esc(ui.conciergePicks.heading)}</h2>
        <span data-i18n="conciergePicks.meta">${esc(ui.conciergePicks.meta)}</span>
      </div>
      <div id="concierge-picks-grid" class="concierge-grid">${s.conciergeGrid}</div>
    `
  );
  html = replaceSectionById(
    html,
    'highlights',
    `
      <div class="section-head">
        <h2 data-i18n="highlights.heading">${esc(ui.highlights.heading)}</h2>
        <span data-i18n="highlights.meta">${esc(ui.highlights.meta)}</span>
      </div>
      <div id="highlights-grid" class="highlights-grid">${s.highlightsGrid}</div>
    `
  );
  html = replaceSectionById(
    html,
    'education',
    `
      <div class="section-head">
        <h2 data-i18n="education.heading">${esc(ui.education.heading)}</h2>
        <span data-i18n="education.meta">${esc(ui.education.meta)}</span>
      </div>
      <div id="education-folio">${s.eduFolio}</div>
    `
  );
  html = replaceSectionById(
    html,
    'certificates',
    `
      <div class="section-head">
        <h2 data-i18n="certificates.heading">${esc(ui.certificates.heading)}</h2>
        <span data-i18n="certificates.meta">${esc(ui.certificates.meta)}</span>
      </div>
      <div id="certificates-grid" class="certificates-grid">${s.certGrid}</div>
    `
  );
  html = replaceSectionById(
    html,
    'hobbies',
    `
      <div class="section-head">
        <h2 data-i18n="hobbies.heading">${esc(ui.hobbies.heading)}</h2>
        <span data-i18n="hobbies.meta">${esc(ui.hobbies.meta)}</span>
      </div>
      <p class="hobby-note" data-i18n="hobbies.note">${esc(ui.hobbies.note)}</p>

      <div id="hobby-tabs" class="hobby-tabs" role="tablist" data-i18n-aria="aria.hobbyTabs" aria-label="${esc(ui.aria.hobbyTabs)}">${s.hobbyTabs}</div>
      <div id="hobby-panel" class="hobby-panel" role="tabpanel" aria-labelledby="hobby-tab-${esc(PORTFOLIO_DATA.hobbies[0].id)}">${s.hobbyPanel}</div>
    `
  );

  await fs.writeFile(INDEX_PATH, html, 'utf8');
  console.log(`[prerender] Cleanly rebuilt index.html (${(html.length / 1024).toFixed(1)}KB)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
