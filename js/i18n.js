import { PORTFOLIO_DATA } from './data.js';

const STORAGE_KEY = 'aryandita-lang';

function resolveKey(obj, path) {
  return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

export class I18nManager {
  constructor() {
    const saved = this.readStorage();
    this.lang = saved === 'id' || saved === 'en' ? saved : 'en';
    this.beforeListeners = new Set();
    this.listeners = new Set();
    document.documentElement.lang = this.lang;
  }

  readStorage() {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  }

  writeStorage(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }

  getLang() {
    return this.lang;
  }

  t(keyPath) {
    const dictionary = PORTFOLIO_DATA.ui[this.lang] || PORTFOLIO_DATA.ui.en;
    const value = resolveKey(dictionary, keyPath);
    if (value !== undefined) return value;
    return resolveKey(PORTFOLIO_DATA.ui.en, keyPath) ?? keyPath;
  }

  pick(localized) {
    if (typeof localized === 'string') return localized;
    if (!localized || typeof localized !== 'object') return '';
    return localized[this.lang] ?? localized.en ?? '';
  }

  onBeforeChange(callback) {
    this.beforeListeners.add(callback);
    return () => this.beforeListeners.delete(callback);
  }

  onChange(callback) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  setLang(nextLang, { animate = true } = {}) {
    if (nextLang !== 'en' && nextLang !== 'id') return;
    if (nextLang === this.lang && document.documentElement.lang === nextLang) {
      this.applyDomBindings();
      return;
    }

    this.lang = nextLang;
    this.writeStorage(nextLang);
    document.documentElement.lang = nextLang;

    const motionOff = document.documentElement.dataset.motion === 'off';
    const commit = () => {
      this.beforeListeners.forEach((cb) => cb(this.lang));
      this.applyDomBindings();
      this.notify();
    };

    if (animate && !motionOff) {
      document.body.classList.add('lang-transitioning');
      window.setTimeout(() => {
        commit();
        document.body.classList.remove('lang-transitioning');
      }, 110);
    } else {
      commit();
    }
  }

  toggle() {
    this.setLang(this.lang === 'en' ? 'id' : 'en');
  }

  applyDomBindings() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!key) return;
      el.textContent = this.t(key);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (!key) return;
      el.setAttribute('aria-label', this.t(key));
    });

    const title = this.t('metaTitle');
    if (title) document.title = title;

    const descMeta = document.querySelector('meta[name="description"]');
    const desc = this.t('metaDescription');
    if (descMeta && desc) descMeta.setAttribute('content', desc);
  }

  notify() {
    this.listeners.forEach((cb) => cb(this.lang));
  }
}
