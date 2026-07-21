// ── DARK MODE ──
const darkToggle = document.getElementById('darkToggle');
const body = document.body;
if (localStorage.getItem('theme') === 'dark') {
  body.classList.add('dark');
  darkToggle.innerHTML = '<i class="fas fa-sun"></i>';
}
darkToggle.addEventListener('click', () => {
  body.classList.toggle('dark');
  const isDark = body.classList.contains('dark');
  darkToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// ── CERTIFICATE LIGHTBOX ──
const certLightbox = document.getElementById('certLightbox');
const certLightboxImg = document.getElementById('certLightboxImg');
const certLightboxClose = document.getElementById('certLightboxClose');
document.querySelectorAll('.cert-lightbox-trigger').forEach(img => {
  img.addEventListener('click', () => {
    certLightboxImg.src = img.src;
    certLightboxImg.alt = img.alt;
    certLightbox.classList.add('open');
  });
});
certLightboxClose.addEventListener('click', () => certLightbox.classList.remove('open'));
certLightbox.addEventListener('click', (e) => { if (e.target === certLightbox) certLightbox.classList.remove('open'); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') certLightbox.classList.remove('open'); });

// ── CERTIFICATE PREVIEW TOGGLE ──
document.querySelectorAll('.cert-preview-toggle').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const preview = this.nextElementSibling;
    const isOpen = preview.classList.toggle('open');
    this.innerHTML = isOpen
      ? 'Hide Certificate <i class="fas fa-chevron-up"></i>'
      : 'View Certificate <i class="fas fa-external-link-alt"></i>';
  });
});

// ── CONTACT FORM ──
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const msg = document.getElementById('msg');
    msg.style.display = 'block';
    this.reset();
    setTimeout(() => (msg.style.display = 'none'), 4000);
  });
}

// ── LEETCODE STATS ──
async function fetchLeetCodeStats() {
  const btn = document.getElementById('leetRefreshBtn');
  const updated = document.getElementById('leetUpdated');
  const total = document.getElementById('leetTotal');

  // Spinner
  if (btn) btn.classList.add('spinning');

  try {
    const res = await fetch('https://alfa-leetcode-api.onrender.com/Umeshwarraj/solved');
    const data = await res.json();
    if (data.solvedProblem !== undefined) {
      total.textContent = data.solvedProblem;
      const now = new Date();
      updated.textContent = `Updated: ${now.toLocaleTimeString()}`;
    }
  } catch (err) {
    console.warn('LeetCode stats unavailable, keeping placeholder values.');
    if (updated) updated.textContent = '⚠️ Update failed — click Refresh';
  } finally {
    if (btn) btn.classList.remove('spinning');
  }
}
fetchLeetCodeStats();

// ── SCROLL REVEAL for project cards, cert cards, and leetcode card ──
const revealItems = document.querySelectorAll('.card, .cert-card, .leetcode-card');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 150);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);
revealItems.forEach((item) => observer.observe(item));

// ── ACTIVE NAV LINK on scroll ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav ul a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach((sec) => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
  });
  navLinks.forEach((link) => {
    link.style.color = link.getAttribute('href') === `#${current}` ? '#6c63ff' : '';
  });
});

// ── BACK TO TOP BUTTON ──
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('show', window.scrollY > 400);
});
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ── NAVBAR shadow on scroll ──
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  nav.style.boxShadow = window.scrollY > 10
    ? '0 4px 20px rgba(0,0,0,.1)'
    : '0 1px 12px rgba(0,0,0,.07)';
});

// ── TYPING effect in hero ──
const typingEl = document.getElementById('typing');
const words = ['Student Developer', 'Web Enthusiast', 'Problem Solver', 'Open Source Fan'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
  const word = words[wordIndex];
  if (isDeleting) {
    typingEl.textContent = word.substring(0, charIndex--);
  } else {
    typingEl.textContent = word.substring(0, charIndex++);
  }
  if (!isDeleting && charIndex === word.length + 1) {
    isDeleting = true;
    setTimeout(type, 1500);
    return;
  }
  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
  }
  setTimeout(type, isDeleting ? 60 : 100);
}
type();
