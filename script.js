/* =============================================
   HASSAN SEYYAD — PORTFOLIO
   script.js
   ============================================= */

'use strict';

/* ── Navbar scroll effect ────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  updateActiveNav();
});

/* ── Hamburger menu ──────────────────────── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ── Active nav link on scroll ───────────── */
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-link');
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navAnchors.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}

/* ── Typewriter effect ───────────────────── */
const phrases = [
  'Video Editor',
  'Social Media Manager',
  'Data Entry Specialist',
  'Content Creator',
  'CS Student @ KTU',
];
let phIdx = 0, chIdx = 0, deleting = false;
const tw = document.getElementById('typewriter');

function typewrite() {
  const current = phrases[phIdx];
  if (!deleting) {
    tw.textContent = current.substring(0, chIdx + 1);
    chIdx++;
    if (chIdx === current.length) {
      deleting = true;
      setTimeout(typewrite, 1800);
      return;
    }
  } else {
    tw.textContent = current.substring(0, chIdx - 1);
    chIdx--;
    if (chIdx === 0) {
      deleting = false;
      phIdx = (phIdx + 1) % phrases.length;
    }
  }
  setTimeout(typewrite, deleting ? 60 : 90);
}
typewrite();

/* ── Floating particles ──────────────────── */
function createParticles() {
  const container = document.getElementById('particles');
  const count = 30;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 2;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random() * 100}%;
      top:${Math.random() * 100}%;
      animation-duration:${Math.random() * 15 + 10}s;
      animation-delay:${Math.random() * 10}s;
    `;
    container.appendChild(p);
  }
}
createParticles();

/* ── Intersection Observer – reveal & skill bars ── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    // Animate skill bars inside revealed elements
    entry.target.querySelectorAll('.skill-fill').forEach(fill => {
      fill.style.width = fill.dataset.width + '%';
    });
    observer.unobserve(entry.target);
  });
}, { threshold: 0.15 });

// Reveal sections / cards
document.querySelectorAll(
  '.skill-card, .project-card, .service-card, .extra-card, .experience-banner, .contact-wrapper, .section-header'
).forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

// Also observe skill bars directly in case they're already visible on load
const skillObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.style.width = entry.target.dataset.width + '%';
    skillObs.unobserve(entry.target);
  });
}, { threshold: 0.5 });
document.querySelectorAll('.skill-fill').forEach(el => skillObs.observe(el));

/* ── Contact form ────────────────────────── */
const form    = document.getElementById('contact-form');
const success = document.getElementById('form-success');
const submitBtn = document.getElementById('submit-btn');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name    = form.name.value.trim();
  const email   = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !message) {
    shakeForm();
    return;
  }

  // Simulate sending
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';

  setTimeout(() => {
    form.reset();
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    success.classList.add('show');
    setTimeout(() => success.classList.remove('show'), 4000);
  }, 1600);
});

function shakeForm() {
  form.style.animation = 'none';
  form.offsetHeight; // reflow
  form.style.animation = 'shake 0.4s ease';
}

// Inject shake keyframe
const style = document.createElement('style');
style.textContent = `
  @keyframes shake {
    0%,100%{ transform:translateX(0) }
    20%    { transform:translateX(-8px) }
    40%    { transform:translateX(8px) }
    60%    { transform:translateX(-5px) }
    80%    { transform:translateX(5px) }
  }
`;
document.head.appendChild(style);

/* ── Smooth anchor offset (fixed nav) ───── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ── Stagger reveal delays ───────────────── */
document.querySelectorAll('.skills-grid .skill-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.07}s`;
});
document.querySelectorAll('.projects-grid .project-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.1}s`;
});
document.querySelectorAll('.services-grid .service-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.08}s`;
});
