/**
 * SkyNet Solusindo - Interactive Core Engine (SaaS Enhanced Edition)
 * Features:
 * - Instant Headline Focus with Progressive UI Reveal (NO BLANK DELAYS)
 * - Progressive 3D Card Physics with LERP Inertia (Smooth in-between transition from 2D into 3D, NO SNAPPING)
 * - Co-Rotating 3D Spotlight Outline (Follows card rotation & pre-reveals on hover approach)
 * - Word-by-Word Floating WhatsApp Button Morph ("Chat WhatsApp" -> "Contact Now")
 * - Fixed Position Layout for CTA Banner (Left text stays completely frozen when button shrinks)
 * - Reversible Word-by-Word Scroll Reveal for ALL Headings (leaves and returns)
 * - 3D Circular Orbit Background Carousel with Parallax Cursor
 * - Metrics Counter & Lightbox Modal
 * - [NEW] Magnetic custom cursor with interactive element detection
 * - [NEW] Scroll-triggered fade-up animations for sections
 * - [NEW] Animated section dividers
 * - [NEW] Terminal typing effect
 * - [NEW] Counter glow effect
 * - [NEW] Floating particle canvas on hero
 */

document.addEventListener('DOMContentLoaded', () => {
  // 0. Brief Page Loader (~500ms)
  const pageLoader = document.getElementById('page-loader');
  if (pageLoader) {
    setTimeout(() => {
      pageLoader.classList.add('loaded');
      setTimeout(() => pageLoader.remove(), 350);
    }, 500);
  }
  // ─────────────────────────────────────────────────────────────────
  // 1. MAGNETIC CUSTOM CURSOR
  // ─────────────────────────────────────────────────────────────────
  const cursorDot = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;

  if (cursorDot && cursorRing && isFinePointer) {
    let dotX = -100;
    let dotY = -100;
    let ringX = dotX;
    let ringY = dotY;
    let cursorShown = false;

    const isDarkSurface = (el) => {
      let node = el;
      while (node && node !== document.documentElement) {
        const bg = window.getComputedStyle(node).backgroundColor;
        const match = bg && bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
        if (match) {
          const alpha = match[4] !== undefined ? parseFloat(match[4]) : 1;
          if (alpha > 0.25) {
            const r = parseInt(match[1], 10);
            const g = parseInt(match[2], 10);
            const b = parseInt(match[3], 10);
            const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
            return luminance < 128;
          }
        }
        node = node.parentElement;
      }
      return document.documentElement.classList.contains('night-mode');
    };

    document.addEventListener('mousemove', (e) => {
      dotX = e.clientX;
      dotY = e.clientY;
      if (!cursorShown) {
        ringX = dotX;
        ringY = dotY;
        cursorShown = true;
        document.body.classList.add('cursor-visible');
      }
      document.body.classList.toggle('cursor-on-dark', isDarkSurface(e.target));
    });

    document.addEventListener('mouseleave', () => {
      cursorShown = false;
      document.body.classList.remove('cursor-visible');
    });

    const animateCursor = () => {
      // Dot follows instantly
      cursorDot.style.left = dotX + 'px';
      cursorDot.style.top = dotY + 'px';
      // Ring lags smoothly behind with LERP
      ringX += (dotX - ringX) * 0.14;
      ringY += (dotY - ringY) * 0.14;
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top = ringY + 'px';
      requestAnimationFrame(animateCursor);
    };
    animateCursor();

    // Detect interactive elements for expanded ring state
    const interactiveSelectors = [
      'a', 'button', '.morph-btn', '.btn-banner-morph', '.btn-service-morph',
      '#floating-wa', '#floating-sandbox', '#night-mode-toggle', '.card-reactive-wrapper', '.preview-trigger', '.banner-anchor-box',
      '.btn-morph-wrapper'
    ].join(',');

    document.querySelectorAll(interactiveSelectors).forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-on-interactive'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-on-interactive'));
    });

    // Hide default system cursor on desktop
    document.body.style.cursor = 'none';
    document.querySelectorAll('a, button, .card-reactive-wrapper, .preview-trigger').forEach(el => {
      el.style.cursor = 'none';
    });
  }

  // ─────────────────────────────────────────────────────────────────
  // 2. INSTANT INITIAL HEADLINE FOCUS WITH PROGRESSIVE UI REVEAL
  // ─────────────────────────────────────────────────────────────────
  const heroTitle = document.querySelector('.hero-main-title');
  const heroBrandNotice = document.getElementById('hero-brand-focus');
  const mainHeader = document.querySelector('header');
  const heroSubheadline = document.getElementById('hero-subheadline');
  const heroCtaWrapper = document.getElementById('hero-cta-wrapper');
  const heroTrustList = document.getElementById('hero-trust-list');

  if (heroTitle) {
    const words = heroTitle.querySelectorAll('.reveal-word');
    words.forEach((w, idx) => {
      const label = w.textContent;
      w.textContent = '';
      const flipWrap = document.createElement('span');
      flipWrap.className = 'hero-flip-word';

      Array.from(label).forEach((ch, cIdx) => {
        const charWrap = document.createElement('span');
        charWrap.className = 'hero-flip-char';
        charWrap.style.setProperty('--char-delay', `${cIdx * 25}ms`);

        const front = document.createElement('span');
        front.className = 'flip-front';
        front.textContent = ch === ' ' ? '\u00A0' : ch;

        const back = document.createElement('span');
        back.className = 'flip-back';
        back.textContent = ch === ' ' ? '\u00A0' : ch;

        charWrap.appendChild(front);
        charWrap.appendChild(back);
        flipWrap.appendChild(charWrap);
      });

      flipWrap.addEventListener('mouseenter', (e) => {
        const rect = flipWrap.getBoundingClientRect();
        const fromRight = (e.clientX - rect.left) >= (rect.width / 2);
        const chars = flipWrap.querySelectorAll('.hero-flip-char');
        const total = chars.length;
        chars.forEach((charEl, i) => {
          const order = fromRight ? (total - 1 - i) : i;
          charEl.style.setProperty('--char-delay', `${order * 28}ms`);
        });
        void flipWrap.offsetWidth;
        flipWrap.classList.add('is-flipped');
      });

      flipWrap.addEventListener('mouseleave', () => {
        flipWrap.classList.remove('is-flipped');
      });

      w.appendChild(flipWrap);

      setTimeout(() => {
        w.style.opacity = '1';
        w.style.filter = 'blur(0px)';
        w.style.transform = 'translateY(0) scale(1)';
      }, idx * 60 + 40);
    });

    const headlineTotalTime = words.length * 60 + 60;

    setTimeout(() => { if (heroBrandNotice) heroBrandNotice.classList.add('entry-visible'); }, headlineTotalTime * 0.45);
    setTimeout(() => { if (heroSubheadline) heroSubheadline.classList.add('entry-visible'); }, headlineTotalTime + 60);
    setTimeout(() => { if (heroCtaWrapper) heroCtaWrapper.classList.add('entry-visible'); }, headlineTotalTime + 180);
    setTimeout(() => {
      if (mainHeader) mainHeader.classList.add('entry-visible');
      if (heroTrustList) heroTrustList.classList.add('entry-visible');
    }, headlineTotalTime + 300);
  }

  // ─────────────────────────────────────────────────────────────────
  // 3. REVERSIBLE WORD-BY-WORD SCROLL REVEAL FOR ALL SECTION TITLES
  // ─────────────────────────────────────────────────────────────────
  const titleContainers = document.querySelectorAll('.word-reveal-title');

  titleContainers.forEach(container => {
    if (!container.classList.contains('hero-main-title') && container.querySelectorAll('.reveal-word').length === 0) {
      const text = container.textContent.trim();
      container.textContent = '';
      const words = text.split(/\s+/);
      words.forEach((word, idx) => {
        const span = document.createElement('span');
        span.className = 'reveal-word';
        span.textContent = word + (idx < words.length - 1 ? '\u00A0' : '');
        span.style.transitionDelay = `${idx * 45}ms`;
        container.appendChild(span);
      });
    }
  });

  const sectionTitleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const words = entry.target.querySelectorAll('.reveal-word');
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        words.forEach((w, idx) => {
          w.style.transitionDelay = `${idx * 45}ms`;
          w.style.opacity = '1';
          w.style.filter = 'blur(0px)';
          w.style.transform = 'translateY(0) scale(1)';
        });
      } else {
        entry.target.classList.remove('in-view');
        words.forEach(w => {
          w.style.transitionDelay = '0ms';
          w.style.opacity = '0';
          w.style.filter = 'blur(10px)';
          w.style.transform = 'translateY(22px) scale(0.96)';
        });
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  titleContainers.forEach(t => {
    if (!t.classList.contains('hero-main-title')) sectionTitleObserver.observe(t);
  });

  // ─────────────────────────────────────────────────────────────────
  // 4. SCROLL-TRIGGERED FADE-UP FOR SECTIONS & ELEMENTS
  // ─────────────────────────────────────────────────────────────────
  document.querySelectorAll(
    'section:not(#business-card-section):not(#galeri), .scroll-fade-up, .marquee-wrapper, .saas-terminal-box'
  ).forEach((el, idx) => {
    if (!el.classList.contains('scroll-fade-up')) {
      el.classList.add('scroll-fade-up');
    }
    el.style.transitionDelay = `${(idx % 4) * 60}ms`;
  });

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      } else {
        entry.target.classList.remove('revealed');
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  document.querySelectorAll('.scroll-fade-up').forEach(el => fadeObserver.observe(el));

  // ─────────────────────────────────────────────────────────────────
  // 5. ANIMATED DIVIDER LINES (Reveal on scroll)
  // ─────────────────────────────────────────────────────────────────
  const dividerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        dividerObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.animated-divider').forEach(d => dividerObserver.observe(d));

  // ─────────────────────────────────────────────────────────────────
  // 6. PROGRESSIVE 3D CARD PHYSICS WITH LERP INERTIA (NO SNAPPING)
  // ─────────────────────────────────────────────────────────────────
  const cardWrappers = document.querySelectorAll('.card-reactive-wrapper');

  cardWrappers.forEach(wrapper => {
    const innerCard = wrapper.querySelector('.card-reactive-3d');
    const spotlightBorder = wrapper.querySelector('.card-3d-spotlight-border');

    let currentTiltX = 0, currentTiltY = 0;
    let targetTiltX = 0, targetTiltY = 0;
    let isHovered = false;
    let rafId = null;

    const updateCardPhysics = () => {
      currentTiltX += (targetTiltX - currentTiltX) * 0.08;
      currentTiltY += (targetTiltY - currentTiltY) * 0.08;

      if (innerCard) {
        const liftY = isHovered ? -4 : 0;
        innerCard.style.transform = `perspective(800px) rotateX(${currentTiltX.toFixed(3)}deg) rotateY(${currentTiltY.toFixed(3)}deg) translateY(${liftY}px)`;
      }

      if (isHovered || Math.abs(currentTiltX) > 0.01 || Math.abs(currentTiltY) > 0.01) {
        rafId = requestAnimationFrame(updateCardPhysics);
      } else {
        if (innerCard) innerCard.style.transform = `perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0px)`;
        rafId = null;
      }
    };

    wrapper.addEventListener('mouseenter', () => {
      isHovered = true;
      if (!rafId) rafId = requestAnimationFrame(updateCardPhysics);
    });

    wrapper.addEventListener('mousemove', (e) => {
      const rect = wrapper.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (spotlightBorder) {
        spotlightBorder.style.setProperty('--card-cursor-x', `${x}px`);
        spotlightBorder.style.setProperty('--card-cursor-y', `${y}px`);
      }
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      targetTiltX = -((y - centerY) / centerY) * 7.5;
      targetTiltY = ((x - centerX) / centerX) * 7.5;
      if (!rafId) rafId = requestAnimationFrame(updateCardPhysics);
    });

    wrapper.addEventListener('mouseleave', () => {
      isHovered = false;
      targetTiltX = 0;
      targetTiltY = 0;
    });
  });

  // ─────────────────────────────────────────────────────────────────
  // 7 & 8. AUTO-SCROLLING 3D CURVED CAROUSEL (NON-REACTIVE TO CURSOR)
  // ─────────────────────────────────────────────────────────────────
  const cards = document.querySelectorAll('#hero-curved-stage .hero-3d-card');
  const stage = document.getElementById('hero-curved-stage');

  if (stage && cards.length > 0) {
    let scrollOffset = 0;
    const total = cards.length;

    const animateCurvedCarousel = () => {
      const isDesktop = window.innerWidth >= 768;
      // Fixed spacing tuned for portrait cards (5 visible simultaneously)
      const spacing = isDesktop ? 290 : 230;
      const totalWidth = total * spacing;
      const halfWidth = totalWidth / 2;

      // Continuous smooth right-to-left rotation
      scrollOffset = (scrollOffset + (isDesktop ? 1.0 : 0.75)) % totalWidth;

      cards.forEach((card, i) => {
        let x = ((i * spacing - scrollOffset) % totalWidth + totalWidth) % totalWidth;
        if (x > halfWidth) x -= totalWidth;

        const norm = x / halfWidth;
        const absNorm = Math.abs(norm);

        // Strong vertical height warp at left & right edges, normal (1) at center
        const rotateY = -norm * 40;
        const translateZ = (norm * norm) * 160;
        const scaleX = 1 - (norm * norm) * 0.1;
        const scaleY = 1 + Math.pow(absNorm, 1.6) * 0.95;

        // Progressive frosted glass blur: crystal clear at center, progressively frosted toward edges
        const blurPx = Math.pow(absNorm, 1.8) * 10;
        const opacity = Math.max(0.18, 0.78 - Math.pow(absNorm, 2.2) * 0.58);

        card.style.transform = `translate3d(${x.toFixed(1)}px, 0px, ${translateZ.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)}, 1)`;
        card.style.filter = `blur(${blurPx.toFixed(2)}px)`;
        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = String(Math.round((1 - absNorm) * 10));
      });

      requestAnimationFrame(animateCurvedCarousel);
    };
    animateCurvedCarousel();
  }

  // ─────────────────────────────────────────────────────────────────
  // 9. SCROLL PROGRESS BAR
  // ─────────────────────────────────────────────────────────────────
  const scrollProgress = document.getElementById('scroll-progress');
  const updateScrollProgress = () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight > 0 && scrollProgress) {
      scrollProgress.style.width = `${(window.scrollY / totalHeight) * 100}%`;
    }
  };
  window.addEventListener('scroll', updateScrollProgress, { passive: true });

  // ─────────────────────────────────────────────────────────────────
  // 10. COUNTER ANIMATION WITH GLOW EFFECT
  // ─────────────────────────────────────────────────────────────────
  const counters = document.querySelectorAll('.counter-val');
  let countersAnimated = false;

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersAnimated) {
        countersAnimated = true;
        counters.forEach(counter => {
          const target = +counter.getAttribute('data-target');
          const suffix = counter.getAttribute('data-suffix') || '';
          const duration = 1600;
          const stepTime = 20;
          const steps = duration / stepTime;
          const increment = target / steps;
          let current = 0;

          counter.classList.add('counting');
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              counter.textContent = target + suffix;
              counter.classList.remove('counting');
              clearInterval(timer);
            } else {
              counter.textContent = Math.floor(current) + suffix;
            }
          }, stepTime);
        });
      }
    });
  }, { threshold: 0.25 });

  const metricsSection = document.getElementById('trust-metrics');
  if (metricsSection) counterObserver.observe(metricsSection);

  // ─────────────────────────────────────────────────────────────────
  // 11. TERMINAL TYPING EFFECT (Keunggulan section)
  // ─────────────────────────────────────────────────────────────────
  const terminalLines = document.querySelectorAll('.terminal-typed');
  if (terminalLines.length > 0) {
    const typeText = (el, text, delay, speed = 28) => {
      return new Promise(resolve => {
        setTimeout(() => {
          el.textContent = '';
          let i = 0;
          const t = setInterval(() => {
            el.textContent += text[i++];
            if (i >= text.length) { clearInterval(t); resolve(); }
          }, speed);
        }, delay);
      });
    };

    const terminalBox = document.querySelector('.saas-terminal-box');
    if (terminalBox) {
      const termObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            termObserver.unobserve(entry.target);
            const lines = entry.target.querySelectorAll('.terminal-typed');
            const texts = Array.from(lines).map(l => l.getAttribute('data-text') || l.textContent);
            lines.forEach(l => l.textContent = '');
            let delay = 300;
            lines.forEach((line, idx) => {
              const text = texts[idx];
              typeText(line, text, delay, 22);
              delay += text.length * 22 + 400;
            });
          }
        });
      }, { threshold: 0.4 });
      termObserver.observe(terminalBox);
    }
  }

  // ─────────────────────────────────────────────────────────────────
  // 12. HERO FLOATING PARTICLES (canvas)
  // ─────────────────────────────────────────────────────────────────
  const canvas = document.getElementById('hero-particles');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const PARTICLE_COUNT = 38;
    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.8 + 0.4,
      dx: (Math.random() - 0.5) * 0.28,
      dy: (Math.random() - 0.5) * 0.28,
      alpha: Math.random() * 0.35 + 0.08,
    }));

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(15, 23, 42, ${p.alpha})`;
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
      });
      requestAnimationFrame(drawParticles);
    };
    drawParticles();
  }

  // ─────────────────────────────────────────────────────────────────
  // 13. MOBILE MENU TOGGLE
  // ─────────────────────────────────────────────────────────────────
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      const isExpanded = mobileMenu.classList.toggle('hidden');
      if (menuIconOpen && menuIconClose) {
        menuIconOpen.classList.toggle('hidden', !isExpanded);
        menuIconClose.classList.toggle('hidden', isExpanded);
      }
    });
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        if (menuIconOpen && menuIconClose) {
          menuIconOpen.classList.remove('hidden');
          menuIconClose.classList.add('hidden');
        }
      });
    });
  }

  // ─────────────────────────────────────────────────────────────────
  // 14. SMOOTH SCROLL FOR ANCHOR LINKS
  // ─────────────────────────────────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          const navHeight = 84;
          const elementPosition = targetEl.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - navHeight;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
      }
    });
  });

  // ─────────────────────────────────────────────────────────────────
  // 15. LIGHTBOX / IMAGE PREVIEW MODAL
  // ─────────────────────────────────────────────────────────────────
  const imageModal = document.getElementById('image-modal');
  const modalImage = document.getElementById('modal-img');
  const modalCaption = document.getElementById('modal-caption');
  const modalClose = document.getElementById('modal-close');
  const previewTriggers = document.querySelectorAll('.preview-trigger');

  if (imageModal && modalImage && modalClose) {
    previewTriggers.forEach(trigger => {
      trigger.addEventListener('click', () => {
        const src = trigger.getAttribute('data-full-img');
        const caption = trigger.getAttribute('data-caption') || 'Dokumentasi Servis SkyNet Solusindo';
        modalImage.src = src;
        if (modalCaption) modalCaption.textContent = caption;
        imageModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    const closeModal = () => {
      imageModal.classList.remove('active');
      document.body.style.overflow = '';
      setTimeout(() => { modalImage.src = ''; }, 250);
    };

    modalClose.addEventListener('click', closeModal);
    imageModal.addEventListener('click', (e) => {
      if (e.target === imageModal || e.target.classList.contains('modal-backdrop')) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && imageModal.classList.contains('active')) closeModal();
    });
  }

  // ─────────────────────────────────────────────────────────────────
  // 16. STICKY NAVBAR SHADOW ON SCROLL
  // ─────────────────────────────────────────────────────────────────
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) mainHeader && mainHeader.classList.add('shadow-sm', 'border-slate-200');
    else mainHeader && mainHeader.classList.remove('shadow-sm');
  }, { passive: true });

  // ─────────────────────────────────────────────────────────────────
  // 17. NIGHT MODE TOGGLE (21st.dev ThemeToggle, FIXED ABOVE CHAT WHATSAPP)
  // ─────────────────────────────────────────────────────────────────
  const nightModeBtn = document.getElementById('night-mode-toggle');
  const themeKnob = document.getElementById('theme-knob');
  const themeSlot = document.getElementById('theme-slot');
  const knobSun = document.getElementById('knob-sun');
  const knobMoon = document.getElementById('knob-moon');
  const slotMoon = document.getElementById('slot-moon');
  const slotSun = document.getElementById('slot-sun');

  const applyNightMode = (isDark) => {
    document.documentElement.classList.toggle('night-mode', isDark);

    if (nightModeBtn) {
      nightModeBtn.classList.toggle('bg-white', isDark);
      nightModeBtn.classList.toggle('border-zinc-200', isDark);
      nightModeBtn.classList.toggle('bg-zinc-950', !isDark);
      nightModeBtn.classList.toggle('border-zinc-800', !isDark);
    }

    if (themeKnob) {
      themeKnob.classList.toggle('translate-x-0', isDark);
      themeKnob.classList.toggle('bg-gray-200', isDark);
      themeKnob.classList.toggle('translate-x-10', !isDark);
      themeKnob.classList.toggle('bg-zinc-800', !isDark);
    }

    if (themeSlot) {
      themeSlot.classList.toggle('bg-transparent', isDark);
      themeSlot.classList.toggle('-translate-x-10', !isDark);
    }

    if (knobSun && knobMoon) {
      knobSun.classList.toggle('hidden', isDark);
      knobMoon.classList.toggle('hidden', !isDark);
    }

    if (slotMoon && slotSun) {
      slotMoon.classList.toggle('hidden', isDark);
      slotSun.classList.toggle('hidden', !isDark);
    }
  };

  if (localStorage.getItem('skynet-night-mode') === 'true') {
    applyNightMode(true);
  } else {
    applyNightMode(false);
  }

  const toggleTheme = () => {
    const nextState = !document.documentElement.classList.contains('night-mode');
    applyNightMode(nextState);
    localStorage.setItem('skynet-night-mode', String(nextState));
  };

  if (nightModeBtn) {
    nightModeBtn.addEventListener('click', toggleTheme);
    nightModeBtn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleTheme();
      }
    });
  }

  // ─────────────────────────────────────────────────────────────────
  // 18. 21st.dev SLIDE TABS NAVIGATION
  // ─────────────────────────────────────────────────────────────────
  const slideTabsList = document.getElementById('slide-tabs');
  const slideTabsCursor = document.getElementById('slide-tabs-cursor');
  const slideTabs = document.querySelectorAll('#slide-tabs .slide-tab');

  if (slideTabsList && slideTabsCursor && slideTabs.length > 0) {
    let selectedIndex = 0;

    const moveCursorToTab = (tabEl) => {
      if (!tabEl) return;
      const { width } = tabEl.getBoundingClientRect();
      slideTabsCursor.style.left = `${tabEl.offsetLeft}px`;
      slideTabsCursor.style.width = `${width}px`;
      slideTabsCursor.style.opacity = '1';
    };

    // Initial position on selected tab
    requestAnimationFrame(() => moveCursorToTab(slideTabs[selectedIndex]));
    window.addEventListener('resize', () => moveCursorToTab(slideTabs[selectedIndex]));

    slideTabs.forEach((tab, idx) => {
      tab.addEventListener('mouseenter', () => moveCursorToTab(tab));
      tab.addEventListener('click', () => {
        selectedIndex = idx;
        moveCursorToTab(tab);
      });
    });

    slideTabsList.addEventListener('mouseleave', () => {
      moveCursorToTab(slideTabs[selectedIndex]);
    });

    // Scroll-spy: update active tab & slide pill based on user's scroll position
    const sectionIds = ['home', 'layanan', 'keunggulan', 'galeri', 'kontak'];
    const sectionEls = sectionIds.map((id) => document.getElementById(id));
    let isHoveringTabs = false;

    slideTabsList.addEventListener('mouseenter', () => { isHoveringTabs = true; });
    slideTabsList.addEventListener('mouseleave', () => { isHoveringTabs = false; });

    const updateActiveTabOnScroll = () => {
      const scrollPos = window.scrollY + 180;
      const atBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 40);

      let activeIdx = 0;
      if (atBottom) {
        activeIdx = sectionIds.length - 1;
      } else {
        sectionEls.forEach((sec, idx) => {
          if (sec && sec.offsetTop <= scrollPos) {
            activeIdx = idx;
          }
        });
      }

      if (activeIdx !== selectedIndex) {
        selectedIndex = activeIdx;
        if (!isHoveringTabs) {
          moveCursorToTab(slideTabs[selectedIndex]);
        }
      }
    };

    window.addEventListener('scroll', updateActiveTabOnScroll, { passive: true });
    updateActiveTabOnScroll();
  }

  // ─────────────────────────────────────────────────────────────────
  // 19. 21st.dev ARC PICKER AUTO-SLIDER (1s interval, loop back to top)
  // ─────────────────────────────────────────────────────────────────
  const arcTrack = document.getElementById('arc-picker-track');
  const arcTitleEl = document.getElementById('arc-active-title');
  const arcCtaEl = document.getElementById('arc-active-cta');

  if (arcTrack) {
    const ARC_OPTIONS = [
      { value: 'ganti-upgrade-ssd-ram', label: 'Ganti & Upgrade SSD / RAM' },
      { value: 'penggantian-layar-lcd-laptop', label: 'Penggantian Layar & LCD Laptop' },
      { value: 'perbaikan-port-thermal-paste', label: 'Perbaikan Port & Thermal Paste' },
      { value: 'instal-ulang-os-windows-linux', label: 'Instal Ulang OS (Windows / Linux)' },
      { value: 'cleansing-virus-malware-ransomware', label: 'Cleansing Virus, Malware, & Ransomware' },
      { value: 'optimalisasi-system-driver-setup', label: 'Optimalisasi System & Driver Setup' },
      { value: 'analisa-mendalam-kerusakan-mesin', label: 'Analisa Mendalam Kerusakan Mesin' },
      { value: 'perawatan-rutin-pembersihan-debu', label: 'Perawatan Rutin & Pembersihan Debu' },
      { value: 'setup-system-kantor-personal', label: 'Setup System Kantor / Personal' },
    ];

    const RADIUS = 155;
    const ITEM_HEIGHT = 38;
    let activeArcIndex = 0;
    let arcDirection = 1;

    // Build DOM items
    const arcItemEls = ARC_OPTIONS.map((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'arc-item';
      btn.setAttribute('role', 'option');
      btn.textContent = opt.label;
      btn.addEventListener('click', () => {
        activeArcIndex = idx;
        renderArc();
        restartArcTimer();
      });
      arcTrack.appendChild(btn);
      return btn;
    });

    const renderArc = () => {
      arcItemEls.forEach((el, idx) => {
        const opt = ARC_OPTIONS[idx];
        const diff = idx - activeArcIndex;
        const yOffset = diff * ITEM_HEIGHT;
        const clampedY = Math.min(Math.abs(yOffset), RADIUS);
        // Sharper half-circle curve close to the left title, without clipping on the right
        const xOffset = Math.sqrt(Math.max(0, RADIUS * RADIUS - clampedY * clampedY)) - RADIUS + 28;
        const angleRad = Math.asin(Math.max(-1, Math.min(1, yOffset / RADIUS)));
        const angleDeg = (angleRad * 180) / Math.PI * 0.72;
        const absDiff = Math.abs(diff);
        const scale = Math.max(0.8, 1 - absDiff * 0.05);
        const opacity = absDiff > 3 ? 0 : Math.max(0.15, 1 - absDiff * 0.25);

        const isActive = idx === activeArcIndex;
        el.textContent = isActive ? `[  ${opt.label}  ]` : opt.label;
        el.style.transform = `translate3d(${xOffset.toFixed(1)}px, calc(-50% + ${yOffset}px), 0) rotate(${angleDeg.toFixed(1)}deg) scale(${scale.toFixed(2)})`;
        el.style.opacity = String(opacity);
        el.classList.toggle('arc-active', isActive);
        el.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });
    };

    let arcTimer = null;
    const startArcTimer = () => {
      arcTimer = setInterval(() => {
        if (activeArcIndex >= ARC_OPTIONS.length - 1) {
          arcDirection = -1;
        } else if (activeArcIndex <= 0) {
          arcDirection = 1;
        }
        activeArcIndex += arcDirection;
        renderArc();
      }, 1000);
    };

    const restartArcTimer = () => {
      if (arcTimer) clearInterval(arcTimer);
      startArcTimer();
    };

    renderArc();
    startArcTimer();
  }

  // ─────────────────────────────────────────────────────────────────
  // 20. 21st.dev 3D HOLOGRAPHIC BUSINESS CARD (ROTATE & CLICK FLIP)
  // ─────────────────────────────────────────────────────────────────
  const holoCard = document.getElementById('holo-business-card');
  if (holoCard) {
    let isFlipped = false;
    let isDragging = false;
    let dragMoved = false;
    let startX = 0;
    let startY = 0;
    let baseRotX = 0;
    let baseRotY = 0;
    let hoverTiltX = 0;
    let hoverTiltY = 0;

    const applyCardTransform = () => {
      const flipAngle = isFlipped ? 180 : 0;
      const totalX = baseRotX + hoverTiltX;
      const totalY = flipAngle + baseRotY + hoverTiltY;
      holoCard.style.transform = `rotateX(${totalX.toFixed(2)}deg) rotateY(${totalY.toFixed(2)}deg)`;
    };

    holoCard.addEventListener('pointerdown', (e) => {
      isDragging = true;
      dragMoved = false;
      startX = e.clientX;
      startY = e.clientY;
      holoCard.classList.add('is-dragging');
      holoCard.setPointerCapture(e.pointerId);
    });

    holoCard.addEventListener('pointermove', (e) => {
      const rect = holoCard.getBoundingClientRect();
      const px = ((e.clientX - rect.left) / rect.width) * 100;
      const py = ((e.clientY - rect.top) / rect.height) * 100;
      holoCard.querySelectorAll('.holo-shards-layer').forEach((layer) => {
        layer.style.setProperty('--holo-x', `${px.toFixed(1)}%`);
        layer.style.setProperty('--holo-y', `${py.toFixed(1)}%`);
      });

      if (isDragging) {
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) dragMoved = true;
        baseRotY += dx * 0.45;
        baseRotX -= dy * 0.45;
        startX = e.clientX;
        startY = e.clientY;
        applyCardTransform();
      } else {
        hoverTiltY = ((e.clientX - rect.left) / rect.width - 0.5) * 26;
        hoverTiltX = -((e.clientY - rect.top) / rect.height - 0.5) * 20;
        applyCardTransform();
      }
    });

    const endDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      holoCard.classList.remove('is-dragging');
    };

    holoCard.addEventListener('pointerup', () => {
      endDrag();
      if (!dragMoved) {
        isFlipped = !isFlipped;
        baseRotX = 0;
        baseRotY = 0;
        applyCardTransform();
      }
    });

    holoCard.addEventListener('pointercancel', endDrag);

    holoCard.addEventListener('mouseleave', () => {
      hoverTiltX = 0;
      hoverTiltY = 0;
      if (!isDragging) applyCardTransform();
    });

    holoCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        isFlipped = !isFlipped;
        baseRotX = 0;
        baseRotY = 0;
        applyCardTransform();
      }
    });
  }

  // ─────────────────────────────────────────────────────────────────
  // 21. 21st.dev GALLERY MODEL ACCORDION (WORKSHOP & TEKNISI)
  // ─────────────────────────────────────────────────────────────────
  const accordionTrack = document.getElementById('accordion-gallery-track');
  const accModal = document.getElementById('accordion-modal');
  const accModalBackdrop = document.getElementById('accordion-modal-backdrop');
  const accModalClose = document.getElementById('accordion-modal-close');
  const accModalImg = document.getElementById('accordion-modal-img');
  const accModalTitle = document.getElementById('accordion-modal-title');
  const accModalDesc = document.getElementById('accordion-modal-desc');

  if (accordionTrack) {
    const GALLERY_ITEMS = [
      {
        url: 'foto/servis-hardware.jpeg',
        title: 'Perbaikan & Upgrade Hardware',
        shortDesc: 'Diagnostik komponen, ganti RAM/SSD, & LCD laptop.',
        fullDesc: 'Pemeriksaan menyeluruh papan sirkuit, penggantian RAM dan SSD NVMe berkecepatan tinggi, serta penggantian panel layar LCD/LED bergaransi untuk mengembalikan performa perangkat Anda.',
      },
      {
        url: 'foto/servis-software.jpeg',
        title: 'Instalasi OS & Tuning Software',
        shortDesc: 'Instal ulang Windows/Linux, driver resmi, & basmi virus.',
        fullDesc: 'Penanganan sistem operasi yang lambat atau korup, pembersihan virus, malware, dan ransomware hingga tuntas, serta optimalisasi startup dan driver agar laptop bekerja maksimal.',
      },
      {
        url: 'foto/workshop-teknisi.jpeg',
        title: 'Workshop & Network Hub',
        shortDesc: 'Setup MikroTik, manajemen bandwidth, & jaringan kantor.',
        fullDesc: 'Pusat pengerjaan teknis di Surakarta untuk konfigurasi router MikroTik, pembagian bandwidth yang adil antarperangkat, serta penataan kabel jaringan kantor dan personal yang rapi.',
      },
      {
        url: 'foto/images.jpg',
        title: 'Pembersihan & Thermal Paste',
        shortDesc: 'Deep cleaning kipas pendingin & ganti pasta prosesor.',
        fullDesc: 'Perawatan rutin pembersihan debu di dalam heatsink dan kipas pendingin disertai penggantian thermal paste berkualitas tinggi untuk mencegah overheat dan throttling saat bekerja berat.',
      },
      {
        url: 'foto/images (1).jpg',
        title: 'Troubleshooting Lapangan',
        shortDesc: 'Penanganan cepat kendala komputer & jaringan di lokasi.',
        fullDesc: 'Layanan kunjungan teknisi profesional langsung ke lokasi rumah atau kantor Anda di area Surakarta untuk menangani gangguan jaringan, printer sharing, hingga perbaikan PC desktop.',
      },
      {
        url: 'foto/images (2).jpg',
        title: 'Quality Control & Garansi',
        shortDesc: 'Uji stabilitas perangkat sebelum diserahkan ke pelanggan.',
        fullDesc: 'Setiap unit yang selesai dikerjakan melewati tahap stress-test dan pengecekan fungsi menyeluruh guna memastikan hasil servis transparan, tahan lama, dan terlindungi garansi purna jual.',
      },
    ];

    let activeAccIdx = -1;

    const itemEls = GALLERY_ITEMS.map((item, idx) => {
      const card = document.createElement('div');
      card.className = 'accordion-gallery-item';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');

      const img = document.createElement('img');
      img.src = item.url;
      img.alt = item.title;
      img.loading = 'lazy';

      const overlay = document.createElement('div');
      overlay.className = 'accordion-item-overlay';
      overlay.innerHTML = `
        <h4 class="text-sm font-extrabold text-white leading-snug mb-1">${item.title}</h4>
        <p class="text-[11px] text-slate-200 leading-snug mb-2">${item.shortDesc}</p>
        <span class="inline-flex items-center gap-1 w-fit px-2.5 py-1 rounded-full bg-white/90 text-slate-900 text-[10px] font-bold uppercase tracking-wider">Click to see more</span>
      `;

      card.appendChild(img);
      card.appendChild(overlay);

      card.addEventListener('mouseenter', () => {
        activeAccIdx = idx;
        updateAccordion();
      });

      card.addEventListener('click', () => {
        activeAccIdx = idx;
        updateAccordion();
        openAccordionModal(item);
      });

      accordionTrack.appendChild(card);
      return card;
    });

    const updateAccordion = () => {
      itemEls.forEach((el, idx) => {
        el.classList.toggle('is-expanded', idx === activeAccIdx);
      });
    };

    accordionTrack.addEventListener('mouseleave', () => {
      activeAccIdx = -1;
      updateAccordion();
    });

    const openAccordionModal = (item) => {
      if (!accModal) return;
      if (accModalImg) accModalImg.src = item.url;
      if (accModalTitle) accModalTitle.textContent = item.title;
      if (accModalDesc) accModalDesc.textContent = item.fullDesc;
      accModal.classList.remove('hidden');
      accModal.classList.add('flex');
      document.body.classList.add('overflow-hidden');
    };

    const closeAccordionModal = () => {
      if (!accModal) return;
      accModal.classList.add('hidden');
      accModal.classList.remove('flex');
      document.body.classList.remove('overflow-hidden');
    };

    if (accModalClose) accModalClose.addEventListener('click', closeAccordionModal);
    if (accModalBackdrop) accModalBackdrop.addEventListener('click', closeAccordionModal);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && accModal && !accModal.classList.contains('hidden')) {
        closeAccordionModal();
      }
    });

    updateAccordion();
  }

  // ─────────────────────────────────────────────────────────────────
  // 22. RUNNING CERTIFICATION LOGOS (RANDOMIZED 1-4.png)
  // ─────────────────────────────────────────────────────────────────
  const certTrack = document.getElementById('cert-marquee-track');
  if (certTrack) {
    const certFiles = [
      'certification/1.png',
      'certification/2.png',
      'certification/3.png',
      'certification/4.png',
    ];

    // Fisher-Yates shuffle
    const shuffle = (arr) => {
      const copy = [...arr];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    };

    // Build a randomized sequence of 12 items, then duplicate for seamless marquee loop
    const baseSequence = [
      ...shuffle(certFiles),
      ...shuffle(certFiles),
      ...shuffle(certFiles),
    ];
    const fullSequence = [...baseSequence, ...baseSequence];

    fullSequence.forEach((src, idx) => {
      const item = document.createElement('span');
      item.className = 'cert-logo-item';
      const img = document.createElement('img');
      img.src = src;
      img.alt = `Certification ${(idx % 4) + 1}`;
      img.loading = 'lazy';
      const holo = document.createElement('span');
      holo.className = 'cert-holo-overlay';
      item.appendChild(img);
      item.appendChild(holo);

      item.addEventListener('mousemove', (e) => {
        const rect = item.getBoundingClientRect();
        const px = ((e.clientX - rect.left) / rect.width) * 100;
        const py = ((e.clientY - rect.top) / rect.height) * 100;
        holo.style.setProperty('--cert-x', `${px.toFixed(1)}%`);
        holo.style.setProperty('--cert-y', `${py.toFixed(1)}%`);
      });

      certTrack.appendChild(item);
    });
  }

  // ─────────────────────────────────────────────────────────────────
  // 23. IMMERSIVE "OUR CATALOG" PER-ALPHABET REVEAL (DIRECTION-AWARE)
  // ─────────────────────────────────────────────────────────────────
  const catalogReveal = document.querySelector('.our-catalog-reveal');
  const catalogTextEl = catalogReveal && catalogReveal.querySelector('.catalog-text');
  if (catalogReveal && catalogTextEl) {
    const rawText = catalogTextEl.textContent.trim();
    catalogTextEl.textContent = '';

    const charEls = Array.from(rawText).map((ch, idx) => {
      const span = document.createElement('span');
      span.className = 'catalog-char';
      span.textContent = ch === ' ' ? '\u00A0' : ch;
      span.style.setProperty('--cat-delay', `${idx * 25}ms`);
      catalogTextEl.appendChild(span);
      return span;
    });

    catalogReveal.addEventListener('mouseenter', (e) => {
      const rect = catalogReveal.getBoundingClientRect();
      const fromRight = (e.clientX - rect.left) >= (rect.width / 2);
      const total = charEls.length;
      charEls.forEach((el, i) => {
        const order = fromRight ? (total - 1 - i) : i;
        el.style.setProperty('--cat-delay', `${order * 24}ms`);
      });
      void catalogReveal.offsetWidth;
      catalogReveal.classList.add('is-revealed');
    });

    catalogReveal.addEventListener('mouseleave', () => {
      catalogReveal.classList.remove('is-revealed');
    });
  }

  // ─────────────────────────────────────────────────────────────────
  // 24. RANDOMIZED OUT-OF-FOCUS POLICE TAPES (3D CARD SECTION ONLY)
  // ─────────────────────────────────────────────────────────────────
  const policeCardContainer = document.getElementById('police-tape-card-container');
  if (policeCardContainer) {
    const cardTapeConfigs = [
      { topMin: 28, topMax: 38, rotateRange: [3, 6], reverse: true },
      { topMin: 44, topMax: 54, rotateRange: [-6, -3], reverse: false },
      { topMin: 58, topMax: 66, rotateRange: [2, 5], reverse: true },
    ];
    const phrases = [
      'ALL WORKS BY VIRILLOS',
      '2026 \u00A9 VIRILLOS. ALL RIGHT RESERVED',
    ];
    cardTapeConfigs.forEach((cfg) => {
      const topPct = cfg.topMin + Math.random() * (cfg.topMax - cfg.topMin);
      const rotDeg = cfg.rotateRange[0] + Math.random() * (cfg.rotateRange[1] - cfg.rotateRange[0]);

      const banner = document.createElement('div');
      banner.className = 'police-tape-banner is-out-of-focus';
      banner.style.top = `${topPct.toFixed(1)}%`;
      banner.setAttribute('data-base-rot', rotDeg.toFixed(1));
      banner.style.transform = `rotate(${rotDeg.toFixed(1)}deg)`;

      const track = document.createElement('div');
      track.className = `police-tape-track${cfg.reverse ? ' reverse' : ''}`;
      for (let i = 0; i < 16; i++) {
        const span = document.createElement('span');
        span.className = 'police-tape-item';
        span.textContent = `${phrases[i % phrases.length]}  •`;
        track.appendChild(span);
      }
      banner.appendChild(track);
      policeCardContainer.appendChild(banner);
    });

    const policeRippleOverlay = document.getElementById('police-tape-ripple-overlay');
    if (policeRippleOverlay) {
      policeRippleOverlay.innerHTML = policeCardContainer.innerHTML;
    }
  }

  // ─────────────────────────────────────────────────────────────────
  // 25. INTERACTIVE HALFTONE "virillos" FOOTER CANVAS
  // ─────────────────────────────────────────────────────────────────
  const halftoneCanvas = document.getElementById('virillos-halftone-canvas');
  if (halftoneCanvas) {
    const ctx = halftoneCanvas.getContext('2d');
    let dots = [];
    let pointerX = -9999;
    let pointerY = -9999;

    const buildDots = () => {
      const rect = halftoneCanvas.getBoundingClientRect();
      const w = Math.max(300, Math.floor(rect.width));
      const h = Math.max(110, Math.floor(rect.height));
      halftoneCanvas.width = w;
      halftoneCanvas.height = h;

      // Offscreen canvas to sample "virillos" text
      const off = document.createElement('canvas');
      off.width = w;
      off.height = h;
      const octx = off.getContext('2d');

      // Measure "virillos" at 100px and scale so it spans edge-to-edge (98% of viewport width)
      octx.font = '900 100px "Plus Jakarta Sans", sans-serif';
      const baseWidth = octx.measureText('virillos').width || 300;
      const fontSize = (w * 0.98 / baseWidth) * 100;

      octx.fillStyle = '#000';
      octx.font = `900 ${fontSize}px "Plus Jakarta Sans", sans-serif`;
      octx.textAlign = 'center';
      octx.textBaseline = 'top';
      // Position so bottom half of "virillos" is clipped at the bottom edge
      octx.fillText('virillos', w / 2, h * 0.08);

      const imgData = octx.getImageData(0, 0, w, h).data;
      const step = w >= 768 ? 7 : 6;
      dots = [];

      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          const alpha = imgData[(y * w + x) * 4 + 3];
          if (alpha > 110) {
            dots.push({
              ox: x,
              oy: y,
              x,
              y,
              vx: 0,
              vy: 0,
              r: (step * 0.36) * (alpha / 255),
            });
          }
        }
      }
    };

    buildDots();
    window.addEventListener('resize', buildDots);

    halftoneCanvas.addEventListener('mousemove', (e) => {
      const rect = halftoneCanvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
    });

    halftoneCanvas.addEventListener('mouseleave', () => {
      pointerX = -9999;
      pointerY = -9999;
    });

    const renderHalftone = () => {
      const w = halftoneCanvas.width;
      const h = halftoneCanvas.height;
      ctx.clearRect(0, 0, w, h);

      const isNight = document.documentElement.classList.contains('night-mode');
      const baseRgb = isNight ? [248, 250, 252] : [15, 23, 42];
      const accentRgb = isNight ? [250, 204, 21] : [37, 99, 235]; // Yellow in Night, Blue in Light
      const radius = 95;

      const canvasRect = halftoneCanvas.getBoundingClientRect();
      const activeRipples = window.__skynetRipples || [];

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const dx = d.x - pointerX;
        const dy = d.y - pointerY;
        const dist = Math.hypot(dx, dy);

        let mix = 0;
        if (dist < radius && dist > 0.001) {
          const force = (1 - dist / radius) * 18;
          d.vx += (dx / dist) * force * 0.28;
          d.vy += (dy / dist) * force * 0.28;
          mix = 1 - dist / radius;
        }

        // Physical ripple wave reaction on halftone dots when click waves pass through
        let waveBoost = 0;
        if (activeRipples.length > 0) {
          const dotPageX = canvasRect.left + window.scrollX + d.x;
          const dotPageY = canvasRect.top + window.scrollY + d.y;
          for (let rIdx = 0; rIdx < activeRipples.length; rIdx++) {
            const rp = activeRipples[rIdx];
            if (rp.delay > 0) continue;
            const rdx = dotPageX - rp.pageX;
            const rdy = dotPageY - rp.pageY;
            const rDist = Math.hypot(rdx, rdy);
            const band = 26;
            const diff = Math.abs(rDist - rp.radius);
            if (diff < band && rDist > 0.001) {
              const waveFactor = (1 - diff / band) * (1 - rp.radius / rp.maxRadius);
              d.vx += (rdx / rDist) * waveFactor * 4.2;
              d.vy += (rdy / rDist) * waveFactor * 4.2;
              waveBoost = Math.max(waveBoost, waveFactor);
            }
          }
        }
        mix = Math.min(1, mix + waveBoost * 0.85);

        // Spring back to origin
        d.vx += (d.ox - d.x) * 0.14;
        d.vy += (d.oy - d.y) * 0.14;
        d.vx *= 0.78;
        d.vy *= 0.78;
        d.x += d.vx;
        d.y += d.vy;

        const r = Math.round(baseRgb[0] + (accentRgb[0] - baseRgb[0]) * mix);
        const g = Math.round(baseRgb[1] + (accentRgb[1] - baseRgb[1]) * mix);
        const b = Math.round(baseRgb[2] + (accentRgb[2] - baseRgb[2]) * mix);

        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r * (1 + mix * 0.35), 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(renderHalftone);
    };
    renderHalftone();
  }

  // ─────────────────────────────────────────────────────────────────
  // 26. GLOBAL 3D WATER DROP RIPPLE / WAVE ON CLICK (DOCUMENT-ANCHORED)
  // ─────────────────────────────────────────────────────────────────
  const rippleCanvas = document.getElementById('water-ripple-canvas');
  if (rippleCanvas) {
    const rctx = rippleCanvas.getContext('2d');
    const ripples = [];
    window.__skynetRipples = ripples;

    const resizeRippleCanvas = () => {
      rippleCanvas.width = window.innerWidth;
      rippleCanvas.height = window.innerHeight;
    };
    resizeRippleCanvas();
    window.addEventListener('resize', resizeRippleCanvas);

    const spawnWaterDrop = (clientX, clientY) => {
      const pageX = clientX + window.scrollX;
      const pageY = clientY + window.scrollY;

      for (let i = 0; i < 4; i++) {
        ripples.push({
          pageX,
          pageY,
          radius: 4 + i * 2,
          maxRadius: 170 + i * 52,
          speed: 3.5 - i * 0.42,
          alpha: 0.45 - i * 0.08,
          lineWidth: 2.8 - i * 0.48,
          delay: i * 5,
        });
      }
    };

    document.addEventListener('pointerdown', (e) => {
      spawnWaterDrop(e.clientX, e.clientY);
    });

    const animateRipples = () => {
      rctx.clearRect(0, 0, rippleCanvas.width, rippleCanvas.height);
      const isNight = document.documentElement.classList.contains('night-mode');
      const rgb = isNight ? '148, 163, 184' : '37, 99, 235';
      const highlightRgb = isNight ? '248, 250, 252' : '255, 255, 255';

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        if (rp.delay > 0) {
          rp.delay -= 1;
          continue;
        }
        const progress = rp.radius / rp.maxRadius;
        const easeSpeed = rp.speed * (1 - progress * 0.65);
        rp.radius += Math.max(0.6, easeSpeed);
        const currentAlpha = rp.alpha * Math.pow(1 - progress, 1.45);

        if (rp.radius >= rp.maxRadius || currentAlpha <= 0.005) {
          ripples.splice(i, 1);
          continue;
        }

        // Convert document coordinates to current viewport coordinates (stays anchored on scroll)
        const screenX = rp.pageX - window.scrollX;
        const screenY = rp.pageY - window.scrollY;
        const rx = rp.radius;
        const ry = rp.radius * 0.78; // 3D perspective foreshortening

        // Outer 3D wave body
        rctx.beginPath();
        rctx.ellipse(screenX, screenY, rx, ry, 0, 0, Math.PI * 2);
        rctx.strokeStyle = `rgba(${rgb}, ${currentAlpha.toFixed(3)})`;
        rctx.lineWidth = Math.max(0.6, rp.lineWidth * (1 - progress * 0.55));
        rctx.stroke();

        // Inner 3D specular highlight crest
        rctx.beginPath();
        rctx.ellipse(screenX, screenY - 1.5, Math.max(1, rx - 2), Math.max(1, ry - 2), 0, Math.PI * 1.1, Math.PI * 1.9);
        rctx.strokeStyle = `rgba(${highlightRgb}, ${(currentAlpha * 0.65).toFixed(3)})`;
        rctx.lineWidth = Math.max(0.4, (rp.lineWidth * 0.55) * (1 - progress * 0.6));
        rctx.stroke();
      }

      // Localized underwater SVG displacement ripple masked strictly to the active wave circle
      const policeOverlay = document.getElementById('police-tape-ripple-overlay');
      const dispMap = document.getElementById('water-displacement');
      const turbEl = document.getElementById('water-turbulence');
      if (policeOverlay && dispMap && turbEl) {
        const boxRect = policeOverlay.getBoundingClientRect();
        const boxTopPage = boxRect.top + window.scrollY;
        const boxBottomPage = boxRect.bottom + window.scrollY;
        let activeRp = null;
        let maxLife = 0;

        for (let rIdx = 0; rIdx < ripples.length; rIdx++) {
          const rp = ripples[rIdx];
          if (rp.delay > 0) continue;
          if (rp.pageY >= boxTopPage - rp.maxRadius && rp.pageY <= boxBottomPage + rp.maxRadius) {
            const life = 1 - rp.radius / rp.maxRadius;
            if (life > maxLife) {
              maxLife = life;
              activeRp = rp;
            }
          }
        }

        if (activeRp && maxLife > 0.02) {
          const localX = activeRp.pageX - (boxRect.left + window.scrollX);
          const localY = activeRp.pageY - (boxRect.top + window.scrollY);
          const rOuter = activeRp.radius + 32;
          const rInner = Math.max(0, activeRp.radius - 45);
          const maskStr = `radial-gradient(circle at ${localX.toFixed(1)}px ${localY.toFixed(1)}px, transparent ${rInner.toFixed(1)}px, #000 ${(activeRp.radius).toFixed(1)}px, transparent ${rOuter.toFixed(1)}px)`;

          policeOverlay.style.webkitMaskImage = maskStr;
          policeOverlay.style.maskImage = maskStr;
          policeOverlay.style.opacity = '1';

          const scaleVal = (maxLife * 30).toFixed(1);
          const freq = (0.02 + (1 - maxLife) * 0.015).toFixed(4);
          dispMap.setAttribute('scale', scaleVal);
          turbEl.setAttribute('baseFrequency', `${freq} ${(parseFloat(freq) * 1.8).toFixed(4)}`);
        } else {
          policeOverlay.style.opacity = '0';
          dispMap.setAttribute('scale', '0');
        }
      }

      requestAnimationFrame(animateRipples);
    };
    animateRipples();
  }
});

document.addEventListener('DOMContentLoaded', () => {
  // 0. Brief Page Loader (~500ms)
  const pageLoader = document.getElementById('page-loader');
  if (pageLoader) {
    setTimeout(() => {
      pageLoader.classList.add('loaded');
      setTimeout(() => pageLoader.remove(), 350);
    }, 500);
  }
  // 1. Instant Initial Headline Focus with Progressive UI Reveal (Zero blank delay)
  const heroTitle = document.querySelector('.hero-main-title');
  const heroBrandNotice = document.getElementById('hero-brand-focus');
  const mainHeader = document.querySelector('header');
  const heroSubheadline = document.getElementById('hero-subheadline');
  const heroCtaWrapper = document.getElementById('hero-cta-wrapper');
  const heroTrustList = document.getElementById('hero-trust-list');

  if (heroTitle) {
    const words = heroTitle.querySelectorAll('.reveal-word');
    // Animate headline words immediately
    words.forEach((w, idx) => {
      setTimeout(() => {
        w.style.opacity = '1';
        w.style.filter = 'blur(0px)';
        w.style.transform = 'translateY(0) scale(1)';
      }, idx * 60 + 40);
    });

    const headlineTotalTime = words.length * 60 + 60;

    // 1. Brand badge "SkyNet Solusindo" appears right after headline starts
    setTimeout(() => {
      if (heroBrandNotice) {
        heroBrandNotice.classList.add('entry-visible');
      }
    }, headlineTotalTime * 0.45);

    // 2. Subheadline reveals smoothly
    setTimeout(() => {
      if (heroSubheadline) {
        heroSubheadline.classList.add('entry-visible');
      }
    }, headlineTotalTime + 60);

    // 3. CTA button reveals smoothly
    setTimeout(() => {
      if (heroCtaWrapper) {
        heroCtaWrapper.classList.add('entry-visible');
      }
    }, headlineTotalTime + 180);

    // 4. Header & Trust list cascade into place
    setTimeout(() => {
      if (mainHeader) {
        mainHeader.classList.add('entry-visible');
      }
      if (heroTrustList) {
        heroTrustList.classList.add('entry-visible');
      }
    }, headlineTotalTime + 300);
  }

  // 2. Reversible Word-by-Word Scroll Observer for ALL Section Titles
  const titleContainers = document.querySelectorAll('.word-reveal-title');

  titleContainers.forEach(container => {
    if (!container.classList.contains('hero-main-title') && container.querySelectorAll('.reveal-word').length === 0) {
      const text = container.textContent.trim();
      container.textContent = '';
      const words = text.split(/\s+/);
      words.forEach((word, idx) => {
        const span = document.createElement('span');
        span.className = 'reveal-word';
        span.textContent = word + (idx < words.length - 1 ? '\u00A0' : '');
        span.style.transitionDelay = `${idx * 45}ms`;
        container.appendChild(span);
      });
    }
  });

  const sectionTitleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const words = entry.target.querySelectorAll('.reveal-word');
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        words.forEach((w, idx) => {
          w.style.transitionDelay = `${idx * 45}ms`;
          w.style.opacity = '1';
          w.style.filter = 'blur(0px)';
          w.style.transform = 'translateY(0) scale(1)';
        });
      } else {
        entry.target.classList.remove('in-view');
        words.forEach(w => {
          w.style.transitionDelay = '0ms';
          w.style.opacity = '0';
          w.style.filter = 'blur(10px)';
          w.style.transform = 'translateY(22px) scale(0.96)';
        });
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  titleContainers.forEach(t => {
    if (!t.classList.contains('hero-main-title')) {
      sectionTitleObserver.observe(t);
    }
  });

  // 3. Progressive 3D Card Physics with LERP Inertia (Smooth in-between transition, NO SNAPPING)
  const cardWrappers = document.querySelectorAll('.card-reactive-wrapper');

  cardWrappers.forEach(wrapper => {
    const innerCard = wrapper.querySelector('.card-reactive-3d');
    const spotlightBorder = wrapper.querySelector('.card-3d-spotlight-border');

    let currentTiltX = 0;
    let currentTiltY = 0;
    let targetTiltX = 0;
    let targetTiltY = 0;
    let isHovered = false;
    let rafId = null;

    const updateCardPhysics = () => {
      currentTiltX += (targetTiltX - currentTiltX) * 0.08;
      currentTiltY += (targetTiltY - currentTiltY) * 0.08;

      if (innerCard) {
        const liftY = isHovered ? -4 : 0;
        innerCard.style.transform = `perspective(800px) rotateX(${currentTiltX.toFixed(3)}deg) rotateY(${currentTiltY.toFixed(3)}deg) translateY(${liftY}px)`;
      }

      if (isHovered || Math.abs(currentTiltX) > 0.01 || Math.abs(currentTiltY) > 0.01) {
        rafId = requestAnimationFrame(updateCardPhysics);
      } else {
        if (innerCard) {
          innerCard.style.transform = `perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0px)`;
        }
        rafId = null;
      }
    };

    wrapper.addEventListener('mouseenter', () => {
      isHovered = true;
      if (!rafId) {
        rafId = requestAnimationFrame(updateCardPhysics);
      }
    });

    wrapper.addEventListener('mousemove', (e) => {
      const rect = wrapper.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (spotlightBorder) {
        spotlightBorder.style.setProperty('--card-cursor-x', `${x}px`);
        spotlightBorder.style.setProperty('--card-cursor-y', `${y}px`);
      }

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      targetTiltX = -((y - centerY) / centerY) * 7.5;
      targetTiltY = ((x - centerX) / centerX) * 7.5;

      if (!rafId) {
        rafId = requestAnimationFrame(updateCardPhysics);
      }
    });

    wrapper.addEventListener('mouseleave', () => {
      isHovered = false;
      targetTiltX = 0;
      targetTiltY = 0;
    });
  });

  // 4. 3D Circular Orbit Background Carousel in Hero (rotates every 3 seconds)
  const heroSection = document.getElementById('home');
  const cards = document.querySelectorAll('.hero-3d-card');
  const stage = document.querySelector('.hero-3d-stage');
  const totalCards = cards.length;
  let activeIndex = 0;

  const update3DSlots = () => {
    cards.forEach((card, i) => {
      card.classList.remove('slot-left', 'slot-center', 'slot-right', 'slot-hidden');

      if (i === activeIndex) {
        card.classList.add('slot-center');
      } else if (i === (activeIndex - 1 + totalCards) % totalCards) {
        card.classList.add('slot-left');
      } else if (i === (activeIndex + 1) % totalCards) {
        card.classList.add('slot-right');
      } else {
        card.classList.add('slot-hidden');
      }
    });
  };

  update3DSlots();

  setInterval(() => {
    activeIndex = (activeIndex + 1) % totalCards;
    update3DSlots();
  }, 3000);

  // 5. Parallax 3D Cursor Reaction for Hero Carousel
  if (heroSection && stage) {
    let mouseX = 0;
    let mouseY = 0;
    let currentTiltX = 0;
    let currentTiltY = 0;

    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      mouseX = (x / (rect.width / 2)) * 14;
      mouseY = -(y / (rect.height / 2)) * 12;
    });

    heroSection.addEventListener('mouseleave', () => {
      mouseX = 0;
      mouseY = 0;
    });

    const animateTilt = () => {
      currentTiltX += (mouseX - currentTiltX) * 0.08;
      currentTiltY += (mouseY - currentTiltY) * 0.08;

      stage.style.setProperty('--mouse-tilt-x', `${currentTiltX.toFixed(2)}deg`);
      stage.style.setProperty('--mouse-tilt-y', `${currentTiltY.toFixed(2)}deg`);

      requestAnimationFrame(animateTilt);
    };
    animateTilt();
  }

  // 6. Scroll Progress Bar
  const scrollProgress = document.getElementById('scroll-progress');
  const updateScrollProgress = () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight > 0 && scrollProgress) {
      const progress = (window.scrollY / totalHeight) * 100;
      scrollProgress.style.width = `${progress}%`;
    }
  };
  window.addEventListener('scroll', updateScrollProgress, { passive: true });

  // 7. Counter Animation for Trust Metrics
  const counters = document.querySelectorAll('.counter-val');
  let countersAnimated = false;
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersAnimated) {
        countersAnimated = true;
        counters.forEach(counter => {
          const target = +counter.getAttribute('data-target');
          const duration = 1600;
          const stepTime = 20;
          const steps = duration / stepTime;
          const increment = target / steps;
          let current = 0;

          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              counter.textContent = target + (counter.getAttribute('data-suffix') || '');
              clearInterval(timer);
            } else {
              counter.textContent = Math.floor(current) + (counter.getAttribute('data-suffix') || '');
            }
          }, stepTime);
        });
      }
    });
  }, { threshold: 0.25 });

  const metricsSection = document.getElementById('trust-metrics');
  if (metricsSection) {
    counterObserver.observe(metricsSection);
  }

  // 8. Mobile Menu Toggle
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      const isExpanded = mobileMenu.classList.toggle('hidden');
      if (menuIconOpen && menuIconClose) {
        menuIconOpen.classList.toggle('hidden', !isExpanded);
        menuIconClose.classList.toggle('hidden', isExpanded);
      }
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        if (menuIconOpen && menuIconClose) {
          menuIconOpen.classList.remove('hidden');
          menuIconClose.classList.add('hidden');
        }
      });
    });
  }

  // 9. Smooth Scroll for Anchor Links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          const navHeight = 84;
          const elementPosition = targetEl.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - navHeight;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // 10. Lightbox / Image Preview Modal
  const imageModal = document.getElementById('image-modal');
  const modalImage = document.getElementById('modal-img');
  const modalCaption = document.getElementById('modal-caption');
  const modalClose = document.getElementById('modal-close');
  const previewTriggers = document.querySelectorAll('.preview-trigger');

  if (imageModal && modalImage && modalClose) {
    previewTriggers.forEach(trigger => {
      trigger.addEventListener('click', () => {
        const src = trigger.getAttribute('data-full-img');
        const caption = trigger.getAttribute('data-caption') || 'Dokumentasi Servis SkyNet Solusindo';
        modalImage.src = src;
        if (modalCaption) modalCaption.textContent = caption;
        imageModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    const closeModal = () => {
      imageModal.classList.remove('active');
      document.body.style.overflow = '';
      setTimeout(() => {
        modalImage.src = '';
      }, 250);
    };

    modalClose.addEventListener('click', closeModal);
    imageModal.addEventListener('click', (e) => {
      if (e.target === imageModal || e.target.classList.contains('modal-backdrop')) {
        closeModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && imageModal.classList.contains('active')) {
        closeModal();
      }
    });
  }

  // 11. Sticky Navbar Shadow
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      mainHeader.classList.add('shadow-sm', 'border-slate-200');
    } else {
      mainHeader.classList.remove('shadow-sm');
    }
  }, { passive: true });
});
