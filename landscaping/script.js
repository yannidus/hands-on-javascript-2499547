// MTLawntransformation — site interactions (no dependencies)

const nav = document.querySelector('.nav');
const toggle = document.querySelector('.nav__toggle');

// Solid nav background once the user scrolls past the top
const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 20);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.nav__links a').forEach((link) =>
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);

// Before / after slider
document.querySelectorAll('.compare').forEach((el) => {
  const range = el.querySelector('.compare__range');
  const update = () => el.style.setProperty('--pos', `${range.value}%`);
  range.addEventListener('input', update);
  update();
});

// Reveal sections and count up stats as they scroll into view
const revealTargets = document.querySelectorAll(
  '.section__head, .service, .gallery__item, .split__text, .compare, .about__photo, .steps li, .contact__info, .form'
);
revealTargets.forEach((el) => el.classList.add('reveal'));

const countUp = (el) => {
  const target = Number(el.dataset.count);
  const start = performance.now();
  const duration = 1200;
  const tick = (now) => {
    const t = Math.min((now - start) / duration, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        entry.target.querySelectorAll?.('[data-count]').forEach(countUp);
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );
  revealTargets.forEach((el) => io.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add('is-visible'));
  document.querySelectorAll('[data-count]').forEach((el) => (el.textContent = el.dataset.count));
}

// Quote form — client-side validation.
// To receive submissions, point this at a form backend (e.g. Formspree,
// Netlify Forms, or your own endpoint) where marked below.
const form = document.getElementById('quote-form');
const status = form.querySelector('.form__status');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;
  form.querySelectorAll('[required]').forEach((field) => {
    const ok = field.value.trim() !== '' && field.checkValidity();
    field.classList.toggle('is-invalid', !ok);
    if (!ok) valid = false;
  });

  if (!valid) {
    status.className = 'form__status err';
    status.textContent = 'Please fill in your name, phone and a valid email.';
    return;
  }

  // TODO: send `new FormData(form)` to your form backend here.
  const name = form.elements.name.value.trim().split(' ')[0];
  status.className = 'form__status ok';
  status.textContent = `Thanks, ${name}! We'll be in touch within one business day.`;
  form.reset();
});

document.getElementById('year').textContent = new Date().getFullYear();

// Gallery lightbox
const lightbox = document.querySelector('.lightbox');
const lightboxImg = lightbox.querySelector('img');
let lastFocused = null;
const closeLightbox = () => {
  lightbox.hidden = true;
  document.body.style.overflow = '';
  lastFocused?.focus();
};
document.querySelectorAll('.gallery__item').forEach((item) =>
  item.addEventListener('click', () => {
    lastFocused = item;
    lightboxImg.src = item.dataset.full;
    lightboxImg.alt = item.querySelector('img').alt;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightbox.querySelector('.lightbox__close').focus();
  })
);
lightbox.addEventListener('click', (e) => { if (e.target !== lightboxImg) closeLightbox(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !lightbox.hidden) closeLightbox(); });

// Respect reduced-motion: pause the background video
const aboutVideo = document.querySelector('.about__photo video');
if (aboutVideo && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  aboutVideo.removeAttribute('autoplay');
  aboutVideo.pause();
}
