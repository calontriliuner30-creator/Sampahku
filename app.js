/* ═══════════════════════════════════════════════
   SAMPAHKU — app.js
   All interactive behaviours
═══════════════════════════════════════════════ */

/* ─────────────────────────────────────
   1. CUSTOM CURSOR
───────────────────────────────────── */
(function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  if (!cursor || !follower) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();
})();


/* ─────────────────────────────────────
   2. NAVBAR — scroll behaviour & mobile
───────────────────────────────────── */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  // Scrolled class
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });

  // Hamburger toggle
  hamburger && hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
  });

  // Close on link click
  navLinks && navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
    });
  });

  // Active link on scroll
  const sections = document.querySelectorAll('section[id], .hero[id]');
  const links = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        links.forEach(l => {
          l.classList.toggle('active', l.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));
})();


/* ─────────────────────────────────────
   3. SCROLL REVEAL ANIMATION
───────────────────────────────────── */
(function initReveal() {
  const elements = document.querySelectorAll('[data-reveal]');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.dataset.delay || 0;
        setTimeout(() => el.classList.add('revealed'), Number(delay));
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
})();


/* ─────────────────────────────────────
   4. ANIMATED COUNTERS
───────────────────────────────────── */
(function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
  }

  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10);
    const duration = 2000;
    const start = performance.now();

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const value = Math.floor(easeOutQuart(progress) * target);
      el.textContent = value.toLocaleString('id-ID');
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  counters.forEach(el => observer.observe(el));
})();


/* ─────────────────────────────────────
   5. LEADERBOARD BAR ANIMATION
───────────────────────────────────── */
(function initLeaderboard() {
  const bars = document.querySelectorAll('.lb-bar');
  if (!bars.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Bars already have inline width; CSS transition handles animation
        // We just need to ensure they start from 0
        const bar = entry.target;
        const targetWidth = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => { bar.style.width = targetWidth; }, 100);
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.4 });

  bars.forEach(b => observer.observe(b));
})();


/* ─────────────────────────────────────
   6. PHONE DEMO — LIVE POINTS TICKER
───────────────────────────────────── */
(function initPhoneDemo() {
  const el = document.getElementById('demo-points');
  if (!el) return;
  let pts = 2340;

  setInterval(() => {
    const delta = Math.floor(Math.random() * 5) + 1;
    pts += delta;
    el.textContent = pts.toLocaleString('id-ID');
    el.style.transform = 'scale(1.1)';
    el.style.transition = 'transform .25s';
    setTimeout(() => { el.style.transform = 'scale(1)'; }, 300);
  }, 4500);
})();


/* ─────────────────────────────────────
   7. MODAL SYSTEM
───────────────────────────────────── */
window.openModal = function(name) {
  const el = document.getElementById('modal-' + name);
  if (!el) return;
  el.classList.add('open');
  document.body.style.overflow = 'hidden';
};

window.closeModal = function(name) {
  const el = document.getElementById('modal-' + name);
  if (!el) return;
  el.classList.remove('open');
  document.body.style.overflow = '';
};

// Close on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', e => {
    if (e.target === overlay) {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
});

// Close on ESC
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(el => {
      el.classList.remove('open');
    });
    document.body.style.overflow = '';
  }
});


/* ─────────────────────────────────────
   8. QR CODE DEMO GRID
───────────────────────────────────── */
(function initQRGrid() {
  const grid = document.getElementById('qr-grid');
  if (!grid) return;

  // Generate pseudo-random QR pattern
  const pattern = [
    1,1,1,0,1,1,1,
    1,0,1,0,1,0,1,
    1,1,1,1,0,1,1,
    0,1,0,1,0,1,0,
    1,1,1,0,1,1,1,
    1,0,1,1,0,0,1,
    1,1,0,1,1,1,1,
  ];
  grid.innerHTML = pattern
    .map(v => `<div class="qr-cell" style="opacity:${v ? 1 : 0}"></div>`)
    .join('');
})();


/* ─────────────────────────────────────
   9. SCAN SIMULATION
───────────────────────────────────── */
window.simulateScan = function() {
  const status = document.getElementById('scan-status');
  if (!status) return;

  const steps = [
    { msg: 'Mencari QR Code…', delay: 0 },
    { msg: 'QR Code ditemukan!', delay: 1200 },
    { msg: 'Menghubungkan ke drop-point…', delay: 2200 },
    { msg: '✅ Drop-point #DPS-024 — Jakarta Selatan', delay: 3200, success: true },
  ];

  steps.forEach(({ msg, delay, success }) => {
    setTimeout(() => {
      status.textContent = msg;
      if (success) {
        status.classList.add('scan-success');
        showToast('Berhasil terhubung! Mulai setor sampahmu 🌿 (+60 pts)');
        setTimeout(() => closeModal('scan'), 2000);
      }
    }, delay);
  });
};


/* ─────────────────────────────────────
   10. TOAST NOTIFICATION
───────────────────────────────────── */
window.showToast = function(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 3500);
};


/* ─────────────────────────────────────
   11. SMOOTH PARALLAX ON SCROLL
───────────────────────────────────── */
(function initParallax() {
  const orbs = document.querySelectorAll('.orb');
  if (!orbs.length) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      orbs.forEach((orb, i) => {
        const speed = (i + 1) * 0.08;
        orb.style.transform = `translateY(${scrollY * speed}px)`;
      });
      ticking = false;
    });
    ticking = true;
  });
})();


/* ─────────────────────────────────────
   12. CARD TILT EFFECT (desktop only)
───────────────────────────────────── */
(function initTilt() {
  if (window.innerWidth < 768) return;

  document.querySelectorAll('.step-card, .reward-card, .impact-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-6px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();


/* ─────────────────────────────────────
   13. MOBILE NAV ACTIVE TRACKING
───────────────────────────────────── */
(function initMobileNav() {
  const items = document.querySelectorAll('.mobile-nav-item[href]');
  const sections = ['hero','steps','rewards','impact'];

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + window.innerHeight / 2;
    let current = 'hero';

    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= scrollY) current = id;
    });

    items.forEach(item => {
      item.classList.toggle('active', item.getAttribute('href') === '#' + current);
    });
  });
})();


/* ─────────────────────────────────────
   14. REWARD CARD HOVER SPARKLE
───────────────────────────────────── */
(function initSparkle() {
  document.querySelectorAll('.reward-card').forEach(card => {
    card.addEventListener('click', e => {
      const rect = card.getBoundingClientRect();
      for (let i = 0; i < 8; i++) {
        const spark = document.createElement('div');
        const angle = (i / 8) * 2 * Math.PI;
        const dist = 40 + Math.random() * 30;
        spark.style.cssText = `
          position:fixed;
          left:${e.clientX}px; top:${e.clientY}px;
          width:6px; height:6px; border-radius:50%;
          background:${i % 2 === 0 ? '#10b981' : '#fea619'};
          pointer-events:none; z-index:9999;
          transform:translate(-50%,-50%);
          transition:all .6s cubic-bezier(.2,1,.4,1);
        `;
        document.body.appendChild(spark);
        setTimeout(() => {
          spark.style.left = (e.clientX + Math.cos(angle) * dist) + 'px';
          spark.style.top = (e.clientY + Math.sin(angle) * dist) + 'px';
          spark.style.opacity = '0';
          spark.style.transform = 'translate(-50%,-50%) scale(0)';
        }, 10);
        setTimeout(() => spark.remove(), 700);
      }
    });
  });
})();


/* ─────────────────────────────────────
   15. WASTE CARD MICRO-INTERACTION
───────────────────────────────────── */
(function initWasteCards() {
  document.querySelectorAll('.waste-card').forEach(card => {
    card.addEventListener('click', () => {
      const pts = card.querySelector('.waste-pts');
      if (!pts) return;
      pts.style.background = 'rgba(254,166,25,0.3)';
      pts.style.color = '#fea619';
      setTimeout(() => {
        pts.style.background = '';
        pts.style.color = '';
      }, 600);
      showToast('Kategori dipilih! Mulai setor sampah 🌿');
    });
  });
})();


/* ─────────────────────────────────────
   16. PAGE LOAD — STAGGER HERO
───────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const heroReveal = document.querySelectorAll('.hero [data-reveal]');
  heroReveal.forEach((el, i) => {
    setTimeout(() => el.classList.add('revealed'), 200 + i * 150);
  });
});
