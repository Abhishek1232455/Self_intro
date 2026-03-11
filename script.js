/* ============================================================
   ABHISHEK ANAND — PORTFOLIO JAVASCRIPT
   ============================================================ */

'use strict';




// ─────────────────────────────────────────────
//  2. NAVBAR — scroll effects
// ─────────────────────────────────────────────
(function initNav() {
  const nav = document.getElementById('nav');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });
})();


// ─────────────────────────────────────────────
//  3. TYPED TEXT EFFECT
// ─────────────────────────────────────────────
(function initTyped() {
  const el = document.getElementById('typedText');
  if (!el) return;

  const phrases = [
    'Full Stack Developer',
    'React Enthusiast',
    'Node.js Engineer',
    'Problem Solver',
    'Open Source Contributor'
  ];

  let phraseIndex = 0;
  let charIndex   = 0;
  let isDeleting  = false;
  let pause       = false;

  function type() {
    if (pause) return;

    const current = phrases[phraseIndex];
    if (isDeleting) {
      el.textContent = current.slice(0, charIndex--);
    } else {
      el.textContent = current.slice(0, charIndex++);
    }

    let speed = isDeleting ? 40 : 85;

    if (!isDeleting && charIndex === current.length + 1) {
      pause = true;
      setTimeout(() => { isDeleting = true; pause = false; type(); }, 1800);
      return;
    }

    if (isDeleting && charIndex === -1) {
      isDeleting = false;
      charIndex  = 0;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      pause = true;
      setTimeout(() => { pause = false; type(); }, 300);
      return;
    }

    setTimeout(type, speed);
  }

  type();
})();


// ─────────────────────────────────────────────
//  4. SCROLL REVEAL
// ─────────────────────────────────────────────
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger delay based on position among siblings
        const siblings = entry.target.parentElement
          ? Array.from(entry.target.parentElement.querySelectorAll('.reveal'))
          : [];
        const idx = siblings.indexOf(entry.target);
        const delay = Math.min(idx * 80, 400);

        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);

        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  els.forEach(el => observer.observe(el));
})();


// ─────────────────────────────────────────────
//  5. SKILL BAR ANIMATION
// ─────────────────────────────────────────────
(function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar   = entry.target;
        const level = bar.getAttribute('data-level');
        bar.style.setProperty('--w', level + '%');
        // Slight delay before animating
        setTimeout(() => bar.classList.add('animated'), 200);
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.5 });

  bars.forEach(bar => observer.observe(bar));
})();


// ─────────────────────────────────────────────
//  6. ACTIVE NAV LINK ON SCROLL
// ─────────────────────────────────────────────
(function initActiveNav() {
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 200) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.style.color = '';
      if (link.getAttribute('href') === '#' + current) {
        link.style.color = 'var(--accent)';
      }
    });
  });
})();


// ─────────────────────────────────────────────
//  7. SMOOTH SCROLL (for older browsers)
// ─────────────────────────────────────────────
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();


// ─────────────────────────────────────────────
//  8. CONTACT FORM — mock submit
// ─────────────────────────────────────────────
(function initContactForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form || !success) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Sending...';
    btn.disabled = true;
    btn.style.opacity = '0.7';

    // Simulate async submission
    setTimeout(() => {
      form.reset();
      btn.textContent = 'Send Message →';
      btn.disabled = false;
      btn.style.opacity = '';
      success.style.display = 'block';
      setTimeout(() => { success.style.display = 'none'; }, 5000);
    }, 1600);
  });
})();


// ─────────────────────────────────────────────
//  9. PAGE LOAD ANIMATION
// ─────────────────────────────────────────────
(function initPageLoad() {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity .5s ease';

  window.addEventListener('load', () => {
    document.body.style.opacity = '1';

    // Trigger hero reveals with stagger
    const heroReveal = document.querySelectorAll('.hero .reveal');
    heroReveal.forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), 200 + i * 120);
    });
  });
})();


// ─────────────────────────────────────────────
//  10. PARALLAX TILT on project cards
// ─────────────────────────────────────────────
(function initTilt() {
  const cards = document.querySelectorAll('.project-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect   = card.getBoundingClientRect();
      const x      = e.clientX - rect.left;
      const y      = e.clientY - rect.top;
      const centerX = rect.width  / 2;
      const centerY = rect.height / 2;
      const rotateY =  ((x - centerX) / centerX) * 4;
      const rotateX = -((y - centerY) / centerY) * 4;

      card.style.transform   = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
      card.style.transition  = 'transform .1s';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform  = '';
      card.style.transition = 'transform .4s var(--ease)';
    });
  });
})();


// ─────────────────────────────────────────────
//  11. SCROLL PROGRESS BAR
// ─────────────────────────────────────────────
(function initScrollProgress() {
  const bar = document.createElement('div');
  bar.style.cssText = `
    position: fixed; top: 0; left: 0; height: 3px;
    background: linear-gradient(90deg, #f0ff7a, #7affb8);
    z-index: 9999; width: 0%;
    transition: width .1s linear;
    pointer-events: none;
  `;
  document.body.prepend(bar);

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const total    = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (scrolled / total * 100) + '%';
  });
})();
