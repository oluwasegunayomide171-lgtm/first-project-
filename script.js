/* ============================================================
   CYGNET ICT SOLUTIONS — Global Script
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Active nav link ─────────────────────────────────────── */
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });

  /* ── Sticky navbar ───────────────────────────────────────── */
  const navbar = document.querySelector('.navbar');
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ── Login dropdown ──────────────────────────────────────── */
  const loginToggle   = document.querySelector('.login-toggle');
  const loginDropdown = document.querySelector('.login-dropdown');

  if (loginToggle && loginDropdown) {
    loginToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = loginDropdown.classList.toggle('open');
      loginToggle.classList.toggle('open', isOpen);
    });
    document.addEventListener('click', (e) => {
      if (!loginToggle.contains(e.target) && !loginDropdown.contains(e.target)) {
        loginDropdown.classList.remove('open');
        loginToggle.classList.remove('open');
      }
    });
  }

  /* ── Login form validation ───────────────────────────────── */
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      const username = document.getElementById('loginUsername');
      const password = document.getElementById('loginPassword');
      const userErr  = document.getElementById('loginUsernameErr');
      const passErr  = document.getElementById('loginPasswordErr');

      username.parentElement.classList.remove('error');
      password.parentElement.classList.remove('error');

      if (!username.value.trim()) {
        username.parentElement.classList.add('error');
        valid = false;
      }
      if (password.value.length < 6) {
        password.parentElement.classList.add('error');
        valid = false;
      }
      if (valid) {
        const btn = loginForm.querySelector('button[type="submit"]');
        const orig = btn.textContent;
        btn.textContent = 'Signing in…';
        btn.disabled = true;
        setTimeout(() => {
          btn.textContent = orig;
          btn.disabled = false;
          loginForm.reset();
          loginDropdown.classList.remove('open');
          loginToggle.classList.remove('open');
          showToast('Welcome back! Login successful.');
        }, 1400);
      }
    });
  }

  /* ── Hamburger / mobile nav ──────────────────────────────── */
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });
  }

  /* ── Contact form validation ─────────────────────────────── */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      const fields = contactForm.querySelectorAll('[required]');
      fields.forEach(f => {
        f.closest('.form-group').classList.remove('error');
        if (!f.value.trim()) {
          f.closest('.form-group').classList.add('error');
          valid = false;
        }
      });

      const emailField = contactForm.querySelector('input[type="email"]');
      if (emailField && emailField.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value)) {
        emailField.closest('.form-group').classList.add('error');
        valid = false;
      }

      if (valid) {
        const btn = contactForm.querySelector('button[type="submit"]');
        const orig = btn.innerHTML;
        btn.innerHTML = '<span>Sending…</span>';
        btn.disabled = true;
        setTimeout(() => {
          btn.innerHTML = orig;
          btn.disabled = false;
          contactForm.reset();
          const success = document.querySelector('.form-success');
          if (success) {
            success.classList.add('show');
            setTimeout(() => success.classList.remove('show'), 5000);
          }
        }, 1600);
      }
    });
  }

  /* ── Scroll reveal ───────────────────────────────────────── */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = el.dataset.delay || 0;
          setTimeout(() => el.classList.add('visible'), delay);
          io.unobserve(el);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('visible'));
  }

  /* ── Toast ───────────────────────────────────────────────── */
  function showToast(msg) {
    const t = document.createElement('div');
    t.style.cssText = `
      position:fixed;bottom:28px;right:28px;z-index:9999;
      background:#00d4ff;color:#050d1a;
      font-family:'Syne',sans-serif;font-weight:700;font-size:.85rem;
      padding:14px 22px;border-radius:100px;
      box-shadow:0 8px 32px rgba(0,212,255,.4);
      animation:slideUp .35s ease;
    `;
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 3200);
  }

});