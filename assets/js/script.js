'use strict';

document.documentElement.classList.add('js');

/* ---------- Theme toggle ---------- */
const root = document.documentElement;
const themeBtn = document.querySelector('[data-theme-toggle]');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

const currentTheme = () => root.dataset.theme || (prefersDark.matches ? 'dark' : 'light');

themeBtn.addEventListener('click', () => {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) { /* storage unavailable */ }
});

/* ---------- Mobile nav ---------- */
const navToggle = document.querySelector('[data-nav-toggle]');
const navList = document.querySelector('[data-nav-list]');
const navLinks = document.querySelectorAll('[data-nav-link]');

const setNav = (open) => {
  navList.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', String(open));
};

navToggle.addEventListener('click', () => setNav(!navList.classList.contains('open')));
navLinks.forEach((link) => link.addEventListener('click', () => setNav(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setNav(false); });
document.addEventListener('click', (e) => {
  if (!navList.contains(e.target) && !navToggle.contains(e.target)) setNav(false);
});

/* ---------- Header border on scroll ---------- */
const header = document.querySelector('[data-header]');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- Active nav link + reveal ---------- */
if ('IntersectionObserver' in window) {
  const sections = [...navLinks]
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => spy.observe(s));

  const revealer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('in'); obs.unobserve(entry.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  document.querySelectorAll('.reveal').forEach((el) => revealer.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
}

/* ---------- Contact form: compose an email ---------- */
const form = document.querySelector('[data-contact-form]');
const note = document.querySelector('[data-form-note]');
const TO = 'lalitdevjakher@gmail.com';

form.addEventListener('submit', (e) => {
  e.preventDefault();
  let firstInvalid = null;
  form.querySelectorAll('input, textarea').forEach((el) => {
    const ok = el.checkValidity() && el.value.trim() !== '';
    el.closest('.field').classList.toggle('invalid', !ok);
    if (!ok && !firstInvalid) firstInvalid = el;
  });

  if (firstInvalid) {
    note.textContent = 'Please fill in your name, a valid email and a message.';
    note.classList.add('error');
    firstInvalid.focus();
    return;
  }

  const { name, email, message } = Object.fromEntries(new FormData(form));
  const subject = `Portfolio enquiry from ${name.trim()}`;
  const body = `${message.trim()}\n\n— ${name.trim()} (${email.trim()})`;
  window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  note.classList.remove('error');
  note.textContent = 'Your email app should open now. If it doesn’t, write to ' + TO + '.';
});

/* ---------- Footer year ---------- */
const yearEl = document.querySelector('[data-year]');
if (yearEl) yearEl.textContent = new Date().getFullYear();
