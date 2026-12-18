import { PORTFOLIO_DATA } from './data.js';
import { I18nManager } from './i18n.js';
import { initAnimations, runViewTransition, getMotionMode } from './animations.js';

const THEME_STORAGE_KEY = 'aryandita-theme-v2';
const MOTION_STORAGE_KEY = 'aryandita-motion';
const MOTION_ORDER = ['full', 'gentle', 'off'];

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
    harmGain.gain.exponentialRampToValueAtTime(0.035, now + 0.01);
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

function buildCoverMockupHtml(variant) {
  if (variant === 'trilogy') {
    return `
      <div class="cover-mockup" aria-hidden="true">
        <div class="mock-spines">
          <div class="mock-book">
            <span class="mock-book-vol">VOL I · 128P</span>
            <span class="mock-book-name">Qioulet Disaster</span>
          </div>
          <div class="mock-book">
            <span class="mock-book-vol">VOL II · 84P</span>
            <span class="mock-book-name">Eclipse Magic</span>
          </div>
          <div class="mock-book">
            <span class="mock-book-vol">VOL III · 85P</span>
            <span class="mock-book-name">Fractured Horizon</span>
          </div>
        </div>
      </div>
    `;
  }

  if (variant === 'journey') {
    return `
      <div class="cover-mockup" aria-hidden="true">
        <div class="mock-folio-list">
          <div class="mock-folio-row"><strong>Agni's Journey</strong><span>Desa Adhill</span></div>
          <div class="mock-folio-row"><strong>Lisa's Journey</strong><span>Mystery</span></div>
          <div class="mock-folio-row"><strong>Aku dan Pilihan Terbaikku</strong><span>Anthology</span></div>
        </div>
      </div>
    `;
  }

  if (variant === 'aksara') {
    return `
      <div class="cover-mockup" aria-hidden="true">
        <div class="mock-aksara-row">
          <span class="mock-aksara-tile">ᬳ</span>
          <span class="mock-aksara-tile">ᬦ</span>
          <span class="mock-aksara-tile">ᬘ</span>
          <span class="mock-aksara-tile">ᬭ</span>
        </div>
        <span class="mock-aksara-caption">PASRAMAN AKSARA BALI · RINDIK HOBBY</span>
      </div>
    `;
  }

  if (variant === 'companion') {
    return `
      <div class="cover-mockup" aria-hidden="true">
        <div class="mock-terminal">
          <span class="accent">Sit With Me</span>
          <span>Nara &amp; Raka · Cozy Desktop Companion</span>
          <span>Focus Timer &amp; Café Booth Themes</span>
        </div>
      </div>
    `;
  }

  return `
    <div class="cover-mockup" aria-hidden="true">
      <div class="mock-terminal">
        <span class="accent">Community &amp; Server Hobbies</span>
        <span>Naura Hoshino V2 · Discord Bot Hobby</span>
        <span>Vermilion SMP · Community World</span>
      </div>
    </div>
  `;
}

function renderHobbyCover(item) {
  const mockup = buildCoverMockupHtml(item.coverVariant);
  if (!item.coverImage) {
    return mockup;
  }

  return `
    <img
      src="${escapeHtml(item.coverImage)}"
      alt="${escapeHtml(item.title)}"
      class="hobby-cover-img"
      loading="lazy"
      decoding="async"
      onerror="this.hidden=true;if(this.nextElementSibling)this.nextElementSibling.hidden=false;"
    >
    <div hidden style="height:100%">${mockup}</div>
  `;
}

function bindTablistKeyboard(container, selector) {
  if (!container) return;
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
    this.activeFilter = 'all';
    this.activeGreetingLang = 'bali';
    this.lastGreetingSlot = null;
    this.activeHobbyId = null;
    this.lastFocusedTrigger = null;
    this.animations = null;
    this.toastTimer = null;

    this.theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    this.motionMode = getMotionMode();
  }

  async start() {
    this.bindMetaLinks();
    this.bindMotionToggle();
    this.bindThemeToggle();
    this.bindLanguageToggle();
    this.bindHobbyFilters();
    this.bindModalEvents();
    this.bindCvModal();
    this.bindContactActions();
    this.bindMobileMenu();
    this.startClock();

    this.i18n.applyDomBindings();
    this.updateLangIndicators();
    this.updateMotionIndicator();
    this.renderAllDynamicSections();

    this.i18n.onBeforeChange(() => {
      if (this.animations) this.animations.beforeLangChange();
    });

    this.i18n.onChange(() => {
      this.updateLangIndicators();
      this.updateMotionIndicator();
      this.renderAllDynamicSections();
      if (this.activeHobbyId) {
        const current = PORTFOLIO_DATA.hobbies.find((h) => h.id === this.activeHobbyId);
        if (current) this.populateModal(current);
      }
      this.renderCvContent();
      if (this.animations) this.animations.afterLangChange();
    });

    this.animations = await initAnimations();

    const backToTop = document.getElementById('back-to-top');
    if (backToTop) {
      backToTop.addEventListener('click', () => this.animations.scrollToTarget(0));
    }
  }

  bindMetaLinks() {
    const { meta } = PORTFOLIO_DATA;
    const socialGithub = document.getElementById('social-github');
    const socialLinkedin = document.getElementById('social-linkedin');
    const cvLinkedin = document.getElementById('cv-linkedin-link');
    const cvDownload = document.getElementById('cv-download-link');
    const mailtoLink = document.getElementById('mailto-link');
    const emailText = document.getElementById('contact-email-text');
    const footerYear = document.getElementById('footer-year');

    if (socialGithub) socialGithub.href = meta.links.github;
    if (socialLinkedin) socialLinkedin.href = meta.links.linkedin;
    if (cvLinkedin) cvLinkedin.href = meta.links.linkedin;
    if (mailtoLink) mailtoLink.href = `mailto:${meta.email}`;
    if (emailText) emailText.textContent = meta.email;
    if (footerYear) footerYear.textContent = String(new Date().getFullYear());

    if (cvDownload && meta.assets && meta.assets.cvPdf) {
      cvDownload.href = meta.assets.cvPdf;
      cvDownload.removeAttribute('hidden');
    }

    const portraitImg = document.getElementById('hero-portrait-img');
    if (portraitImg && meta.assets && meta.assets.avatar) {
      portraitImg.src = meta.assets.avatar;
    }

    const detailImg = document.getElementById('philosophy-photo');
    if (detailImg && meta.assets && meta.assets.hospitalityDetail) {
      detailImg.src = meta.assets.hospitalityDetail;
    }
  }

  bindMotionToggle() {
    const btn = document.getElementById('motion-toggle');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const idx = MOTION_ORDER.indexOf(this.motionMode);
      const next = MOTION_ORDER[(idx + 1) % MOTION_ORDER.length];
      this.motionMode = next;
      document.documentElement.dataset.motion = next;

      try {
        window.localStorage.setItem(MOTION_STORAGE_KEY, next);
      } catch {
        // Ignore storage failure
      }

      this.updateMotionIndicator();
      if (this.animations) {
        this.animations.setMotionMode(next);
      }
      const modeLabel = this.i18n.t(`controls.motionModes.${next}`);
      this.showToast(`${this.i18n.t('controls.motionToast')}${modeLabel}`);
    });
  }

  updateMotionIndicator() {
    const labelEl = document.getElementById('motion-label');
    if (labelEl) {
      labelEl.textContent = this.i18n.t(`controls.motionModes.${this.motionMode}`);
    }
  }

  bindThemeToggle() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;

    const syncButton = () => {
      btn.setAttribute('aria-pressed', this.theme === 'dark' ? 'true' : 'false');
    };
    syncButton();

    btn.addEventListener('click', () => {
      this.theme = this.theme === 'light' ? 'dark' : 'light';
      document.documentElement.dataset.theme = this.theme;
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, this.theme);
      } catch {
        // Ignore storage failure
      }
      syncButton();
    });
  }

  bindLanguageToggle() {
    const btn = document.getElementById('lang-toggle');
    if (!btn) return;

    btn.addEventListener('click', () => {
      this.i18n.toggle();
    });
  }

  updateLangIndicators() {
    const lang = this.i18n.getLang();
    document.querySelectorAll('[data-lang-opt]').forEach((el) => {
      el.classList.toggle('is-active', el.getAttribute('data-lang-opt') === lang);
    });
  }

  renderAllDynamicSections() {
    const { meta } = PORTFOLIO_DATA;
    const locEl = document.getElementById('presence-location');
    const availEl = document.getElementById('presence-availability');
    if (locEl) locEl.textContent = this.i18n.pick(meta.location);
    if (availEl) availEl.textContent = this.i18n.pick(meta.availability);

    this.renderTrilingualGreeting();
    this.renderPillars();
    this.renderExperience();
    this.renderEducation();
    this.renderStrengths();
    this.renderHobbies();
    this.renderCvContent();
  }

  getBaliTimeInfo() {
    let hour = 9;
    let timeText = '09:00 WITA';
    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: PORTFOLIO_DATA.meta.timezone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).formatToParts(now);
      const hPart = parts.find((p) => p.type === 'hour')?.value || '09';
      const mPart = parts.find((p) => p.type === 'minute')?.value || '00';
      hour = Number(hPart) % 24;
      timeText = `${hPart}:${mPart} WITA`;
    } catch {
      // Safe fallback to morning shift
    }

    let slot = 'evening';
    if (hour >= 5 && hour < 11) slot = 'morning';
    else if (hour >= 11 && hour < 15) slot = 'midday';
    else if (hour >= 15 && hour < 18) slot = 'afternoon';

    return { slot, timeText };
  }

  renderTrilingualGreeting() {
    const card = document.getElementById('trilingual-greeting');
    const data = PORTFOLIO_DATA.trilingualGreeting;
    if (!card || !data) return;

    const { slot, timeText } = this.getBaliTimeInfo();
    this.lastGreetingSlot = slot;
    const shiftData = data.shifts[slot] || data.shifts.morning;
    const activeLang = data.tabs.some((t) => t.id === this.activeGreetingLang) ? this.activeGreetingLang : 'bali';
    const entry = shiftData[activeLang] || shiftData.bali;
    const shiftLabel = this.i18n.pick(shiftData.shiftLabel);

    const tabsHtml = data.tabs
      .map((tab) => {
        const isActive = tab.id === activeLang;
        return `
          <button
            type="button"
            role="tab"
            class="greeting-tab ${isActive ? 'is-active' : ''}"
            data-greeting-tab="${escapeHtml(tab.id)}"
            aria-selected="${isActive ? 'true' : 'false'}"
            tabindex="${isActive ? '0' : '-1'}"
          >
            ${escapeHtml(tab.label)}
          </button>
        `;
      })
      .join('');

    const scriptHtml = entry.script
      ? `<div class="greeting-script" lang="ban">${escapeHtml(entry.script)}</div>`
      : '';

    card.innerHTML = `
      <div class="greeting-header">
        <p class="greeting-eyebrow">${escapeHtml(this.i18n.pick(data.eyebrow))}</p>
        <span class="greeting-shift-pill tabular-nums">
          <span class="greeting-shift-dot" aria-hidden="true"></span>
          <span>${escapeHtml(shiftLabel)} · ${escapeHtml(timeText)}</span>
        </span>
      </div>
      <div class="greeting-tabs" role="tablist" aria-label="${escapeHtml(this.i18n.pick(data.eyebrow))}">
        ${tabsHtml}
      </div>
      <div class="greeting-panel" role="tabpanel">
        ${scriptHtml}
        <p class="greeting-salutation">${escapeHtml(entry.salutation)}</p>
        <p class="greeting-message">${escapeHtml(entry.message)}</p>
        <p class="greeting-context">${escapeHtml(this.i18n.pick(entry.context))}</p>
      </div>
    `;

    const tablist = card.querySelector('.greeting-tabs');
    bindTablistKeyboard(tablist, '.greeting-tab');

    card.querySelectorAll('.greeting-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLang = btn.getAttribute('data-greeting-tab');
        if (!nextLang || nextLang === this.activeGreetingLang) return;
        this.activeGreetingLang = nextLang;
        this.renderTrilingualGreeting();
        const refreshedBtn = document.querySelector(`[data-greeting-tab="${nextLang}"]`);
        if (refreshedBtn) refreshedBtn.focus();
      });
    });

    if (this.animations) {
      this.animations.bindDynamicInteractions(card);
    }
  }

  renderPillars() {
    const list = document.getElementById('pillars-list');
    if (!list) return;

    list.innerHTML = PORTFOLIO_DATA.philosophyPillars
      .map(
        (p) => `
        <article class="pillar-card">
          <span class="pillar-index">${escapeHtml(p.index)}</span>
          <h3 class="pillar-title">${escapeHtml(this.i18n.pick(p.title))}</h3>
          <p class="pillar-body">${escapeHtml(this.i18n.pick(p.body))}</p>
        </article>
      `
      )
      .join('');
  }

  renderExperience() {
    const list = document.getElementById('experience-list');
    if (!list) return;

    list.innerHTML = PORTFOLIO_DATA.experience
      .map((entry) => {
        const tags = (this.i18n.pick(entry.highlights) || [])
          .map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`)
          .join('');
        return `
          <li class="ledger-item">
            <div class="ledger-top">
              <h4 class="ledger-role">${escapeHtml(this.i18n.pick(entry.role))}</h4>
              <span class="ledger-period tabular-nums">${escapeHtml(this.i18n.pick(entry.period))}</span>
            </div>
            <p class="ledger-org">${escapeHtml(entry.org)}</p>
            <p class="ledger-summary">${escapeHtml(this.i18n.pick(entry.summary))}</p>
            <div class="tag-row">${tags}</div>
          </li>
        `;
      })
      .join('');
  }

  renderEducation() {
    const list = document.getElementById('education-list');
    if (!list) return;

    list.innerHTML = PORTFOLIO_DATA.education
      .map(
        (ed) => `
        <li class="ledger-item">
          <div class="ledger-top">
            <h4 class="ledger-role">${escapeHtml(this.i18n.pick(ed.program))}</h4>
            <span class="ledger-period tabular-nums">${escapeHtml(ed.period)}</span>
          </div>
          <p class="ledger-org">${escapeHtml(ed.institution)}</p>
          <p class="ledger-summary">${escapeHtml(this.i18n.pick(ed.detail))}</p>
        </li>
      `
      )
      .join('');
  }

  renderStrengths() {
    const grid = document.getElementById('strengths-grid');
    if (!grid) return;

    grid.innerHTML = PORTFOLIO_DATA.strengths
      .map((group) => {
        const items = group.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
        return `
          <article class="strength-card">
            <span class="strength-index">${escapeHtml(group.index)}</span>
            <h3 class="strength-title">${escapeHtml(this.i18n.pick(group.title))}</h3>
            <p class="strength-desc">${escapeHtml(this.i18n.pick(group.description))}</p>
            <ul class="strength-list">${items}</ul>
          </article>
        `;
      })
      .join('');
  }

  syncFilterPills() {
    document.querySelectorAll('.filter-pill').forEach((btn) => {
      const filter = btn.getAttribute('data-filter') || 'all';
      const active = filter === this.activeFilter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  bindHobbyFilters() {
    const bar = document.querySelector('.filter-bar');
    if (!bar) return;

    bindTablistKeyboard(bar, '.filter-pill');

    bar.querySelectorAll('.filter-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        const filter = pill.getAttribute('data-filter') || 'all';
        if (filter === this.activeFilter) return;

        this.activeFilter = filter;
        runViewTransition(() => {
          this.syncFilterPills();
          this.renderHobbies();
          const grid = document.getElementById('hobbies-grid');
          if (this.animations && grid) {
            this.animations.animateFilteredCards(grid);
          }
        });
      });
    });
  }

  renderHobbies() {
    const grid = document.getElementById('hobbies-grid');
    if (!grid) return;

    const filtered =
      this.activeFilter === 'all'
        ? PORTFOLIO_DATA.hobbies
        : PORTFOLIO_DATA.hobbies.filter((h) => h.category === this.activeFilter);

    const actionLabel = this.i18n.t('personal.cardAction');

    grid.innerHTML = filtered
      .map((item) => {
        const tags = (item.notes || [])
          .slice(0, 3)
          .map((n) => `<span class="tag-chip">${escapeHtml(n)}</span>`)
          .join('');

        return `
          <button type="button" class="hobby-card" data-hobby-id="${escapeHtml(item.id)}">
            <div class="hobby-cover">
              ${renderHobbyCover(item)}
              <div class="hobby-cover-meta">
                <span class="hobby-index tabular-nums">${escapeHtml(item.index)}</span>
                <span class="hobby-year tabular-nums">${escapeHtml(item.year)}</span>
              </div>
            </div>
            <h3 class="hobby-title">${escapeHtml(item.title)}</h3>
            <p class="hobby-tagline">${escapeHtml(this.i18n.pick(item.tagline))}</p>
            <div class="hobby-footer">
              <div class="tag-row">${tags}</div>
              <span class="hobby-action">${escapeHtml(actionLabel)} →</span>
            </div>
          </button>
        `;
      })
      .join('');

    grid.querySelectorAll('.hobby-card').forEach((card) => {
      card.addEventListener('click', () => {
        const id = card.getAttribute('data-hobby-id');
        if (id) this.openHobbyModal(id, card);
      });
    });

    if (this.animations) {
      this.animations.bindDynamicInteractions(grid);
    }
  }

  bindModalEvents() {
    const dialog = document.getElementById('hobby-modal');
    const closeBtn = document.getElementById('modal-close-btn');
    if (!dialog) return;

    if (closeBtn) {
      closeBtn.addEventListener('click', () => dialog.close());
    }

    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) {
        dialog.close();
      }
    });

    dialog.addEventListener('close', () => {
      this.activeHobbyId = null;
      if (this.animations) this.animations.resumeScroll();
      if (this.lastFocusedTrigger && typeof this.lastFocusedTrigger.focus === 'function') {
        this.lastFocusedTrigger.focus();
      }
      this.lastFocusedTrigger = null;
    });
  }

  openHobbyModal(hobbyId, triggerEl) {
    const dialog = document.getElementById('hobby-modal');
    const item = PORTFOLIO_DATA.hobbies.find((h) => h.id === hobbyId);
    if (!dialog || !item) return;

    this.activeHobbyId = hobbyId;
    this.lastFocusedTrigger = triggerEl || document.activeElement;
    this.populateModal(item);

    if (this.animations) this.animations.pauseScroll();
    dialog.showModal();
    if (this.animations) this.animations.animateModalOpen(dialog);
  }

  populateModal(item) {
    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setText('modal-index', item.index);
    setText('modal-title', item.title);
    setText('modal-tagline', this.i18n.pick(item.tagline));
    setText('modal-context', this.i18n.pick(item.context));
    setText('modal-year', item.year);
    setText('modal-category', this.i18n.t(`personal.filters.${item.category}`));
    setText('modal-story', this.i18n.pick(item.story));
    setText('modal-craft', this.i18n.pick(item.craft));
    setText('modal-status', this.i18n.pick(item.status));

    const artwork = document.getElementById('modal-artwork');
    if (artwork) {
      artwork.innerHTML = renderHobbyCover(item);
    }

    const showcaseWrap = document.getElementById('modal-showcase');
    if (showcaseWrap) {
      this.renderShowcase(showcaseWrap, item);
      if (this.animations) {
        this.animations.bindDynamicInteractions(showcaseWrap);
      }
    }

    const notesWrap = document.getElementById('modal-notes');
    if (notesWrap) {
      notesWrap.innerHTML = (item.notes || [])
        .map((n) => `<span class="tag-chip">${escapeHtml(n)}</span>`)
        .join('');
    }

    const actionsWrap = document.getElementById('modal-actions');
    const liveLink = document.getElementById('modal-live-link');
    const githubLink = document.getElementById('modal-github-link');
    const hasLive = Boolean(item.links && item.links.live);
    const hasGithub = Boolean(item.links && item.links.github);

    if (liveLink) {
      liveLink.style.display = hasLive ? '' : 'none';
      if (hasLive) liveLink.href = item.links.live;
    }
    if (githubLink) {
      githubLink.style.display = hasGithub ? '' : 'none';
      if (hasGithub) githubLink.href = item.links.github;
    }
    if (actionsWrap) {
      actionsWrap.style.display = hasLive || hasGithub ? '' : 'none';
    }
  }

  renderShowcase(container, item) {
    const sc = item.showcase;
    if (!sc) {
      container.hidden = true;
      container.innerHTML = '';
      return;
    }

    container.hidden = false;
    const headerHtml = `
      <div class="showcase-head">
        <span class="showcase-eyebrow">${escapeHtml(this.i18n.t('personal.showcaseLabel'))}</span>
        <h3 class="showcase-title">${escapeHtml(this.i18n.pick(sc.title))}</h3>
      </div>
      <p class="showcase-hint">${escapeHtml(this.i18n.pick(sc.hint))}</p>
    `;

    if (sc.type === 'aksara') {
      const tiles = sc.glyphs
        .map(
          (g, i) => `
          <button type="button" class="aksara-tile ${i === 0 ? 'is-active' : ''}" data-glyph-idx="${i}">
            <span class="aksara-glyph">${escapeHtml(g.char)}</span>
            <span class="aksara-latin">${escapeHtml(g.latin)}</span>
          </button>
        `
        )
        .join('');
      const first = sc.glyphs[0];
      container.innerHTML = `
        ${headerHtml}
        <div class="aksara-grid">${tiles}</div>
        <div class="aksara-readout" id="aksara-readout">
          ${escapeHtml(first.char)} · ${escapeHtml(first.latin)}: ${escapeHtml(first.note)}
        </div>
      `;

      container.querySelectorAll('.aksara-tile').forEach((tile) => {
        tile.addEventListener('click', () => {
          const idx = Number(tile.getAttribute('data-glyph-idx'));
          const g = sc.glyphs[idx];
          if (!g) return;
          container.querySelectorAll('.aksara-tile').forEach((t) => t.classList.toggle('is-active', t === tile));
          const readout = container.querySelector('#aksara-readout');
          if (readout) {
            readout.textContent = `${g.char} · ${g.latin}: ${g.note}`;
          }
          playRindikNote(g.freq);
        });
      });
      return;
    }

    if (sc.type === 'companion') {
      const tabs = sc.tabs
        .map(
          (tab, i) => `
          <button type="button" class="showcase-tab ${i === 0 ? 'is-active' : ''}" data-comp-idx="${i}">
            ${escapeHtml(this.i18n.pick(tab.label))}
          </button>
        `
        )
        .join('');
      const previewImg = sc.previewImage
        ? `<div class="companion-preview-frame"><img src="${escapeHtml(sc.previewImage)}" alt="Sit With Me: Nara &amp; Raka 2D Characters" class="companion-preview-img" loading="lazy"></div>`
        : '';

      container.innerHTML = `
        ${headerHtml}
        ${previewImg}
        <div class="showcase-tabs">${tabs}</div>
        <div class="showcase-detail-card" id="companion-detail-card"></div>
      `;

      const renderTab = (idx) => {
        const t = sc.tabs[idx] || sc.tabs[0];
        const card = container.querySelector('#companion-detail-card');
        if (!card || !t) return;
        card.innerHTML = `
          <div class="showcase-detail-meta"><span>${escapeHtml(t.meta)}</span></div>
          <p>${escapeHtml(this.i18n.pick(t.detail))}</p>
        `;
      };
      renderTab(0);

      container.querySelectorAll('.showcase-tab').forEach((tab) => {
        tab.addEventListener('click', () => {
          const idx = Number(tab.getAttribute('data-comp-idx'));
          container.querySelectorAll('.showcase-tab').forEach((t) => t.classList.toggle('is-active', t === tab));
          renderTab(idx);
        });
      });
      return;
    }

    if (sc.type === 'trilogy') {
      const tabs = sc.books
        .map(
          (b, i) => `
          <button type="button" class="showcase-tab ${i === 0 ? 'is-active' : ''}" data-book-idx="${i}">
            ${escapeHtml(b.vol)}: ${escapeHtml(b.title)}
          </button>
        `
        )
        .join('');

      container.innerHTML = `
        ${headerHtml}
        <div class="showcase-tabs">${tabs}</div>
        <div class="showcase-detail-card" id="trilogy-detail-card"></div>
      `;

      const renderBook = (idx) => {
        const b = sc.books[idx] || sc.books[0];
        const card = container.querySelector('#trilogy-detail-card');
        if (!card || !b) return;
        card.innerHTML = `
          <div class="showcase-detail-meta">
            <span>${escapeHtml(b.words)}</span>
            <span>·</span>
            <span>${escapeHtml(b.pages)}</span>
            <span>·</span>
            <span>${escapeHtml(b.motif)}</span>
          </div>
          <p>${escapeHtml(this.i18n.pick(b.note))}</p>
        `;
      };
      renderBook(0);

      container.querySelectorAll('.showcase-tab').forEach((tab) => {
        tab.addEventListener('click', () => {
          const idx = Number(tab.getAttribute('data-book-idx'));
          container.querySelectorAll('.showcase-tab').forEach((t) => t.classList.toggle('is-active', t === tab));
          renderBook(idx);
        });
      });
      return;
    }

    if (sc.type === 'story-bible') {
      const tabs = sc.entries
        .map(
          (entry, i) => `
          <button type="button" class="showcase-tab ${i === 0 ? 'is-active' : ''}" data-story-idx="${i}">
            ${escapeHtml(entry.name)}
          </button>
        `
        )
        .join('');

      container.innerHTML = `
        ${headerHtml}
        <div class="showcase-tabs">${tabs}</div>
        <div class="showcase-detail-card" id="story-detail-card"></div>
      `;

      const renderEntry = (idx) => {
        const e = sc.entries[idx] || sc.entries[0];
        const card = container.querySelector('#story-detail-card');
        if (!card || !e) return;
        card.innerHTML = `
          <div class="showcase-detail-meta">
            <span>${escapeHtml(e.name)}</span>
            <span>·</span>
            <span>${escapeHtml(this.i18n.pick(e.genre))}</span>
          </div>
          <p>${escapeHtml(this.i18n.pick(e.detail))}</p>
        `;
      };
      renderEntry(0);

      container.querySelectorAll('.showcase-tab').forEach((tab) => {
        tab.addEventListener('click', () => {
          const idx = Number(tab.getAttribute('data-story-idx'));
          container.querySelectorAll('.showcase-tab').forEach((t) => t.classList.toggle('is-active', t === tab));
          renderEntry(idx);
        });
      });
      return;
    }

    if (sc.type === 'server-map') {
      const nodes = sc.layers
        .map(
          (layer) => `
          <div class="server-node-card">
            <strong>${escapeHtml(layer.label)}</strong>
            <span>${escapeHtml(layer.detail)}</span>
          </div>
        `
        )
        .join('');
      container.innerHTML = `${headerHtml}<div class="server-nodes">${nodes}</div>`;
    }
  }

  bindCvModal() {
    const dialog = document.getElementById('cv-modal');
    const closeBtn = document.getElementById('cv-close-btn');
    const printBtn = document.getElementById('cv-print-btn');
    if (!dialog) return;

    document.querySelectorAll('[data-open-cv]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        this.openCvModal(trigger);
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', () => dialog.close());
    }

    if (printBtn) {
      printBtn.addEventListener('click', () => {
        window.print();
      });
    }

    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) {
        dialog.close();
      }
    });

    dialog.addEventListener('close', () => {
      if (this.animations) this.animations.resumeScroll();
      if (this.lastFocusedTrigger && typeof this.lastFocusedTrigger.focus === 'function') {
        this.lastFocusedTrigger.focus();
      }
      this.lastFocusedTrigger = null;
    });
  }

  openCvModal(triggerEl) {
    const dialog = document.getElementById('cv-modal');
    if (!dialog) return;
    this.lastFocusedTrigger = triggerEl || document.activeElement;
    this.renderCvContent();
    if (this.animations) this.animations.pauseScroll();
    dialog.showModal();
    if (this.animations) this.animations.animateModalOpen(dialog);
  }

  renderCvContent() {
    const lang = this.i18n.getLang();
    const cv = PORTFOLIO_DATA.resume[lang] || PORTFOLIO_DATA.resume.en;
    const labels = PORTFOLIO_DATA.ui[lang]?.cv?.sections || PORTFOLIO_DATA.ui.en.cv.sections;
    const { meta } = PORTFOLIO_DATA;
    const avatarSrc = meta.assets && meta.assets.avatar;

    const expHtml = PORTFOLIO_DATA.experience
      .map(
        (item) => `
        <li>
          <div class="cv-item-top">
            <span>${escapeHtml(this.i18n.pick(item.role))}</span>
            <span class="cv-item-period tabular-nums">${escapeHtml(this.i18n.pick(item.period))}</span>
          </div>
          <div class="cv-item-org">${escapeHtml(item.org)}</div>
          <p class="cv-item-desc">${escapeHtml(this.i18n.pick(item.summary))}</p>
        </li>
      `
      )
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

    const sheetInnerHtml = `
      <div class="cv-header">
        <div class="cv-header-main">
          <h2 id="cv-modal-title" class="cv-name">${escapeHtml(meta.name)}</h2>
          <p class="cv-headline">${escapeHtml(cv.headline)}</p>
          <p class="cv-contact-line">${escapeHtml(cv.location)} · ${escapeHtml(meta.email)} · https://${escapeHtml(meta.domain)}</p>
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

      <div class="cv-columns">
        <div>
          <h3 class="cv-section-title">${escapeHtml(labels.competencies)}</h3>
          <ul class="cv-bullets">${compHtml}</ul>
        </div>
        <div>
          <h3 class="cv-section-title">${escapeHtml(labels.languages)}</h3>
          <ul class="cv-bullets">${langHtml}</ul>
        </div>
      </div>

      <div>
        <h3 class="cv-section-title">${escapeHtml(labels.interests)}</h3>
        <p class="cv-summary">${escapeHtml(cv.interests)}</p>
      </div>
    `;

    const modalSheet = document.getElementById('cv-sheet');
    const printResume = document.getElementById('print-resume');
    if (modalSheet) modalSheet.innerHTML = sheetInnerHtml;
    if (printResume) {
      printResume.innerHTML = `<div class="cv-sheet">${sheetInnerHtml.replace('id="cv-modal-title"', '')}</div>`;
    }
  }

  bindContactActions() {
    const copyBtn = document.getElementById('copy-email-btn');
    const badge = document.getElementById('copy-email-badge');
    if (!copyBtn) return;

    copyBtn.addEventListener('click', async () => {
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
        if (badge) badge.textContent = this.i18n.t('contact.emailCopied');
        this.showToast(`${this.i18n.t('contact.toastCopied')}${email}`);
        window.setTimeout(() => {
          if (badge) badge.textContent = this.i18n.t('contact.copyEmail');
        }, 2200);
      }
    });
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
    }, 2600);
  }

  bindMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-drawer');
    if (!btn || !drawer) return;

    const setOpen = (open) => {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute(
        'aria-label',
        this.i18n.t(open ? 'nav.menuClose' : 'nav.menuOpen')
      );
      if (open) {
        drawer.removeAttribute('hidden');
      } else {
        drawer.setAttribute('hidden', '');
      }
    };

    btn.addEventListener('click', () => {
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    drawer.querySelectorAll('a, button').forEach((item) => {
      item.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        btn.focus();
      }
    });
  }

  startClock() {
    const headerClock = document.getElementById('header-clock');
    const footerClock = document.getElementById('local-clock');
    if (!headerClock && !footerClock) return;

    const update = () => {
      const { slot, timeText } = this.getBaliTimeInfo();
      if (headerClock) headerClock.textContent = timeText;
      if (footerClock) footerClock.textContent = timeText;
      if (this.lastGreetingSlot && this.lastGreetingSlot !== slot) {
        this.renderTrilingualGreeting();
      } else {
        const shiftPill = document.querySelector('.greeting-shift-pill span:last-child');
        const shiftData = PORTFOLIO_DATA.trilingualGreeting?.shifts?.[slot];
        if (shiftPill && shiftData) {
          shiftPill.textContent = `${this.i18n.pick(shiftData.shiftLabel)} · ${timeText}`;
        }
      }
    };

    update();
    window.setInterval(update, 30000);
  }
}

const app = new PortfolioApp();
app.start();
