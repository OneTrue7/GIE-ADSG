(function () {
  const fiche = document.getElementById('fiche');
  const retour = document.getElementById('retour');
  const id = new URLSearchParams(window.location.search).get('id');
  const liste = typeof DONNEES !== 'undefined' ? DONNEES : [];
  const item = liste.find((d) => d.id === id);

  const sections = { activite: 'activites', projet: 'projets', realisation: 'realisations' };
  const libelles = { activite: 'Activité', projet: 'Projet', realisation: 'Réalisation' };
  const retours = { activite: 'aux activités', projet: 'aux projets', realisation: 'aux réalisations' };

  function el(tag, classe, texte) {
    const e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texte) e.textContent = texte;
    return e;
  }

  if (!item) {
    fiche.appendChild(el('h1', 'detail__titre', 'Page introuvable'));
    fiche.appendChild(el('p', '', 'Cette page n’existe pas ou a été déplacée.'));
    return;
  }

  document.title = item.titre + ' – GIE And Defar Sunu Gox';
  retour.href = 'index.html#' + (sections[item.type] || 'accueil');
  retour.textContent = '← Retour ' + (retours[item.type] || 'à l’accueil');

  const tags = el('div', 'detail__tags');
  tags.appendChild(el('span', 'badge', libelles[item.type] || ''));
  if (item.etat) tags.appendChild(el('span', item.etat === 'En place' ? 'badge' : 'badge c', item.etat));
  if (item.date) tags.appendChild(el('span', 'badge c', item.date));
  fiche.appendChild(tags);

  fiche.appendChild(el('h1', 'detail__titre', item.titre));

  const media = el('div', 'detail__media', item.icone || '');
  if (item.image) {
    const img = document.createElement('img');
    img.src = item.image;
    img.alt = item.titre;
    img.onerror = () => img.remove();
    media.appendChild(img);
  }
  fiche.appendChild(media);

  const texte = el('div', 'detail__texte');
  (item.texte || []).forEach((p) => texte.appendChild(el('p', '', p)));
  fiche.appendChild(texte);

  if (item.contact) {
    const bloc = el('div', 'detail__bloc');
    bloc.appendChild(el('h2', '', 'Pour plus d’informations'));
    const c = el('div', 'detail__contact');
    if (item.contact.nom) c.appendChild(el('p', '', item.contact.nom));
    if (item.contact.tel) {
      const a = el('a', '', item.contact.tel);
      a.href = 'tel:+221' + item.contact.tel.replace(/\D/g, '');
      c.appendChild(a);
    }
    bloc.appendChild(c);
    fiche.appendChild(bloc);
  }

  if (item.video) {
    const bloc = el('div', 'detail__bloc');
    bloc.appendChild(el('h2', '', 'Vidéo'));
    const v = document.createElement('video');
    v.controls = true;
    v.playsInline = true;
    v.preload = 'metadata';
    if (item.poster) v.poster = item.poster;
    v.src = item.video;
    bloc.appendChild(v);
    fiche.appendChild(bloc);
  }

  if (item.photos && item.photos.length) {
    const bloc = el('div', 'detail__bloc');
    bloc.appendChild(el('h2', '', 'Photos'));
    const galerie = el('div', 'galerie');
    item.photos.forEach((src) => {
      const img = document.createElement('img');
      img.src = src;
      img.alt = item.titre;
      img.loading = 'lazy';
      img.onerror = () => img.remove();
      galerie.appendChild(img);
    });
    bloc.appendChild(galerie);
    fiche.appendChild(bloc);
  }

  const partage = el('a', 'partage', 'Partager sur WhatsApp');
  partage.href = 'https://wa.me/?text=' + encodeURIComponent(item.titre + ' – ' + window.location.href);
  partage.target = '_blank';
  partage.rel = 'noopener';
  fiche.appendChild(partage);
})();