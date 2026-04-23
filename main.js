/* ============================================
   AV. KEMAL YILDIRIM HUKUK BÜROSU
   main.js — Ana JavaScript Dosyası
   ============================================ */

(function () {
  'use strict';

  // ─── NAVBAR SCROLL ───────────────────────────
  const navbar = document.getElementById('navbar');

  function handleNavbar() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbar, { passive: true });
  handleNavbar();

  // ─── HAMBURGER MENU ──────────────────────────
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');

  hamburger.addEventListener('click', function () {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-label', isOpen ? 'Menüyü kapat' : 'Menüyü aç');
  });

  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
    });
  });

  // ─── SMOOTH ACTIVE SECTION ───────────────────
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  function setActiveLink() {
    let current = '';
    sections.forEach(function (sec) {
      if (window.scrollY >= sec.offsetTop - 100) {
        current = sec.getAttribute('id');
      }
    });

    navAnchors.forEach(function (a) {
      a.classList.remove('active');
      if (a.getAttribute('href') === '#' + current) {
        a.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', setActiveLink, { passive: true });

  // ─── REVEAL ON SCROLL ────────────────────────
  const reveals = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  reveals.forEach(function (el) {
    revealObserver.observe(el);
  });

  // ─── STAT COUNTER ANIMATION ──────────────────
  const statNums = document.querySelectorAll('.stat-num[data-target]');

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const duration = 1600;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutQuart
      const ease = 1 - Math.pow(1 - progress, 4);
      el.textContent = Math.round(ease * target);
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  const statsObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          statsObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  statNums.forEach(function (el) {
    statsObserver.observe(el);
  });

  // ─── CONTACT FORM ────────────────────────────
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const btn = contactForm.querySelector('button[type="submit"]');
      const name = contactForm.querySelector('#name').value.trim();
      const email = contactForm.querySelector('#email').value.trim();
      const message = contactForm.querySelector('#message').value.trim();

      // Basic validation
      if (!name || !email || !message) {
        showToast('Lütfen zorunlu alanları doldurunuz.', 'error');
        return;
      }

      if (!isValidEmail(email)) {
        showToast('Geçerli bir e-posta adresi giriniz.', 'error');
        return;
      }

      // Simulate send
      btn.textContent = 'Gönderiliyor...';
      btn.disabled = true;

      setTimeout(function () {
        btn.textContent = 'Mesaj Gönder';
        btn.disabled = false;
        contactForm.reset();
        showToast('Mesajınız alındı. En kısa sürede dönüş yapılacaktır.', 'success');
      }, 1400);
    });
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showToast(message, type) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast toast--' + type;
    toast.textContent = message;

    Object.assign(toast.style, {
      position: 'fixed',
      bottom: '32px',
      right: '24px',
      padding: '14px 24px',
      borderRadius: '6px',
      fontFamily: "'DM Sans', sans-serif",
      fontSize: '.9rem',
      fontWeight: '500',
      color: '#fff',
      background: type === 'success' ? '#1a6b3a' : '#8b1a1a',
      boxShadow: '0 8px 32px rgba(0,0,0,.2)',
      zIndex: '9999',
      maxWidth: '360px',
      animation: 'toastIn .3s ease forwards',
    });

    document.body.appendChild(toast);

    setTimeout(function () {
      toast.style.animation = 'toastOut .3s ease forwards';
      setTimeout(function () { toast.remove(); }, 300);
    }, 4000);
  }

  // Toast animations
  const toastStyle = document.createElement('style');
  toastStyle.textContent = `
    @keyframes toastIn  { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:none; } }
    @keyframes toastOut { from { opacity:1; transform:none; } to { opacity:0; transform:translateY(12px); } }
  `;
  document.head.appendChild(toastStyle);

  // ─── FOOTER YEAR ─────────────────────────────
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ─── HERO PARALLAX (subtle) ───────────────────
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg && window.innerWidth > 768) {
    window.addEventListener('scroll', function () {
      const y = window.scrollY;
      heroBg.style.transform = 'translateY(' + (y * 0.28) + 'px)';
    }, { passive: true });
  }

})();
