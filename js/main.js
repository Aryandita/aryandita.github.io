import { PORTFOLIO_DATA } from './data.js';
import { I18nManager } from './i18n.js';
import { initAnimations, runViewTransition, getMotionMode } from './animations.js';

const THEME_STORAGE_KEY = 'aryandita-theme-v2';
const MOTION_STORAGE_KEY = 'aryandita-motion';
const MOTION_ORDER = ['full', 'gentle', 'off'];

const CANDI_CORNER_SVG = `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M2 30V10H6V6H10V2H30" stroke="currentColor" stroke-width="1.4"/><path d="M6 30V14H10V10H14V6H30" stroke="currentColor" stroke-width="0.9" opacity="0.6"/><path d="M2 2H6V6H2V2Z" fill="currentColor" opacity="0.28"/><path d="M10 10L13 13L10 16L7 13L10 10Z" stroke="currentColor" stroke-width="0.95" opacity="0.8"/></svg>`;
const CANDI_MID_H_SVG = `<svg viewBox="0 0 44 10" fill="none" aria-hidden="true"><path d="M0 5H14M30 5H44" stroke="currentColor" stroke-width="0.9" opacity="0.5"/><path d="M22 1L27 5L22 9L17 5L22 1Z" stroke="currentColor" stroke-width="1.15" fill="var(--cert-mat-bg)"/><circle cx="22" cy="5" r="1.2" fill="currentColor"/></svg>`;
const CANDI_MID_V_SVG = `<svg viewBox="0 0 10 44" fill="none" aria-hidden="true"><path d="M5 0V14M5 30V44" stroke="currentColor" stroke-width="0.9" opacity="0.5"/><path d="M1 22L5 17L9 22L5 27L1 22Z" stroke="currentColor" stroke-width="1.15" fill="var(--cert-mat-bg)"/><circle cx="5" cy="22" r="1.2" fill="currentColor"/></svg>`;

function buildCandiFrameOrnaments() {
  return `
            <span class="cert-orn tl" aria-hidden="true">${CANDI_CORNER_SVG}</span>
            <span class="cert-orn tr" aria-hidden="true">${CANDI_CORNER_SVG}</span>
            <span class="cert-orn bl" aria-hidden="true">${CANDI_CORNER_SVG}</span>
            <span class="cert-orn br" aria-hidden="true">${CANDI_CORNER_SVG}</span>
            <span class="cert-mid top" aria-hidden="true">${CANDI_MID_H_SVG}</span>
            <span class="cert-mid bottom" aria-hidden="true">${CANDI_MID_H_SVG}</span>
            <span class="cert-mid-side left" aria-hidden="true">${CANDI_MID_V_SVG}</span>
            <span class="cert-mid-side right" aria-hidden="true">${CANDI_MID_V_SVG}</span>`;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function playRindikNote(freq) {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx || !freq) return;

  try {
    if (!playRindikNote.ctx) {
      playRindikNote.ctx = new AudioCtx();
    }
    const ctx = playRindikNote.ctx;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();
    const harmGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2.0, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.14, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.72);

    harmGain.gain.setValueAtTime(0.001, now);
    harmGain.gain.exponentialRampToValueAtTime(0.032, now + 0.01);
    harmGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.3);

    osc.connect(gain);
    harmonic.connect(harmGain);
    harmGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 0.75);
    harmonic.stop(now + 0.35);
  } catch {
    // Audio playback safely ignored if blocked
  }
}

function bindTablistKeyboard(container, selector) {
  if (!container || container.dataset.kbdBound === '1') return;
  container.dataset.kbdBound = '1';
  container.addEventListener('keydown', (e) => {
    const tabs = Array.from(container.querySelectorAll(selector));
    const idx = tabs.indexOf(document.activeElement);
    if (idx === -1) return;

    let nextIdx = idx;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = tabs.length - 1;
    else return;

    e.preventDefault();
    tabs[nextIdx].focus();
    tabs[nextIdx].click();
  });
}

class PortfolioApp {
  constructor() {
    this.i18n = new I18nManager();
    this.activeHobbyId = 'pasraman';
    this.activeCvMode = 'hospitality';
    this.demoIndexMap = { sitwithme: 0, pasraman: 0, 'lost-archive': 0 };
    this.liveAppActive = false;
    this.liveTheaterMode = false;
    this.omAudio = null;
    this.lastFocusedTrigger = null;
    this.animations = null;
    this.toastTimer = null;

    this.theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    this.motionMode = getMotionMode();
  }

  async start() {
    this.initIntroCurtain();
    this.bindMetaLinks();
    this.bindMotionToggle();
    this.bindThemeToggle();
    this.bindLanguageToggle();
    this.bindDeskAudio();
    this.bindCvModal();
    this.bindLightboxModal();
    this.bindCopyButtons();
    this.bindMobileMenu();
    this.startClock();

    this.i18n.applyDomBindings();
    this.updateLangIndicators();
    this.updateMotionIndicator();
    this.updateWhatsAppLinks();
    const isHydratedEn =
      this.i18n.getLang() === 'en' &&
      document.querySelectorAll('#certificates-grid .cert-card').length > 0;
    if (isHydratedEn) {
      this.bindCertificateCards();
      this.renderHobbies();
      this.renderCvContent();
      this.updateFooterYear();
    } else {
      this.renderAll();
    }

    this.i18n.onChange(() => {
      this.updateLangIndicators();
      this.updateMotionIndicator();
      this.updateWhatsAppLinks();
      this.renderAll();
      if (this.animations) this.animations.afterLangChange();
    });

    this.animations = await initAnimations();

    const backToTop = document.getElementById('back-to-top');
    if (backToTop) {
      backToTop.addEventListener('click', () => this.animations.scrollToTarget(0));
    }

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (!href || href === '#') return;
        const target = href === '#top' ? 0 : document.querySelector(href);
        if (target === null) return;
        e.preventDefault();
        if (this.animations) {
          this.animations.scrollToTarget(target);
        } else if (target === 0) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  bindMetaLinks() {
    const { meta } = PORTFOLIO_DATA;
    const setHref = (id, url) => {
      const el = document.getElementById(id);
      if (el && url) el.href = url;
    };
    setHref('hero-linkedin', meta.links.linkedin);
    setHref('social-linkedin', meta.links.linkedin);
    setHref('cv-linkedin-link', meta.links.linkedin);
    setHref('social-github', meta.links.github);
    setHref('footer-email-link', `mailto:${meta.email}`);
    setHref('hero-cv-download', meta.assets.cvPdf);
    setHref('cv-download-link', meta.assets.cvPdf);

    const footerEmail = document.getElementById('footer-email-link');
    if (footerEmail) footerEmail.textContent = meta.email;
    this.updateWhatsAppLinks();
  }

  updateWhatsAppLinks() {
    const rawNum = String(PORTFOLIO_DATA.meta.whatsappNumber || '').replace(/\D+/g, '');
    const msg = this.i18n.pick(PORTFOLIO_DATA.meta.whatsappPrefill) || '';
    const href = rawNum.length >= 8 ? `https://wa.me/${rawNum}?text=${encodeURIComponent(msg)}` : '';

    ['footer-whatsapp-btn', 'cv-whatsapp-link'].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (href) {
        el.href = href;
        el.removeAttribute('hidden');
      } else {
        el.removeAttribute('href');
        el.setAttribute('hidden', '');
      }
    });
  }

  bindMotionToggle() {
    const btn = document.getElementById('motion-toggle');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const idx = MOTION_ORDER.indexOf(this.motionMode);
      this.motionMode = MOTION_ORDER[(idx + 1) % MOTION_ORDER.length];
      document.documentElement.dataset.motion = this.motionMode;
      try {
        window.localStorage.setItem(MOTION_STORAGE_KEY, this.motionMode);
      } catch {
        // Ignore storage errors
      }
      this.updateMotionIndicator();
      if (this.animations) this.animations.setMotionMode(this.motionMode);
      this.showToast(`${this.i18n.t('controls.motionToast')}${this.i18n.t(`controls.motionModes.${this.motionMode}`)}`);
    });
  }

  updateMotionIndicator() {
    const label = document.getElementById('motion-label');
    const btn = document.getElementById('motion-toggle');
    const modeText = this.i18n.t(`controls.motionModes.${this.motionMode}`);
    if (label) {
      label.textContent = modeText;
    }
    if (btn) {
      btn.setAttribute('aria-label', `${modeText}: ${this.i18n.t('controls.motionToggle')}`);
    }
  }

  updateThemeMetaColor() {
    const meta = document.getElementById('meta-theme-color');
    if (meta) {
      meta.setAttribute('content', this.theme === 'dark' ? '#171513' : '#f3f1ec');
    }
  }

  bindThemeToggle() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.setAttribute('aria-pressed', this.theme === 'dark' ? 'true' : 'false');
    this.updateThemeMetaColor();
    btn.addEventListener('click', () => {
      const next = this.theme === 'dark' ? 'light' : 'dark';
      runViewTransition(() => {
        this.theme = next;
        document.documentElement.dataset.theme = next;
        btn.setAttribute('aria-pressed', next === 'dark' ? 'true' : 'false');
        this.updateThemeMetaColor();
        try {
          window.localStorage.setItem(THEME_STORAGE_KEY, next);
        } catch {
          // Ignore storage errors
        }
      });
    });
  }

  bindLanguageToggle() {
    const btn = document.getElementById('lang-toggle');
    if (!btn) return;
    btn.addEventListener('click', () => this.i18n.toggle());
  }

  updateLangIndicators() {
    const lang = this.i18n.getLang();
    document.querySelectorAll('[data-lang-opt]').forEach((el) => {
      el.classList.toggle('is-active', el.getAttribute('data-lang-opt') === lang);
    });
  }

  renderAll() {
    this.renderRegSlip();
    this.renderAbout();
    this.renderExperience();
    this.renderSkills();
    this.renderConciergePicks();
    this.renderHighlights();
    this.renderEducation();
    this.renderCertificates();
    this.renderHobbies();
    this.renderCvContent();
    this.updateFooterYear();
  }

  updateFooterYear() {
    const el = document.querySelector('[data-i18n="footer.rights"]');
    if (!el) return;
    const year = String(new Date().getFullYear());
    el.textContent = this.i18n.t('footer.rights').replace(/2026/, year);
  }

  renderConciergePicks() {
    const grid = document.getElementById('concierge-picks-grid');
    if (!grid) return;

    grid.innerHTML = (PORTFOLIO_DATA.conciergePicks || [])
      .map(
        (item) => `
        <article class="concierge-card">
          <span class="concierge-tag">${escapeHtml(this.i18n.pick(item.tag))}</span>
          <h3 class="concierge-title">${escapeHtml(this.i18n.pick(item.title))}</h3>
          <p class="concierge-desc">${escapeHtml(this.i18n.pick(item.desc))}</p>
        </article>
      `
      )
      .join('');
  }

  renderRegSlip() {
    const list = document.getElementById('reg-slip-rows');
    if (!list) return;
    const rows = this.i18n.t('regSlip.rows') || [];
    list.innerHTML = rows
      .map(
        (r) => `
        <div class="reg-row">
          <dt>${escapeHtml(r.label)}</dt>
          <dd>${escapeHtml(r.value)}</dd>
        </div>
      `
      )
      .join('');
  }

  renderExperience() {
    const stack = document.getElementById('experience-stack');
    if (!stack) return;

    stack.innerHTML = PORTFOLIO_DATA.experience
      .map((entry) => {
        const bullets = (this.i18n.pick(entry.responsibilities) || [])
          .map((item) => `<li>${escapeHtml(item)}</li>`)
          .join('');
        return `
        <article class="folio ${escapeHtml(entry.tone || '')}">
          <span class="folio-tab">${escapeHtml(this.i18n.pick(entry.tab))}</span>
          <div class="folio-sheet">
            <div class="folio-top">
              <h3 class="folio-role">${escapeHtml(this.i18n.pick(entry.role))}</h3>
              <span class="folio-period tabular-nums">${escapeHtml(this.i18n.pick(entry.period))}</span>
            </div>
            <p class="folio-org">${escapeHtml(entry.org)}</p>
            <p class="folio-desc">${escapeHtml(this.i18n.pick(entry.summary))}</p>
            ${bullets ? `<ul class="folio-bullets">${bullets}</ul>` : ''}
          </div>
        </article>
      `;
      })
      .join('');
  }

  renderSkills() {
    const host = document.getElementById('skills-folio');
    if (!host) return;

    const capCols = PORTFOLIO_DATA.capabilities
      .map(
        (grp) => `
        <div>
          <h3>${escapeHtml(this.i18n.pick(grp.title))}</h3>
          <ul>${(this.i18n.pick(grp.items) || []).map((i) => `<li>${escapeHtml(i)}</li>`).join('')}</ul>
        </div>
      `
      )
      .join('');

    host.innerHTML = `
      <article class="folio linen">
        <span class="folio-tab">${escapeHtml(this.i18n.t('skills.tab'))}</span>
        <div class="folio-sheet">
          <div class="cap-cols">${capCols}</div>
        </div>
      </article>
    `;
  }

  renderHighlights() {
    const grid = document.getElementById('highlights-grid');
    if (!grid) return;

    grid.innerHTML = (PORTFOLIO_DATA.highlights || [])
      .map(
        (item) => `
        <article class="highlight-card tone-${escapeHtml(item.tone || 'linen')}">
          <span class="highlight-tag">${escapeHtml(this.i18n.pick(item.tag))}</span>
          <h3 class="highlight-title">${escapeHtml(this.i18n.pick(item.title))}</h3>
          <p class="highlight-desc">${escapeHtml(this.i18n.pick(item.desc))}</p>
        </article>
      `
      )
      .join('');
  }

  renderEducation() {
    const host = document.getElementById('education-folio');
    if (!host) return;

    const eduRows = PORTFOLIO_DATA.education
      .map(
        (ed) => `
        <div class="edu-row">
          <strong>${escapeHtml(this.i18n.pick(ed.program))}</strong>
          <span class="tabular-nums">${escapeHtml(ed.institution)} · ${escapeHtml(this.i18n.pick(ed.period))}</span>
        </div>
      `
      )
      .join('');

    const credRows = (PORTFOLIO_DATA.credentials || [])
      .map(
        (cr) => `
        <div class="edu-row">
          <strong>${escapeHtml(this.i18n.pick(cr.title))}</strong>
          <span class="tabular-nums">${escapeHtml(cr.org)} · ${escapeHtml(this.i18n.pick(cr.period))}</span>
        </div>
      `
      )
      .join('');

    host.innerHTML = `
      <article class="folio sand">
        <span class="folio-tab">${escapeHtml(this.i18n.t('education.tab'))}</span>
        <div class="folio-sheet edu-cred-grid">
          <div>
            <h3 class="mini-label">${escapeHtml(this.i18n.t('education.eduCol'))}</h3>
            ${eduRows}
          </div>
          <div>
            <h3 class="mini-label">${escapeHtml(this.i18n.t('education.credCol'))}</h3>
            ${credRows}
          </div>
        </div>
      </article>
    `;
  }

  renderCertificates() {
    const grid = document.getElementById('certificates-grid');
    if (!grid) return;

    const items = PORTFOLIO_DATA.certificates || [];
    const zoomHint = this.i18n.t('certificates.zoomHint');

    grid.innerHTML = items
      .map((item) => {
        const title = this.i18n.pick(item.title);
        const category = this.i18n.pick(item.category);
        const year = this.i18n.pick(item.year);
        const caption = this.i18n.pick(item.caption);
        return `
        <button
          type="button"
          class="cert-card"
          data-cert-full="${escapeHtml(item.full)}"
          data-cert-caption="${escapeHtml(caption)}"
        >
          <div class="cert-frame-box">
            ${buildCandiFrameOrnaments()}
            <div class="cert-stage">
              <img
                src="${escapeHtml(item.thumb)}"
                alt="${escapeHtml(caption)}"
                width="640"
                height="480"
                loading="lazy"
                decoding="async"
              >
            </div>
          </div>
          <div class="cert-meta">
            <div class="cert-top-row">
              <span class="cert-badge">${escapeHtml(category)}</span>
              <span class="cert-year tabular-nums">${escapeHtml(year)}</span>
            </div>
            <h3 class="cert-title">${escapeHtml(title)}</h3>
            <p class="cert-issuer">${escapeHtml(item.issuer)}</p>
            <span class="cert-cta">${escapeHtml(zoomHint)} ↗</span>
          </div>
        </button>
      `;
      })
      .join('');

    this.bindCertificateCards();
  }

  bindCertificateCards() {
    const grid = document.getElementById('certificates-grid');
    if (!grid) return;
    grid.querySelectorAll('.cert-card').forEach((btn) => {
      if (btn.dataset.certBound === '1') return;
      btn.dataset.certBound = '1';
      btn.addEventListener('click', () => {
        this.openLightbox(
          btn.getAttribute('data-cert-full'),
          btn.getAttribute('data-cert-caption'),
          btn
        );
      });
    });
  }

  initIntroCurtain() {
    const curtain = document.getElementById('intro-curtain');
    if (!curtain) return;
    if (curtain.hasAttribute('hidden') && !document.documentElement.classList.contains('has-intro')) {
      return;
    }
    curtain.removeAttribute('hidden');

    let dismissed = false;
    let autoTimer = null;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') dismiss();
    };

    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      window.clearTimeout(autoTimer);
      document.removeEventListener('keydown', onKeyDown);
      curtain.classList.add('is-leaving');
      window.setTimeout(() => {
        curtain.setAttribute('hidden', '');
        curtain.classList.remove('is-leaving');
        document.documentElement.classList.remove('has-intro');
      }, 260);
    };

    curtain.addEventListener('click', dismiss, { once: true });
    document.addEventListener('keydown', onKeyDown);
    autoTimer = window.setTimeout(dismiss, 650);
  }

  bindDeskAudio() {
    const omBtn = document.getElementById('btn-play-om');
    const omLabel = document.getElementById('btn-play-om-label');
    const rindikBtn = document.getElementById('btn-play-rindik');

    const setOmState = (playing) => {
      if (omBtn) {
        omBtn.classList.toggle('is-playing', playing);
        omBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
      }
      if (omLabel) {
        omLabel.textContent = this.i18n.t(playing ? 'about.audioVoiceStop' : 'about.audioVoice');
      }
    };

    if (omBtn) {
      omBtn.addEventListener('click', () => {
        const audioSrc = PORTFOLIO_DATA.meta.assets?.omAudio;
        if (!audioSrc) return;
        if (!this.omAudio) {
          this.omAudio = new Audio(audioSrc);
          this.omAudio.preload = 'none';
          this.omAudio.addEventListener('ended', () => setOmState(false));
          this.omAudio.addEventListener('error', () => setOmState(false));
        }
        if (!this.omAudio.paused) {
          this.omAudio.pause();
          this.omAudio.currentTime = 0;
          setOmState(false);
          return;
        }
        this.omAudio.currentTime = 0;
        setOmState(true);
        const playPromise = this.omAudio.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => setOmState(false));
        }
      });
    }

    if (rindikBtn) {
      rindikBtn.addEventListener('click', () => {
        const notes = [523.25, 659.25, 783.99, 880.0];
        notes.forEach((freq, idx) => {
          window.setTimeout(() => playRindikNote(freq), idx * 135);
        });
      });
    }
  }

  renderAbout() {
    const titleEl = document.getElementById('about-hand');
    const bodyEl = document.getElementById('about-body');
    const omLabel = document.getElementById('btn-play-om-label');

    if (titleEl) {
      const lines = String(this.i18n.t('about.handTitle')).split('\n');
      titleEl.innerHTML = lines.map((l) => escapeHtml(l)).join('<br>');
    }
    if (bodyEl) {
      const paras = this.i18n.t('about.paragraphs') || [];
      bodyEl.innerHTML = paras.map((p) => `<p>${escapeHtml(p)}</p>`).join('');
    }
    if (omLabel) {
      const isPlaying = Boolean(this.omAudio && !this.omAudio.paused);
      omLabel.textContent = this.i18n.t(isPlaying ? 'about.audioVoiceStop' : 'about.audioVoice');
    }
  }

  renderHobbies(restoreFocusTab = false) {
    const tabsEl = document.getElementById('hobby-tabs');
    const panelEl = document.getElementById('hobby-panel');
    if (!tabsEl || !panelEl) return;

    const hobbies = PORTFOLIO_DATA.hobbies;
    const current = hobbies.find((h) => h.id === this.activeHobbyId) || hobbies[0];
    this.activeHobbyId = current.id;

    tabsEl.innerHTML = hobbies
      .map((h) => {
        const isActive = h.id === current.id;
        const logoImg = h.logo
          ? `<img src="${escapeHtml(h.logo)}" alt="" class="tab-logo" loading="lazy" decoding="async" aria-hidden="true">`
          : '';
        return `
          <button
            type="button"
            id="hobby-tab-${escapeHtml(h.id)}"
            role="tab"
            class="hobby-tab ${isActive ? 'is-active' : ''}"
            data-hobby-tab="${escapeHtml(h.id)}"
            aria-selected="${isActive ? 'true' : 'false'}"
            aria-controls="hobby-panel"
            tabindex="${isActive ? '0' : '-1'}"
          >
            ${logoImg}
            <span>${escapeHtml(h.shortLabel || h.title)}</span>
          </button>
        `;
      })
      .join('');

    panelEl.setAttribute('aria-labelledby', `hobby-tab-${current.id}`);

    bindTablistKeyboard(tabsEl, '.hobby-tab');

    tabsEl.querySelectorAll('.hobby-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextId = btn.getAttribute('data-hobby-tab');
        if (!nextId || nextId === this.activeHobbyId) return;
        this.activeHobbyId = nextId;
        this.liveAppActive = false;
        this.liveTheaterMode = false;
        this.renderHobbies(true);
      });
    });

    if (restoreFocusTab) {
      const refreshed = tabsEl.querySelector(`[data-hobby-tab="${current.id}"]`);
      if (refreshed) refreshed.focus();
    }

    const kindLabel =
      current.kind === 'writing'
        ? this.i18n.t('hobbies.writingLabel')
        : current.kind === 'game'
          ? this.i18n.t('hobbies.gameLabel')
          : this.i18n.t('hobbies.appLabel');

    const identityHtml = current.logo
      ? `<div class="hobby-identity">
           <img src="${escapeHtml(current.logo)}" alt="${escapeHtml(current.title)} logo" class="app-logo-large" loading="lazy" decoding="async">
           <div>
             <div class="hobby-eyebrow">${escapeHtml(current.year)} · ${escapeHtml(kindLabel)}</div>
             <h3 class="hobby-title">${escapeHtml(current.title)}</h3>
           </div>
         </div>`
      : `<div style="margin-bottom:0.85rem;">
           <div class="hobby-eyebrow">${escapeHtml(current.year)} · ${escapeHtml(kindLabel)}</div>
           <h3 class="hobby-title">${escapeHtml(current.title)}</h3>
         </div>`;

    const rawFacts = Array.isArray(current.facts) ? current.facts : this.i18n.pick(current.facts) || [];
    const factsHtml = rawFacts.map((f) => `<span>${escapeHtml(f)}</span>`).join('');
    let linkHtml = '';
    if (current.links && current.links.length) {
      linkHtml = `<div class="hobby-links-row">${current.links
        .map(
          (l) =>
            `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer" class="stamp-btn ${l.primary ? 'solid' : ''}">${escapeHtml(this.i18n.pick(l.label))} ↗</a>`
        )
        .join('')}</div>`;
    } else if (current.link) {
      linkHtml = `<div class="hobby-links-row"><a href="${escapeHtml(current.link)}" target="_blank" rel="noopener noreferrer" class="stamp-btn">${escapeHtml(this.i18n.t('hobbies.visitRepo'))} ↗</a></div>`;
    }

    const rindikHtml = current.glyphs
      ? `<div class="rindik-block">
           <p class="rindik-hint">${escapeHtml(this.i18n.t('hobbies.rindikHint'))}</p>
           <div class="glyph-row">
             ${current.glyphs
               .map(
                 (g) => `<button type="button" class="glyph-btn" data-freq="${g.freq}"><span class="glyph-char">${escapeHtml(g.char)}</span><span>${escapeHtml(g.latin)}</span></button>`
               )
               .join('')}
           </div>
         </div>`
      : '';

    let rightColumnHtml = '';
    if (current.demos && current.demos.length) {
      const idx = (this.demoIndexMap[current.id] ?? 0) % current.demos.length;
      const demo = current.demos[idx];
      const demoSrc = this.i18n.pick(demo.src);
      const warmClass = current.demoBg === 'warm' ? 'is-warm' : '';
      const hasMultiDemos = current.demos.length > 1;
      const isLive = Boolean(current.liveUrl && this.liveAppActive);
      const isTheater = Boolean(isLive && this.liveTheaterMode);
      const liveToggleHtml = current.liveUrl
        ? `<button type="button" id="demo-live-toggle" class="demo-live-btn" aria-pressed="${isLive ? 'true' : 'false'}">${isLive ? `← ${escapeHtml(this.i18n.t('hobbies.backToGalleryBtn'))}` : `▶ ${escapeHtml(this.i18n.t('hobbies.tryLiveBtn'))}`}</button>`
        : '';
      const theaterToggleHtml = isLive
        ? `<button type="button" id="demo-theater-toggle" class="demo-live-btn" aria-pressed="${isTheater ? 'true' : 'false'}">${isTheater ? `⤡ ${escapeHtml(this.i18n.t('hobbies.theaterCollapseBtn'))}` : `⤢ ${escapeHtml(this.i18n.t('hobbies.theaterExpandBtn'))}`}</button>`
        : '';

      if (isLive) {
        rightColumnHtml = `
          <div class="demo-gallery" aria-label="${escapeHtml(this.i18n.t('hobbies.demoLabel'))}">
            <div class="demo-gallery-head">
              <div class="demo-gallery-label">${escapeHtml(this.i18n.t('hobbies.demoLabel'))}</div>
              <div class="demo-head-actions">${theaterToggleHtml}${liveToggleHtml}</div>
            </div>
            <div class="demo-live-shell">
              <iframe
                class="demo-live-frame"
                src="${escapeHtml(current.liveUrl)}"
                title="${escapeHtml(current.title)} — ${escapeHtml(this.i18n.t('hobbies.demoLabel'))}"
                allow="autoplay"
              ></iframe>
              <div class="demo-live-bar">
                <span>${escapeHtml(this.i18n.t('hobbies.liveHint'))}</span>
                <a href="${escapeHtml(current.liveUrl.replace(/[?&]embed=1$/, ''))}" target="_blank" rel="noopener noreferrer" class="demo-live-ext">${escapeHtml(this.i18n.t('hobbies.openFullscreenBtn'))} ↗</a>
              </div>
            </div>
          </div>
        `;
      } else {
        rightColumnHtml = `
          <div class="demo-gallery" aria-label="${escapeHtml(this.i18n.t('hobbies.demoLabel'))}">
            <div class="demo-gallery-head">
              <div class="demo-gallery-label">${escapeHtml(this.i18n.t('hobbies.demoLabel'))}</div>
              ${liveToggleHtml}
            </div>
            <button type="button" class="demo-stage-btn ${warmClass}" id="demo-zoom-btn" data-zoom-src="${escapeHtml(demoSrc)}" data-zoom-cap="${escapeHtml(this.i18n.pick(demo.caption))}">
              <img src="${escapeHtml(demoSrc)}" alt="${escapeHtml(current.title)}: ${escapeHtml(this.i18n.pick(demo.label))}" class="hobby-preview-thumb" width="640" height="360" loading="lazy" decoding="async">
            </button>
            <div class="demo-bar">
              <p class="demo-caption"><strong>${hasMultiDemos ? `${idx + 1}/${current.demos.length} · ` : ''}${escapeHtml(this.i18n.pick(demo.label))}:</strong> ${escapeHtml(this.i18n.pick(demo.caption))}</p>
              ${hasMultiDemos ? `<div class="demo-nav">
                <button type="button" id="demo-prev">${escapeHtml(this.i18n.t('hobbies.prevBtn'))}</button>
                <button type="button" id="demo-next">${escapeHtml(this.i18n.t('hobbies.nextBtn'))}</button>
              </div>` : ''}
            </div>
            ${hasMultiDemos ? `<div class="demo-thumbs" style="--thumb-cols:${current.demos.length}" role="group" aria-label="${escapeHtml(this.i18n.t('aria.demoThumbs'))}">
              ${current.demos
                .map(
                  (d, i) => `
                  <button type="button" class="demo-thumb ${warmClass} ${i === idx ? 'is-active' : ''}" data-demo-idx="${i}" aria-label="${escapeHtml(this.i18n.pick(d.label))}">
                    <img src="${escapeHtml(this.i18n.pick(d.src))}" alt="" loading="lazy" decoding="async">
                  </button>
                `
                )
                .join('')}
            </div>` : ''}
            <div class="demo-zoom-hint">${escapeHtml(this.i18n.t('hobbies.zoomHint'))}</div>
          </div>
        `;
      }
    } else if (current.logo && current.id === 'naura-v2') {
      rightColumnHtml = `
        <div class="logo-showcase-card">
          <img src="${escapeHtml(current.logo)}" alt="${escapeHtml(current.title)} avatar" loading="lazy" decoding="async">
          <p>${escapeHtml(this.i18n.t('hobbies.nauraNote'))}</p>
        </div>
      `;
    } else if (current.volumes && current.volumes.length) {
      rightColumnHtml = `
        <div class="volume-stack">
          ${current.volumes
            .map(
              (v) => `
              <div class="volume-row">
                <div class="volume-row-tag">${escapeHtml(this.i18n.pick(v.vol))}</div>
                <div class="volume-row-title">${escapeHtml(v.title)}</div>
                <div class="volume-row-meta">${escapeHtml(this.i18n.pick(v.detail))}</div>
              </div>
            `
            )
            .join('')}
        </div>
      `;
    }

    const theaterClass = current.liveUrl && this.liveAppActive && this.liveTheaterMode ? 'is-theater' : '';
    panelEl.innerHTML = `
      <div class="hobby-panel-grid ${theaterClass}">
        <div>
          ${identityHtml}
          <p class="hobby-summary">${escapeHtml(this.i18n.pick(current.summary))}</p>
          <div class="hobby-facts">${factsHtml}</div>
          ${linkHtml}
          ${rindikHtml}
        </div>
        <div>${rightColumnHtml}</div>
      </div>
    `;

    if (restoreFocusTab && getMotionMode() !== 'off' && typeof panelEl.animate === 'function') {
      panelEl.animate(
        [
          { opacity: 0, transform: 'translateY(6px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        { duration: 200, easing: 'ease-out' }
      );
    }

    panelEl.querySelectorAll('[data-freq]').forEach((btn) => {
      btn.addEventListener('click', () => playRindikNote(Number(btn.getAttribute('data-freq'))));
    });

    const liveToggleBtn = panelEl.querySelector('#demo-live-toggle');
    if (liveToggleBtn && current.liveUrl) {
      liveToggleBtn.addEventListener('click', () => {
        this.liveAppActive = !this.liveAppActive;
        if (!this.liveAppActive) this.liveTheaterMode = false;
        this.renderHobbies(false);
        const restored = panelEl.querySelector('#demo-live-toggle');
        if (restored) restored.focus();
      });
    }

    const theaterToggleBtn = panelEl.querySelector('#demo-theater-toggle');
    if (theaterToggleBtn && current.liveUrl) {
      theaterToggleBtn.addEventListener('click', () => {
        this.liveTheaterMode = !this.liveTheaterMode;
        this.renderHobbies(false);
        const restored = panelEl.querySelector('#demo-theater-toggle');
        if (restored) restored.focus();
      });
    }

    const updateDemoSlide = (nextIdx) => {
      if (!current.demos || !current.demos.length) return;
      const len = current.demos.length;
      const idx = ((nextIdx % len) + len) % len;
      this.demoIndexMap[current.id] = idx;
      const demo = current.demos[idx];
      const demoSrc = this.i18n.pick(demo.src);
      const capText = this.i18n.pick(demo.caption);
      const lblText = this.i18n.pick(demo.label);

      const stageBtn = panelEl.querySelector('#demo-zoom-btn');
      const stageImg = stageBtn ? stageBtn.querySelector('img') : null;
      const capEl = panelEl.querySelector('.demo-caption');
      if (stageBtn) {
        stageBtn.setAttribute('data-zoom-src', demoSrc);
        stageBtn.setAttribute('data-zoom-cap', capText);
      }
      if (stageImg) {
        stageImg.src = demoSrc;
        stageImg.alt = `${current.title}: ${lblText}`;
      }
      if (capEl) {
        capEl.innerHTML = `<strong>${idx + 1}/${len} · ${escapeHtml(lblText)}:</strong> ${escapeHtml(capText)}`;
      }
      panelEl.querySelectorAll('[data-demo-idx]').forEach((thumb) => {
        thumb.classList.toggle('is-active', Number(thumb.getAttribute('data-demo-idx')) === idx);
      });
    };

    panelEl.querySelectorAll('[data-demo-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        updateDemoSlide(Number(btn.getAttribute('data-demo-idx')));
      });
    });

    const prevBtn = panelEl.querySelector('#demo-prev');
    const nextBtn = panelEl.querySelector('#demo-next');
    if (prevBtn && current.demos) {
      prevBtn.addEventListener('click', () => {
        updateDemoSlide((this.demoIndexMap[current.id] ?? 0) - 1);
      });
    }
    if (nextBtn && current.demos) {
      nextBtn.addEventListener('click', () => {
        updateDemoSlide((this.demoIndexMap[current.id] ?? 0) + 1);
      });
    }

    const zoomBtn = panelEl.querySelector('#demo-zoom-btn');
    if (zoomBtn) {
      zoomBtn.addEventListener('click', () => {
        this.openLightbox(
          zoomBtn.getAttribute('data-zoom-src'),
          zoomBtn.getAttribute('data-zoom-cap'),
          zoomBtn
        );
      });
    }
  }

  bindCvModal() {
    const dialog = document.getElementById('cv-modal');
    const closeBtn = document.getElementById('cv-close-btn');
    const printBtn = document.getElementById('cv-print-btn');
    const modeTabs = document.getElementById('cv-mode-tabs');

    if (modeTabs) {
      bindTablistKeyboard(modeTabs, '.cv-mode-tab');
      modeTabs.querySelectorAll('.cv-mode-tab').forEach((tab) => {
        tab.addEventListener('click', () => {
          const nextMode = tab.getAttribute('data-cv-mode') === 'ats' ? 'ats' : 'hospitality';
          if (nextMode === this.activeCvMode) return;
          this.activeCvMode = nextMode;
          this.updateCvModeTabs();
          this.renderCvContent();
        });
      });
    }

    window.addEventListener('beforeprint', () => {
      this.renderCvContent();
    });

    document.addEventListener('click', (e) => {
      const trigger = e.target instanceof Element ? e.target.closest('[data-open-cv]') : null;
      if (!trigger) return;
      e.preventDefault();
      if (trigger.id === 'mobile-cv-btn') {
        const menuBtn = document.getElementById('mobile-menu-btn');
        const drawer = document.getElementById('mobile-drawer');
        if (menuBtn && drawer) {
          menuBtn.setAttribute('aria-expanded', 'false');
          menuBtn.setAttribute('aria-label', this.i18n.t('nav.menuOpen'));
          drawer.setAttribute('hidden', '');
        }
        this.openCvModal(menuBtn || trigger);
        return;
      }
      this.openCvModal(trigger);
    });

    if (closeBtn && dialog) {
      closeBtn.addEventListener('click', () => {
        if (dialog.open && typeof dialog.close === 'function') dialog.close();
        else dialog.removeAttribute('open');
      });
    }
    if (printBtn) {
      printBtn.addEventListener('click', () => {
        this.renderCvContent();
        window.print();
      });
    }
    if (dialog) {
      let startedOnBackdrop = false;
      const isOutsideShell = (e) => {
        if (e.target === dialog) return true;
        if (e.clientX === 0 && e.clientY === 0) return false;
        const shell = dialog.querySelector('.modal-shell');
        if (!shell) return false;
        const rect = shell.getBoundingClientRect();
        return e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom;
      };
      dialog.addEventListener('pointerdown', (e) => {
        startedOnBackdrop = isOutsideShell(e);
      });
      dialog.addEventListener('click', (e) => {
        if (startedOnBackdrop && isOutsideShell(e)) {
          dialog.close();
        }
        startedOnBackdrop = false;
      });
      dialog.addEventListener('close', () => {
        if (this.animations) this.animations.resumeScroll();
        if (this.lastFocusedTrigger && typeof this.lastFocusedTrigger.focus === 'function') {
          this.lastFocusedTrigger.focus();
        }
        this.lastFocusedTrigger = null;
      });
    }
  }

  openCvModal(triggerEl) {
    const dialog = document.getElementById('cv-modal');
    if (!dialog || dialog.open) return;
    this.lastFocusedTrigger = triggerEl || document.activeElement;
    this.renderCvContent();
    if (this.animations) this.animations.pauseScroll();
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    const closeBtn = document.getElementById('cv-close-btn');
    if (closeBtn && typeof closeBtn.focus === 'function') {
      closeBtn.focus({ preventScroll: true });
    }
    if (this.animations) this.animations.animateModalOpen(dialog);
  }

  bindLightboxModal() {
    const dialog = document.getElementById('lightbox-modal');
    const closeBtn = document.getElementById('lightbox-close-btn');
    if (!dialog) return;
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        if (dialog.open && typeof dialog.close === 'function') dialog.close();
        else dialog.removeAttribute('open');
      });
    }
    let startedOnBackdrop = false;
    const isOutsideShell = (e) => {
      if (e.target === dialog) return true;
      if (e.clientX === 0 && e.clientY === 0) return false;
      const shell = dialog.querySelector('.modal-shell');
      if (!shell) return false;
      const rect = shell.getBoundingClientRect();
      return e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom;
    };
    dialog.addEventListener('pointerdown', (e) => {
      startedOnBackdrop = isOutsideShell(e);
    });
    dialog.addEventListener('click', (e) => {
      if (startedOnBackdrop && isOutsideShell(e)) {
        dialog.close();
      }
      startedOnBackdrop = false;
    });
    dialog.addEventListener('close', () => {
      const img = document.getElementById('lightbox-img');
      if (img) {
        img.classList.remove('is-loaded');
        img.removeAttribute('src');
      }
      if (this.animations) this.animations.resumeScroll();
      if (this.lastFocusedTrigger && typeof this.lastFocusedTrigger.focus === 'function') {
        this.lastFocusedTrigger.focus();
      }
      this.lastFocusedTrigger = null;
    });
  }

  openLightbox(src, caption, triggerEl) {
    const dialog = document.getElementById('lightbox-modal');
    const img = document.getElementById('lightbox-img');
    const cap = document.getElementById('lightbox-caption');
    if (!dialog || !img || !src || dialog.open) return;
    this.lastFocusedTrigger = triggerEl || document.activeElement;
    img.classList.remove('is-loaded');
    const markLoaded = () => {
      if (img.getAttribute('src') === src) {
        img.classList.add('is-loaded');
      }
    };
    img.onload = markLoaded;
    img.onerror = markLoaded;
    img.src = src;
    img.alt = caption || 'Screenshot preview';
    if (img.complete && img.naturalWidth > 0) {
      window.requestAnimationFrame(markLoaded);
    }
    if (cap) cap.textContent = caption || '';
    if (this.animations) this.animations.pauseScroll();
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    const closeBtn = document.getElementById('lightbox-close-btn');
    if (closeBtn && typeof closeBtn.focus === 'function') {
      closeBtn.focus({ preventScroll: true });
    }
    if (this.animations) this.animations.animateModalOpen(dialog);
  }

  updateCvModeTabs() {
    const modeTabs = document.getElementById('cv-mode-tabs');
    const sheet = document.getElementById('cv-sheet');
    if (modeTabs) {
      modeTabs.querySelectorAll('.cv-mode-tab').forEach((tab) => {
        const isActive = tab.getAttribute('data-cv-mode') === this.activeCvMode;
        tab.classList.toggle('is-active', isActive);
        tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
        tab.setAttribute('tabindex', isActive ? '0' : '-1');
      });
    }
    if (sheet) {
      sheet.setAttribute('aria-labelledby', this.activeCvMode === 'ats' ? 'cv-tab-ats' : 'cv-tab-hospitality');
    }
  }

  renderCvContent() {
    const lang = this.i18n.getLang();
    const isAts = this.activeCvMode === 'ats';
    const cv = PORTFOLIO_DATA.resume[lang] || PORTFOLIO_DATA.resume.en;
    const labels = PORTFOLIO_DATA.ui[lang]?.cv?.sections || PORTFOLIO_DATA.ui.en.cv.sections;
    const { meta } = PORTFOLIO_DATA;
    const avatarSrc = !isAts ? meta.assets?.avatar || '' : '';

    this.updateCvModeTabs();

    const downloadLink = document.getElementById('cv-download-link');
    const downloadLabel = document.getElementById('cv-download-label');
    const heroDownloadLink = document.getElementById('hero-cv-download');
    const activeHospitalityPdf = lang === 'id' ? meta.assets.cvIdPdf : meta.assets.cvPdf;
    if (downloadLink) {
      downloadLink.href = isAts ? meta.assets.cvAtsPdf : activeHospitalityPdf;
    }
    if (heroDownloadLink) {
      heroDownloadLink.href = activeHospitalityPdf;
    }
    if (downloadLabel) {
      downloadLabel.textContent = this.i18n.t(isAts ? 'cv.downloadAts' : 'cv.downloadHospitality');
    }

    const expHtml = PORTFOLIO_DATA.experience
      .map((item) => {
        const bullets = (this.i18n.pick(item.responsibilities) || [])
          .map((b) => `<li>${escapeHtml(b)}</li>`)
          .join('');
        return `
        <li>
          <div class="cv-item-top">
            <span>${escapeHtml(this.i18n.pick(item.role))}</span>
            <span class="cv-item-period tabular-nums">${escapeHtml(this.i18n.pick(item.period))}</span>
          </div>
          <div class="cv-item-org">${escapeHtml(item.org)}</div>
          <p class="cv-item-desc">${escapeHtml(this.i18n.pick(item.summary))}</p>
          ${bullets ? `<ul class="cv-item-bullets">${bullets}</ul>` : ''}
        </li>
      `;
      })
      .join('');

    const eduHtml = cv.education
      .map(
        (ed) => `
        <li>
          <div class="cv-item-top">
            <span>${escapeHtml(ed.program)}</span>
            <span class="cv-item-period tabular-nums">${escapeHtml(ed.period)}</span>
          </div>
          <div class="cv-item-org">${escapeHtml(ed.institution)}</div>
          <p class="cv-item-desc">${escapeHtml(ed.detail)}</p>
        </li>
      `
      )
      .join('');

    const compHtml = cv.competencies.map((c) => `<li>${escapeHtml(c)}</li>`).join('');
    const langHtml = cv.languages
      .map((l) => `<li><strong>${escapeHtml(l.name)}</strong> · ${escapeHtml(l.level)}</li>`)
      .join('');
    const avatarHtml = avatarSrc
      ? `<img src="${escapeHtml(avatarSrc)}" alt="${escapeHtml(meta.name)}" class="cv-avatar" decoding="async">`
      : '';

    const skillsSectionHtml = isAts
      ? `
      <div>
        <h3 class="cv-section-title">${escapeHtml(labels.competencies)}</h3>
        <ul class="cv-bullets">${compHtml}</ul>
      </div>
      <div>
        <h3 class="cv-section-title">${escapeHtml(labels.languages)}</h3>
        <ul class="cv-bullets">${langHtml}</ul>
      </div>`
      : `
      <div class="cv-columns">
        <div>
          <h3 class="cv-section-title">${escapeHtml(labels.competencies)}</h3>
          <ul class="cv-bullets">${compHtml}</ul>
        </div>
        <div>
          <h3 class="cv-section-title">${escapeHtml(labels.languages)}</h3>
          <ul class="cv-bullets">${langHtml}</ul>
        </div>
      </div>`;

    const linkedinPrintDisplay = cv.linkedinDisplay || 'linkedin.com/in/aryandita-praftian-00032732a';
    const availabilityHtml = isAts && cv.availability
      ? `<p class="cv-availability">${escapeHtml(cv.availability)}</p>`
      : '';

    const buildSheetHtml = (headingId, linkedinText) => `
      <div class="cv-header">
        <div class="cv-header-main">
          <h2 ${headingId ? `id="${headingId}"` : ''} class="cv-name">${escapeHtml(meta.name)}</h2>
          <p class="cv-headline">${escapeHtml(cv.headline)}</p>
          <p class="cv-contact-line">${escapeHtml(cv.location)} · <a href="mailto:${escapeHtml(meta.email)}">${escapeHtml(meta.email)}</a> · <a href="https://${escapeHtml(meta.domain)}" target="_blank" rel="noopener noreferrer">${escapeHtml(meta.domain)}</a> · <a href="${escapeHtml(meta.links.linkedin)}" target="_blank" rel="noopener noreferrer">${escapeHtml(linkedinText)}</a></p>
          ${availabilityHtml}
        </div>
        ${avatarHtml}
      </div>
      <div>
        <h3 class="cv-section-title">${escapeHtml(labels.summary)}</h3>
        <p class="cv-summary">${escapeHtml(cv.summary)}</p>
      </div>
      <div>
        <h3 class="cv-section-title">${escapeHtml(labels.experience)}</h3>
        <ul class="cv-list">${expHtml}</ul>
      </div>
      <div>
        <h3 class="cv-section-title">${escapeHtml(labels.education)}</h3>
        <ul class="cv-list">${eduHtml}</ul>
      </div>
      ${skillsSectionHtml}
      <div>
        <h3 class="cv-section-title">${escapeHtml(labels.interests)}</h3>
        <p class="cv-summary">${escapeHtml(cv.interests)}</p>
      </div>
    `;

    const modalSheet = document.getElementById('cv-sheet');
    const printResume = document.getElementById('print-resume');
    if (modalSheet) {
      modalSheet.classList.toggle('is-ats', isAts);
      modalSheet.setAttribute('data-cv-mode', this.activeCvMode);
      modalSheet.innerHTML = buildSheetHtml('cv-modal-title', 'LinkedIn ↗');
    }
    if (printResume) {
      printResume.innerHTML = `<div class="cv-sheet ${isAts ? 'is-ats' : ''}">${buildSheetHtml('', linkedinPrintDisplay)}</div>`;
    }
  }

  bindCopyButtons() {
    const bindOne = (btnId, labelElId) => {
      const btn = document.getElementById(btnId);
      if (!btn) return;
      btn.addEventListener('click', async () => {
        const email = PORTFOLIO_DATA.meta.email;
        let copied = false;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          try {
            await navigator.clipboard.writeText(email);
            copied = true;
          } catch {
            copied = false;
          }
        }
        if (!copied) {
          const helper = document.createElement('textarea');
          helper.value = email;
          helper.setAttribute('readonly', '');
          helper.style.position = 'fixed';
          helper.style.opacity = '0';
          document.body.appendChild(helper);
          helper.select();
          try {
            copied = document.execCommand('copy');
          } catch {
            copied = false;
          }
          document.body.removeChild(helper);
        }
        if (copied) {
          const labelTarget = labelElId ? document.getElementById(labelElId) : btn;
          const prevKey = btnId === 'hero-copy-email' ? 'hero.ctaCopy' : 'contact.copyBtn';
          if (labelTarget) labelTarget.textContent = this.i18n.t('hero.ctaCopied');
          this.showToast(`${this.i18n.t('contact.toastCopied')}${email}`);
          window.setTimeout(() => {
            if (labelTarget) labelTarget.textContent = this.i18n.t(prevKey);
          }, 2000);
        }
      });
    };

    bindOne('hero-copy-email', 'hero-copy-label');
    bindOne('footer-copy-btn', null);
  }

  showToast(message) {
    const region = document.getElementById('toast-region');
    if (!region) return;
    region.innerHTML = `<div class="toast-pill">${escapeHtml(message)}</div>`;
    const pill = region.querySelector('.toast-pill');
    if (pill && this.animations) {
      this.animations.animateToast(pill);
    }
    window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      region.innerHTML = '';
    }, 2400);
  }

  bindMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-drawer');
    const header = document.querySelector('.site-header');
    const mainEl = document.getElementById('main-content');
    if (!btn || !drawer) return;

    const setOpen = (open) => {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', this.i18n.t(open ? 'nav.menuClose' : 'nav.menuOpen'));
      if (open) {
        drawer.removeAttribute('hidden');
        if (mainEl) mainEl.inert = true;
      } else {
        drawer.setAttribute('hidden', '');
        if (mainEl) mainEl.inert = false;
      }
    };

    btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
    drawer.querySelectorAll('a, button').forEach((item) => item.addEventListener('click', () => setOpen(false)));
    document.addEventListener('click', (e) => {
      if (btn.getAttribute('aria-expanded') === 'true' && header && !header.contains(e.target)) {
        setOpen(false);
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        btn.focus();
      }
    });
  }

  startClock() {
    const headerStatus = document.getElementById('header-status');
    const footerClock = document.getElementById('local-clock');
    if (!headerStatus && !footerClock) return;

    const update = () => {
      let timeText = 'UTC+8';
      const now = new Date();
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: PORTFOLIO_DATA.meta.timezone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(now);
        timeText = `${formatted} WITA`;
      } catch {
        timeText = 'UTC+8';
      }
      if (headerStatus) headerStatus.textContent = `BADUNG, BALI · ${timeText}`;
      if (footerClock) footerClock.textContent = timeText;
      const msUntilNextMinute = (60 - now.getSeconds()) * 1000 - now.getMilliseconds() + 250;
      window.setTimeout(update, Math.max(1000, msUntilNextMinute));
    };

    update();
  }
}

const app = new PortfolioApp();
app.start();
