export function getMotionMode() {
  const mode = document.documentElement.dataset.motion;
  return mode === 'off' || mode === 'gentle' ? mode : 'full';
}

export function runViewTransition(updateFn) {
  if (getMotionMode() !== 'off' && typeof document.startViewTransition === 'function') {
    document.startViewTransition(() => {
      updateFn();
    });
    return;
  }
  updateFn();
}

const REVEAL_SELECTOR = '.folio, .notes-sheet, .concierge-card, .highlight-card, .cert-card, .hobby-panel';
const NAV_PARENT_MAP = {
  hero: '',
  about: 'about',
  experience: 'experience',
  skills: 'skills',
  'concierge-picks': 'skills',
  highlights: 'skills',
  education: 'certificates',
  certificates: 'certificates',
  hobbies: 'hobbies',
  contact: 'contact',
};

export async function initAnimations() {
  const progressBar = document.getElementById('scroll-progress');
  const Lenis = window.Lenis || null;

  let lenis = null;
  let lenisRafId = null;
  let revealObserver = null;
  let scrollFrame = null;
  let hasPlayedHero = false;

  // Cached DOM references & section offsets (recomputed only on resize / lang change)
  let navLinks = Array.from(document.querySelectorAll('[data-section-link]'));
  let sectionCache = [];
  let maxScrollCache = 1;

  const isMotionDisabled = () => getMotionMode() === 'off';

  const measureSections = () => {
    navLinks = Array.from(document.querySelectorAll('[data-section-link]'));
    maxScrollCache = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    sectionCache = Array.from(document.querySelectorAll('[data-section]')).map((el) => ({
      id: el.id,
      top: el.offsetTop,
    }));
  };

  const updateScrollProgressAndNav = () => {
    const y = window.scrollY;
    const liveMax = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    maxScrollCache = liveMax;
    const ratio = Math.min(Math.max(y / liveMax, 0), 1);
    if (progressBar) {
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    let activeNavId = '';
    if (y >= liveMax - 6) {
      activeNavId = 'contact';
    } else {
      const probeY = y + window.innerHeight * 0.35;
      for (const sec of sectionCache) {
        if (probeY >= sec.top) {
          activeNavId = NAV_PARENT_MAP[sec.id] ?? sec.id;
        }
      }
    }

    for (const link of navLinks) {
      const target = link.getAttribute('data-section-link');
      link.classList.toggle('is-active', target === activeNavId);
    }
  };

  const revealEl = (el, delayMs = 0) => {
    if (!el) return;
    el.style.setProperty('--reveal-delay', delayMs > 0 ? `${delayMs}ms` : '0ms');
    el.classList.remove('reveal-pending');
    el.classList.add('reveal-visible');
    if (revealObserver) revealObserver.unobserve(el);
    if (delayMs > 0) {
      window.setTimeout(() => {
        el.style.removeProperty('--reveal-delay');
      }, 420 + delayMs);
    }
  };

  const revealAllImmediately = () => {
    document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
      el.style.removeProperty('--reveal-delay');
      el.classList.remove('reveal-pending');
      el.classList.add('reveal-visible');
    });
  };

  const sweepPendingReveals = () => {
    const pending = document.querySelectorAll('.reveal-pending');
    if (!pending.length) return;
    const vh = window.innerHeight || document.documentElement.clientHeight;
    let batchIdx = 0;
    pending.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh) {
        const delay = isMotionDisabled() ? 0 : Math.min(batchIdx, 5) * 55;
        revealEl(el, delay);
        batchIdx += 1;
      }
    });
  };

  const scheduleScrollWork = () => {
    if (scrollFrame !== null) return;
    scrollFrame = window.requestAnimationFrame(() => {
      scrollFrame = null;
      updateScrollProgressAndNav();
      sweepPendingReveals();
    });
  };

  const setupReveals = () => {
    if (revealObserver) {
      revealObserver.disconnect();
      revealObserver = null;
    }

    if (isMotionDisabled() || typeof IntersectionObserver !== 'function') {
      revealAllImmediately();
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries) => {
        const vh = window.innerHeight || document.documentElement.clientHeight;
        let enteringIdx = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < vh) {
            const delay = entry.isIntersecting ? Math.min(enteringIdx, 5) * 55 : 0;
            revealEl(entry.target, delay);
            enteringIdx += 1;
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -40px 0px' }
    );

    const vh = window.innerHeight || document.documentElement.clientHeight;
    document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= vh - 40) {
        el.classList.remove('reveal-pending');
        el.classList.add('reveal-visible');
      } else {
        el.classList.remove('reveal-visible');
        el.classList.add('reveal-pending');
        revealObserver.observe(el);
      }
    });
  };

  const stopLenis = () => {
    if (lenisRafId !== null) {
      window.cancelAnimationFrame(lenisRafId);
      lenisRafId = null;
    }
    if (lenis) {
      lenis.destroy();
      lenis = null;
    }
  };

  const startLenis = () => {
    if (!Lenis || getMotionMode() !== 'full' || lenis) return;
    lenis = new Lenis({
      duration: 1.0,
      lerp: 0.11,
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    const raf = (time) => {
      if (!lenis) return;
      lenis.raf(time);
      lenisRafId = window.requestAnimationFrame(raf);
    };
    lenisRafId = window.requestAnimationFrame(raf);
  };

  const setupHeroEntrance = () => {
    if (hasPlayedHero) return;
    hasPlayedHero = true;
    if (isMotionDisabled()) return;

    const isGentle = getMotionMode() === 'gentle';
    const offset = isGentle ? 6 : 10;
    document.querySelectorAll('.hero-stagger').forEach((el, idx) => {
      if (typeof el.animate !== 'function') return;
      const isLcpCandidate = el.matches('h1.hero-name, .strip-photo');
      if (isLcpCandidate) {
        el.animate(
          [
            { transform: 'translateY(6px)' },
            { transform: 'translateY(0)' },
          ],
          {
            duration: 220,
            easing: 'ease-out',
            fill: 'backwards',
          }
        );
        return;
      }
      el.animate(
        [
          { opacity: 0, transform: `translateY(${offset}px)` },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        {
          duration: isGentle ? 240 : 320,
          delay: idx * 35,
          easing: 'ease-out',
          fill: 'backwards',
        }
      );
    });
  };

  const animateModalOpen = (dialogEl) => {
    if (!dialogEl || isMotionDisabled()) return;
    const shell = dialogEl.querySelector('.modal-shell');
    if (!shell || typeof shell.animate !== 'function') return;
    const offset = getMotionMode() === 'gentle' ? 6 : 10;
    shell.animate(
      [
        { opacity: 0, transform: `translateY(${offset}px) scale(0.99)` },
        { opacity: 1, transform: 'translateY(0) scale(1)' },
      ],
      {
        duration: 240,
        easing: 'cubic-bezier(0.19, 1, 0.22, 1)',
      }
    );
  };

  const animateToast = (toastEl) => {
    if (!toastEl || isMotionDisabled() || typeof toastEl.animate !== 'function') return;
    toastEl.animate(
      [
        { opacity: 0, transform: 'translateY(8px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      {
        duration: 220,
        easing: 'cubic-bezier(0.19, 1, 0.22, 1)',
      }
    );
  };

  const refreshAll = () => {
    stopLenis();
    if (getMotionMode() === 'full') {
      startLenis();
    }
    setupHeroEntrance();
    setupReveals();
    measureSections();
    updateScrollProgressAndNav();
  };

  window.addEventListener('scroll', scheduleScrollWork, { passive: true });
  window.addEventListener(
    'resize',
    () => {
      measureSections();
      scheduleScrollWork();
    },
    { passive: true }
  );
  if (typeof ResizeObserver === 'function') {
    const bodyRo = new ResizeObserver(() => {
      measureSections();
    });
    bodyRo.observe(document.body);
  }

  refreshAll();

  return {
    setMotionMode() {
      refreshAll();
    },
    afterLangChange() {
      revealAllImmediately();
      measureSections();
      updateScrollProgressAndNav();
    },
    pauseScroll() {
      if (lenis) lenis.stop();
    },
    resumeScroll() {
      if (lenis) lenis.start();
    },
    scrollToTarget(target = 0) {
      if (lenis) {
        if (target === 0 || typeof target === 'number') {
          lenis.scrollTo(target, { duration: 0.75 });
        } else {
          lenis.scrollTo(target, { offset: -82, duration: 0.75 });
        }
        return;
      }
      const behavior = isMotionDisabled() ? 'instant' : 'smooth';
      if (target === 0 || typeof target === 'number') {
        window.scrollTo({ top: target, behavior });
      } else if (typeof target === 'string') {
        const el = document.querySelector(target);
        if (el) el.scrollIntoView({ behavior });
      } else if (target && typeof target.scrollIntoView === 'function') {
        target.scrollIntoView({ behavior });
      }
    },
    animateModalOpen,
    animateToast,
  };
}
