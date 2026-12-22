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

export async function initAnimations() {
  const progressBar = document.getElementById('scroll-progress');
  const gsap = window.gsap || null;
  const ScrollTrigger = window.ScrollTrigger || null;
  const Lenis = window.Lenis || null;

  if (gsap && ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  let motionApi = null;
  try {
    motionApi = await import('https://cdn.jsdelivr.net/npm/motion@12.9.2/+esm');
  } catch {
    // Graceful fallback if Motion ESM CDN is unavailable
  }

  let lenis = null;
  let lenisTickerCb = null;
  let lenisFallbackRaf = null;
  let gsapCtx = null;
  let hasPlayedHero = false;
  const boundPress = new WeakSet();

  const updateScrollProgressAndNav = () => {
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const ratio = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    if (progressBar) {
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    const navLinks = document.querySelectorAll('[data-section-link]');
    const sections = document.querySelectorAll('[data-section]');
    const probeY = window.scrollY + window.innerHeight * 0.35;
    let activeId = '';

    sections.forEach((sec) => {
      if (probeY >= sec.offsetTop) {
        activeId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      const target = link.getAttribute('data-section-link');
      link.classList.toggle('is-active', target === activeId);
    });
  };

  const stopLenis = () => {
    if (lenisTickerCb && gsap) {
      gsap.ticker.remove(lenisTickerCb);
      lenisTickerCb = null;
    }
    if (lenisFallbackRaf !== null) {
      window.cancelAnimationFrame(lenisFallbackRaf);
      lenisFallbackRaf = null;
    }
    if (lenis) {
      lenis.destroy();
      lenis = null;
    }
  };

  const startLenis = () => {
    if (!Lenis || getMotionMode() !== 'full' || lenis) return;
    lenis = new Lenis({
      duration: 1.05,
      lerp: 0.1,
      smoothWheel: true,
      touchMultiplier: 1.25,
    });

    lenis.on('scroll', updateScrollProgressAndNav);

    if (gsap && ScrollTrigger) {
      lenis.on('scroll', ScrollTrigger.update);
      lenisTickerCb = (time) => {
        if (lenis) lenis.raf(time * 1000);
      };
      gsap.ticker.add(lenisTickerCb);
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => {
        if (!lenis) return;
        lenis.raf(time);
        lenisFallbackRaf = window.requestAnimationFrame(raf);
      };
      lenisFallbackRaf = window.requestAnimationFrame(raf);
    }
  };

  const setupGsap = () => {
    if (!gsap) return;
    if (gsapCtx) {
      gsapCtx.revert();
      gsapCtx = null;
    }

    const mode = getMotionMode();
    if (mode === 'off') {
      gsap.set('.hero-stagger, .folio, .notes-sheet, .highlight-card, .snapshot-card, .hobby-panel', { clearProps: 'all' });
      return;
    }

    const isGentle = mode === 'gentle';

    gsapCtx = gsap.context(() => {
      if (!hasPlayedHero) {
        hasPlayedHero = true;
        gsap.from('.hero-stagger', {
          y: isGentle ? 8 : 16,
          opacity: 0,
          duration: isGentle ? 0.42 : 0.65,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      if (!ScrollTrigger) return;

      const revealSelectors = ['.folio', '.notes-sheet', '.highlight-card', '.snapshot-card', '.hobby-panel'];
      revealSelectors.forEach((sel) => {
        const els = document.querySelectorAll(sel);
        if (!els.length) return;
        ScrollTrigger.batch(els, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) => {
            gsap.from(batch, {
              y: isGentle ? 8 : 18,
              opacity: 0,
              duration: isGentle ? 0.4 : 0.62,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            });
          },
        });
      });
    });
  };

  const bindDynamicInteractions = (root = document) => {
    if (!motionApi || !motionApi.animate || typeof motionApi.press !== 'function') return;
    const { animate, press } = motionApi;

    root
      .querySelectorAll('.stamp-btn, .ctrl-btn, .audio-chip, .hobby-tab, .glyph-btn, .demo-thumb, .back-top-btn')
      .forEach((el) => {
        if (boundPress.has(el)) return;
        boundPress.add(el);
        press(el, (target) => {
          if (getMotionMode() === 'off') return;
          animate(target, { scale: 0.965 }, { type: 'spring', stiffness: 420, damping: 28 });
          return () => {
            animate(target, { scale: 1 }, { type: 'spring', stiffness: 340, damping: 24 });
          };
        });
      });
  };

  const animateModalOpen = (dialogEl) => {
    if (!dialogEl || !motionApi || !motionApi.animate || getMotionMode() === 'off') return;
    const shell = dialogEl.querySelector('.modal-shell');
    if (!shell) return;
    motionApi.animate(
      shell,
      { opacity: [0, 1], y: [getMotionMode() === 'gentle' ? 8 : 14, 0], scale: [0.985, 1] },
      { type: 'spring', stiffness: 340, damping: 30 }
    );
  };

  const animateToast = (toastEl) => {
    if (!toastEl || !motionApi || !motionApi.animate || getMotionMode() === 'off') return;
    motionApi.animate(
      toastEl,
      { opacity: [0, 1], y: [10, 0] },
      { type: 'spring', stiffness: 380, damping: 26 }
    );
  };

  const refreshAll = () => {
    stopLenis();
    if (getMotionMode() === 'full') {
      startLenis();
    }
    setupGsap();
    bindDynamicInteractions(document);
    updateScrollProgressAndNav();
    if (ScrollTrigger) {
      window.setTimeout(() => ScrollTrigger.refresh(), 80);
    }
  };

  window.addEventListener('scroll', updateScrollProgressAndNav, { passive: true });
  window.addEventListener('resize', updateScrollProgressAndNav, { passive: true });

  refreshAll();

  return {
    setMotionMode() {
      refreshAll();
    },
    beforeLangChange() {},
    afterLangChange() {
      bindDynamicInteractions(document);
      if (ScrollTrigger) ScrollTrigger.refresh();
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
          lenis.scrollTo(target, { duration: 0.9 });
        } else {
          lenis.scrollTo(target, { offset: -82, duration: 0.9 });
        }
        return;
      }
      const behavior = getMotionMode() === 'off' ? 'auto' : 'smooth';
      if (target === 0 || typeof target === 'number') {
        window.scrollTo({ top: target, behavior });
      } else if (typeof target === 'string') {
        const el = document.querySelector(target);
        if (el) el.scrollIntoView({ behavior });
      } else if (target && typeof target.scrollIntoView === 'function') {
        target.scrollIntoView({ behavior });
      }
    },
    bindDynamicInteractions,
    animateModalOpen,
    animateToast,
  };
}
