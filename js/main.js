/* ==========================================================================  
   VERONA HIGH SCHOOL — MAIN.JS
   Navbar scroll, mobile menu, scroll reveal, counter animation, ticker
   ========================================================================== */
(function () {
  'use strict';

  // ── NAVBAR SCROLL ──────────────────────────────────────────────
  const navbar = document.getElementById('navbar');
  let lastY = 0;

  function handleNavScroll() {
    const y = window.scrollY;
    if (navbar) {
      navbar.classList.toggle('scrolled', y > 60);
    }
    lastY = y;
  }
  window.addEventListener('scroll', handleNavScroll, { passive: true });

  // ── MOBILE HAMBURGER MENU ──────────────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
      document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    });

    // close on link click
    mobileNav.querySelectorAll('.nav-mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ── ACTIVE NAV LINK ───────────────────────────────────────────
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href') || '';
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ── SCROLL REVEAL (float-in) ──────────────────────────────────
  const revealEls = document.querySelectorAll('[data-reveal]');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // stagger cards inside a grid
        const siblings = entry.target.parentElement.querySelectorAll('[data-reveal]');
        let delay = 0;
        siblings.forEach((sib, idx) => {
          if (sib === entry.target) delay = idx * 90;
        });
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, delay);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));

  // ── COUNTER ANIMATION ─────────────────────────────────────────
  function animateCounter(el) {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const dur = 1800;
    const step = 16;
    const increments = Math.ceil(dur / step);
    let current = 0;

    const timer = setInterval(() => {
      current++;
      const val = target * (current / increments);
      el.textContent = (Number.isInteger(target) ? Math.round(val) : val.toFixed(1)) + suffix;
      if (current >= increments) {
        el.textContent = target + suffix;
        clearInterval(timer);
      }
    }, step);
  }

  const counters = document.querySelectorAll('[data-target]');
  if (counters.length) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(c => counterObserver.observe(c));
  }

  // ── PARALLAX HERO ────────────────────────────────────────────
  const parallaxBg = document.querySelector('.parallax-bg');
  if (parallaxBg) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      parallaxBg.style.transform = `translateY(${y * 0.35}px)`;
    }, { passive: true });
  }

  // ── GALLERY FILTER ───────────────────────────────────────────
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item[data-cat]');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;

      galleryItems.forEach(item => {
        const show = cat === 'all' || item.dataset.cat === cat;
        item.style.opacity = show ? '1' : '0.15';
        item.style.transform = show ? 'scale(1)' : 'scale(.95)';
        item.style.pointerEvents = show ? 'all' : 'none';
      });
    });
  });

  // ── STATS STRIP ENTRANCE ─────────────────────────────────────
  const statItems = document.querySelectorAll('.stat-strip-item');
  if (statItems.length) {
    const statObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.2 });
    statItems.forEach(s => statObserver.observe(s));
  }

  // ── TICKER DUPLICATION (seamless loop) ───────────────────────
  const tickerInner = document.querySelector('.ticker-inner');
  if (tickerInner) {
    const clone = tickerInner.innerHTML;
    tickerInner.innerHTML += clone;
  }

})();
