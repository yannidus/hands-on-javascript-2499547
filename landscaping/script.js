// MTLawntransformation — site interactions (no dependencies)
{
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.nav__toggle');

  // Nav turns ivory once the user scrolls past the top
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  document.querySelectorAll('.nav__links a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  // Before / after slider
  document.querySelectorAll('.compare').forEach((el) => {
    const range = el.querySelector('.compare__range');
    const update = () => el.style.setProperty('--pos', `${range.value}%`);
    range.addEventListener('input', update);
    update();
  });

  // Respect reduced motion for the craft video
  const video = document.querySelector('.craft__media video');
  if (video && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.removeAttribute('autoplay');
    video.pause();
  }

  // Portfolio lightbox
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
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!lightbox.hidden) closeLightbox();
    if (nav.classList.contains('is-open')) setMenu(false);
  });

  // Consultation form.
  // To receive requests, set FORM_ENDPOINT to a form backend URL
  // (e.g. Formspree or Netlify Forms). Until then, nothing is sent.
  const FORM_ENDPOINT = '';
  const form = document.getElementById('quote-form');
  const status = form.querySelector('.form__status');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll('[required]').forEach((field) => {
      const ok = field.value.trim() !== '' && field.checkValidity();
      field.classList.toggle('is-invalid', !ok);
      if (!ok) valid = false;
    });
    if (!valid) {
      status.className = 'form__status err';
      status.textContent = 'Veuillez indiquer votre nom, votre téléphone et un courriel valide.';
      return;
    }

    const name = form.elements.name.value.trim().split(' ')[0];
    if (!FORM_ENDPOINT) {
      status.className = 'form__status ok';
      status.textContent = `Merci, ${name}. Les demandes en ligne ne sont pas encore activées. Veuillez nous téléphoner ou nous écrire directement.`;
      return;
    }
    try {
      const res = await fetch(FORM_ENDPOINT, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(res.statusText);
      status.className = 'form__status ok';
      status.textContent = `Merci, ${name}. Nous vous répondrons en moins d’un jour ouvrable.`;
      form.reset();
    } catch {
      status.className = 'form__status err';
      status.textContent = 'Une erreur est survenue lors de l’envoi. Veuillez nous téléphoner ou nous écrire.';
    }
  });

  document.getElementById('year').textContent = new Date().getFullYear();
}
