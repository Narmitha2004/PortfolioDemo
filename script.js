/* ── PORTFOLIO JS ── */

// ── NAVBAR: scroll state & active link ──────────────────────────────────────
const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // Scrolled class for shadow
  navbar.classList.toggle('scrolled', window.scrollY > 20);

  // Active nav link based on scroll position
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 100) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.toggle(
      'active',
      link.getAttribute('href') === `#${current}`
    );
  });
}, { passive: true });

// ── MOBILE MENU ──────────────────────────────────────────────────────────────
const navToggle  = document.getElementById('navToggle');
const navMenu    = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  navToggle.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', open);
});

// Close menu on link click
navMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', false);
  });
});

// ── INTERSECTION OBSERVER: reveal animations ─────────────────────────────────
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, idx) => {
    if (entry.isIntersecting) {
      // Stagger delay for sibling reveals inside a grid
      const siblings = entry.target.parentElement.querySelectorAll('.reveal');
      let delay = 0;
      siblings.forEach((sib, i) => {
        if (sib === entry.target) delay = i * 80;
      });
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -50px 0px'
});

revealEls.forEach(el => revealObserver.observe(el));

// ── SKILL CARD: subtle tilt on mouse move ────────────────────────────────────
document.querySelectorAll('.skill-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect   = card.getBoundingClientRect();
    const cx     = rect.left + rect.width  / 2;
    const cy     = rect.top  + rect.height / 2;
    const dx     = (e.clientX - cx) / (rect.width  / 2);
    const dy     = (e.clientY - cy) / (rect.height / 2);
    card.style.transform = `translateY(-6px) rotateX(${-dy * 8}deg) rotateY(${dx * 8}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ── PROJECT CARD: same tilt effect ───────────────────────────────────────────
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const cx   = rect.left + rect.width  / 2;
    const cy   = rect.top  + rect.height / 2;
    const dx   = (e.clientX - cx) / (rect.width  / 2);
    const dy   = (e.clientY - cy) / (rect.height / 2);
    card.style.transform = `translateY(-6px) rotateX(${-dy * 5}deg) rotateY(${dx * 5}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ── SMOOTH SCROLL for anchor buttons ─────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = navbar.offsetHeight + 12;
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ── TYPING TAGLINE in hero ────────────────────────────────────────────────────
const taglines = [
  'IT Student  ·  Aspiring Software Developer  ·  IoT Enthusiast',
  'Building elegant solutions, one line at a time.',
  'Passionate about code, connectivity & creativity.',
];
const taglineEl = document.querySelector('.hero-tagline');
if (taglineEl) {
  let current = 0, charIdx = 0, deleting = false;

  function typeEffect() {
    const word = taglines[current];

    if (!deleting) {
      taglineEl.textContent = word.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === word.length) {
        deleting = true;
        setTimeout(typeEffect, 2400);
        return;
      }
    } else {
      taglineEl.textContent = word.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        current  = (current + 1) % taglines.length;
      }
    }
    setTimeout(typeEffect, deleting ? 35 : 55);
  }

  // Start typing after initial reveal
  setTimeout(typeEffect, 1200);
}

// ── PROGRESS BAR on scroll ────────────────────────────────────────────────────
const progressBar = document.createElement('div');
progressBar.id = 'progress-bar';
Object.assign(progressBar.style, {
  position: 'fixed',
  top: '0', left: '0',
  height: '3px',
  width: '0%',
  background: 'linear-gradient(90deg, #6366F1, #14B8A6)',
  zIndex: '9999',
  transition: 'width 0.1s linear',
  borderRadius: '0 2px 2px 0',
});
document.body.prepend(progressBar);

window.addEventListener('scroll', () => {
  const scrollTop    = window.scrollY;
  const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPct    = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = `${scrollPct}%`;
}, { passive: true });

// ── BACK TO TOP BUTTON ────────────────────────────────────────────────────────
const backBtn = document.createElement('button');
backBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
backBtn.setAttribute('aria-label', 'Back to top');
Object.assign(backBtn.style, {
  position: 'fixed',
  bottom: '28px', right: '28px',
  width: '44px', height: '44px',
  borderRadius: '50%',
  background: '#6366F1',
  color: '#fff',
  border: 'none',
  cursor: 'pointer',
  fontSize: '1rem',
  boxShadow: '0 4px 16px rgba(99,102,241,0.4)',
  opacity: '0',
  transform: 'translateY(12px)',
  transition: 'opacity 0.3s, transform 0.3s',
  zIndex: '998',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});
document.body.appendChild(backBtn);

backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

window.addEventListener('scroll', () => {
  const show = window.scrollY > 400;
  backBtn.style.opacity    = show ? '1' : '0';
  backBtn.style.transform  = show ? 'translateY(0)' : 'translateY(12px)';
  backBtn.style.pointerEvents = show ? 'auto' : 'none';
}, { passive: true });

// ── CONTACT CARD hover ripple ─────────────────────────────────────────────────
document.querySelectorAll('.contact-card').forEach(card => {
  card.addEventListener('click', function (e) {
    const ripple = document.createElement('span');
    const rect   = this.getBoundingClientRect();
    const size   = Math.max(rect.width, rect.height);
    Object.assign(ripple.style, {
      position: 'absolute',
      borderRadius: '50%',
      background: 'rgba(99,102,241,0.1)',
      width:  `${size}px`,
      height: `${size}px`,
      left:   `${e.clientX - rect.left - size / 2}px`,
      top:    `${e.clientY - rect.top  - size / 2}px`,
      transform: 'scale(0)',
      transition: 'transform 0.5s ease, opacity 0.5s ease',
      opacity: '1',
      pointerEvents: 'none',
    });
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    requestAnimationFrame(() => {
      ripple.style.transform = 'scale(2.5)';
      ripple.style.opacity   = '0';
    });
    setTimeout(() => ripple.remove(), 600);
  });
});

console.log('%c👩‍💻 Narmitha V Portfolio', 'color:#6366F1;font-size:1.2rem;font-weight:700;');
console.log('%cBuilt with ❤️ using HTML, CSS & JavaScript', 'color:#14B8A6;');
