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
  const SplitText = window.SplitText || null;
  const Lenis = window.Lenis || null;

  if (gsap && ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }
  if (gsap && SplitText) {
    gsap.registerPlugin(SplitText);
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
  let heroSplit = null;
  let quoteSplit = null;
  let fallbackObserver = null;
  let hasPlayedHero = false;

  const boundPress = new WeakSet();
  const boundHover = new WeakSet();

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

  /* ---------------- Lenis Smooth Scroll ---------------- */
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
      duration: 1.15,
      lerp: 0.095,
      smoothWheel: true,
      touchMultiplier: 1.3,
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

  /* ---------------- GSAP ScrollTrigger & SplitText ---------------- */
  const revertSplits = () => {
    if (heroSplit) {
      heroSplit.revert();
      heroSplit = null;
    }
    if (quoteSplit) {
      quoteSplit.revert();
      quoteSplit = null;
    }
  };

  const setupFallbackObserver = () => {
    document.documentElement.classList.add('anim-fallback');
    if (fallbackObserver) {
      fallbackObserver.disconnect();
      fallbackObserver = null;
    }
    const targets = document.querySelectorAll('.reveal, .reveal-stagger');
    if (getMotionMode() === 'off' || typeof IntersectionObserver !== 'function') {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    fallbackObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            fallbackObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );
    targets.forEach((el) => {
      if (!el.classList.contains('is-visible')) fallbackObserver.observe(el);
    });
  };

  const setupQuoteReveal = (animateEntrance = true) => {
    if (!gsap) return;
    const quoteEl = document.querySelector('.editorial-quote');
    if (!quoteEl) return;

    if (quoteSplit) {
      quoteSplit.revert();
      quoteSplit = null;
    }

    if (getMotionMode() === 'off') return;

    if (SplitText) {
      quoteSplit = SplitText.create(quoteEl, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'split-line',
      });
      if (animateEntrance && ScrollTrigger && quoteSplit.lines.length) {
        gsap.from(quoteSplit.lines, {
          yPercent: 105,
          opacity: 0,
          duration: getMotionMode() === 'gentle' ? 0.55 : 0.85,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: quoteEl,
            start: 'top 88%',
            once: true,
          },
        });
      }
    } else if (animateEntrance && ScrollTrigger) {
      gsap.from(quoteEl, {
        y: 16,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: quoteEl,
          start: 'top 88%',
          once: true,
        },
      });
    }
  };

  const setupGsapChoreography = () => {
    if (!gsap) {
      setupFallbackObserver();
      return;
    }

    document.documentElement.classList.add('has-gsap');
    document.documentElement.classList.remove('anim-fallback');

    if (gsapCtx) {
      revertSplits();
      gsapCtx.revert();
      gsapCtx = null;
    }

    const mode = getMotionMode();
    const isOff = mode === 'off';
    const isGentle = mode === 'gentle';

    if (isOff) {
      document.documentElement.classList.remove('has-gsap-parallax');
      gsap.set('.reveal, .reveal-stagger, .hero-stagger, .chapter-line, #hero-portrait-img, #hero-spotlight-arch, #philosophy-photo', {
        clearProps: 'all',
      });
      return;
    }

    document.documentElement.classList.toggle('has-gsap-parallax', mode === 'full');

    gsapCtx = gsap.context(() => {
      // 1. Hero Entrance (runs once cleanly on initial load)
      if (!hasPlayedHero) {
        hasPlayedHero = true;
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle && SplitText) {
          heroSplit = SplitText.create(heroTitle, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'split-line',
          });
          gsap.from(heroSplit.lines, {
            yPercent: 105,
            opacity: 0,
            duration: isGentle ? 0.52 : 0.88,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          });
        }

        const heroStaggers = document.querySelectorAll('.hero-stagger:not(.hero-title)');
        if (heroStaggers.length) {
          gsap.from(heroStaggers, {
            y: isGentle ? 8 : 18,
            opacity: 0,
            duration: isGentle ? 0.48 : 0.76,
            stagger: 0.07,
            ease: 'power3.out',
            delay: 0.08,
            clearProps: 'transform,opacity',
          });
        }
      }

      if (!ScrollTrigger) return;

      // 2. Hairline Chapter Rules drawing outward
      document.querySelectorAll('.chapter-rule').forEach((rule) => {
        const lines = rule.querySelectorAll('.chapter-line');
        if (!lines.length) return;
        gsap.from(lines, {
          scaleX: 0,
          duration: isGentle ? 0.45 : 0.82,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: rule,
            start: 'top 90%',
            once: true,
          },
        });
      });

      // 3. Editorial Quote SplitText
      setupQuoteReveal(true);

      // 4. Subtle Photographic Parallax (±18px in Full mode)
      if (mode === 'full') {
        const heroImg = document.getElementById('hero-portrait-img');
        const heroArch = document.getElementById('hero-spotlight-arch');
        if (heroImg) {
          gsap.fromTo(
            heroImg,
            { y: 10 },
            {
              y: -14,
              ease: 'none',
              scrollTrigger: {
                trigger: '#hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 0.9,
              },
            }
          );
        }
        if (heroArch) {
          gsap.fromTo(
            heroArch,
            { y: -8 },
            {
              y: 12,
              ease: 'none',
              scrollTrigger: {
                trigger: '#hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 0.9,
              },
            }
          );
        }

        const detailImg = document.getElementById('philosophy-photo');
        if (detailImg) {
          gsap.set(detailImg, { scale: 1.06 });
          gsap.fromTo(
            detailImg,
            { y: -18 },
            {
              y: 18,
              ease: 'none',
              scrollTrigger: {
                trigger: '#philosophy',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.9,
              },
            }
          );
        }
      }

      // 5. Quiet-Luxury Staggered Reveals (clearProps ensures dynamic cards never stay hidden)
      const batchGroups = [
        '.pillar-card',
        '.ledger-item',
        '.strength-card',
        '.hobby-card',
        '.reveal:not(.chapter-rule):not(.editorial-quote)',
      ];
      batchGroups.forEach((selector) => {
        const els = document.querySelectorAll(selector);
        if (!els.length) return;
        ScrollTrigger.batch(els, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) => {
            gsap.from(batch, {
              y: isGentle ? 8 : 20,
              opacity: 0,
              duration: isGentle ? 0.45 : 0.72,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            });
          },
        });
      });
    });
  };

  /* ---------------- Motion.dev Spring Micro-Interactions ---------------- */
  const bindDynamicInteractions = (root = document) => {
    if (!motionApi || !motionApi.animate) return;
    const { animate, press, hover } = motionApi;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (typeof press === 'function') {
      root
        .querySelectorAll('.btn, .header-cta, .ctrl-pill, .filter-pill, .greeting-tab, .aksara-tile, .showcase-tab')
        .forEach((el) => {
          if (boundPress.has(el)) return;
          boundPress.add(el);
          press(el, (target) => {
            if (getMotionMode() === 'off') return;
            animate(target, { scale: 0.965 }, { type: 'spring', stiffness: 400, damping: 28 });
            return () => {
              animate(target, { scale: 1 }, { type: 'spring', stiffness: 320, damping: 22 });
            };
          });
        });
    }

    if (typeof hover === 'function' && isFinePointer) {
      root.querySelectorAll('.hobby-card, .strength-card').forEach((card) => {
        if (boundHover.has(card)) return;
        boundHover.add(card);
        hover(card, (target) => {
          if (getMotionMode() !== 'full') return;
          animate(target, { y: -3 }, { type: 'spring', stiffness: 280, damping: 26 });
          return () => {
            animate(target, { y: 0 }, { type: 'spring', stiffness: 260, damping: 24 });
          };
        });
      });
    }
  };

  const animateModalOpen = (dialogEl) => {
    if (!dialogEl || !motionApi || !motionApi.animate || getMotionMode() === 'off') return;
    const shell = dialogEl.querySelector('.modal-shell');
    if (!shell) return;
    const isGentle = getMotionMode() === 'gentle';
    motionApi.animate(
      shell,
      {
        opacity: [0, 1],
        y: [isGentle ? 8 : 16, 0],
        scale: [isGentle ? 0.99 : 0.98, 1],
      },
      { type: 'spring', stiffness: 320, damping: 28 }
    );
  };

  const animateToast = (toastEl) => {
    if (!toastEl || !motionApi || !motionApi.animate || getMotionMode() === 'off') return;
    motionApi.animate(
      toastEl,
      { opacity: [0, 1], y: [12, 0], scale: [0.96, 1] },
      { type: 'spring', stiffness: 360, damping: 26 }
    );
  };

  const animateFilteredCards = (container) => {
    if (!container || getMotionMode() === 'off') return;
    const cards = container.querySelectorAll('.hobby-card');
    if (!cards.length) return;
    if (motionApi && motionApi.animate && typeof motionApi.stagger === 'function') {
      motionApi.animate(
        cards,
        { opacity: [0, 1], y: [14, 0] },
        {
          type: 'spring',
          stiffness: 300,
          damping: 26,
          delay: motionApi.stagger(0.055),
        }
      );
    }
  };

  /* ---------------- Scroll Navigation & Listeners ---------------- */
  window.addEventListener('scroll', updateScrollProgressAndNav, { passive: true });
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      updateScrollProgressAndNav();
      if (ScrollTrigger) ScrollTrigger.refresh();
    }, 140);
  });

  const scrollToTarget = (selectorOrTop) => {
    const mode = getMotionMode();
    if (lenis && mode === 'full') {
      lenis.scrollTo(selectorOrTop === 0 ? 0 : selectorOrTop, {
        offset: selectorOrTop === 0 ? 0 : -16,
        duration: 1.15,
      });
      return;
    }
    const behavior = mode === 'off' ? 'auto' : 'smooth';
    if (selectorOrTop === 0) {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    const el = document.querySelector(selectorOrTop);
    if (el) el.scrollIntoView({ behavior, block: 'start' });
  };

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      e.preventDefault();
      scrollToTarget(href);
    });
  });

  /* ---------------- Boot Engines ---------------- */
  if (getMotionMode() === 'full') {
    startLenis();
  }
  setupGsapChoreography();
  bindDynamicInteractions(document);
  updateScrollProgressAndNav();

  return {
    scrollToTarget,
    pauseScroll() {
      if (lenis) lenis.stop();
    },
    resumeScroll() {
      if (lenis) lenis.start();
    },
    beforeLangChange() {
      revertSplits();
    },
    afterLangChange() {
      setupQuoteReveal(false);
      bindDynamicInteractions(document);
      if (ScrollTrigger) ScrollTrigger.refresh();
    },
    bindDynamicInteractions,
    animateModalOpen,
    animateToast,
    animateFilteredCards,
    setMotionMode(mode) {
      if (mode === 'full') {
        startLenis();
      } else {
        stopLenis();
      }
      setupGsapChoreography();
      bindDynamicInteractions(document);
      if (ScrollTrigger) ScrollTrigger.refresh();
    },
  };
}
