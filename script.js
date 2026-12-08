document.documentElement.classList.add('js');

const observateur = new IntersectionObserver((elements) => {
  elements.forEach(el => {
    if (el.isIntersecting) {
      el.target.classList.add('visible');
      observateur.unobserve(el.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => observateur.observe(el));

const header = document.getElementById('header');
if (header) {
  const majEntete = () => header.classList.toggle('scrolled', window.scrollY > 60);
  window.addEventListener('scroll', majEntete);
  majEntete();
}

const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
if (burger && nav) {
  burger.addEventListener('click', () => {
    const ouvert = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', ouvert);
  });
  nav.querySelectorAll('a').forEach(lien =>
    lien.addEventListener('click', () => nav.classList.remove('open'))
  );
}

const observateurChiffres = new IntersectionObserver((elements) => {
  elements.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const cible = +el.dataset.count;
    let n = 0;
    const pas = Math.max(1, Math.round(cible / 30));
    const minuteur = setInterval(() => {
      n = Math.min(cible, n + pas);
      el.textContent = n;
      if (n === cible) clearInterval(minuteur);
    }, 40);
    observateurChiffres.unobserve(el);
  });
}, { threshold: 0.6 });
document.querySelectorAll('[data-count]').forEach(c => observateurChiffres.observe(c));

const wa = document.querySelector('.wa');
if (wa) {
  const fermerWa = () => wa.removeAttribute('open');
  wa.querySelectorAll('.wa__menu a').forEach(lien =>
    lien.addEventListener('click', () => setTimeout(fermerWa, 150))
  );
  document.addEventListener('click', (e) => {
    if (!wa.contains(e.target)) fermerWa();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') fermerWa();
  });
  window.addEventListener('pageshow', fermerWa);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) fermerWa();
  });
}

const lienMail = document.getElementById('lienMail');
const mailAutre = document.getElementById('mailAutre');
if (lienMail && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
  lienMail.href = 'mailto:anddefarsunugox@gmail.com?subject=' + encodeURIComponent('Demande d’information');
  lienMail.removeAttribute('target');
  if (mailAutre) mailAutre.remove();
}