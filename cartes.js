(function () {
  if (typeof DONNEES === 'undefined') return;

  function el(tag, classe, texte) {
    const e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texte) e.textContent = texte;
    return e;
  }

  function image(item) {
    if (!item.image) return null;
    const img = document.createElement('img');
    img.src = item.image;
    img.alt = '';
    img.loading = 'lazy';
    img.onerror = () => img.remove();
    return img;
  }

  function carteActivite(item) {
    const a = el('a', 'act');
    a.href = 'detail.html?id=' + encodeURIComponent(item.id);
    const media = el('div', 'act__img', item.icone || '');
    const img = image(item);
    if (img) media.appendChild(img);
    const txt = el('div', 'act__txt');
    txt.appendChild(el('h3', '', item.titre));
    txt.appendChild(el('p', '', item.resume || ''));
    txt.appendChild(el('span', 'lire', 'En savoir plus'));
    a.appendChild(media);
    a.appendChild(txt);
    return a;
  }

  function carteProjet(item) {
    const a = el('a', 'projet');
    a.href = 'detail.html?id=' + encodeURIComponent(item.id);
    const media = el('div', 'photo', item.icone || '');
    const img = image(item);
    if (img) media.appendChild(img);
    const pt = el('div', 'pt');
    const etat = item.etat || item.date;
    if (etat) pt.appendChild(el('span', item.etat === 'En place' ? 'badge' : 'badge c', etat));
    pt.appendChild(el('h3', '', item.titre));
    pt.appendChild(el('p', '', item.resume || ''));
    pt.appendChild(el('span', 'lire', 'En savoir plus'));
    a.appendChild(media);
    a.appendChild(pt);
    return a;
  }

  const zones = {
    activite: ['liste-activites', carteActivite],
    projet: ['liste-projets', carteProjet],
    realisation: ['liste-realisations', carteProjet]
  };

  Object.keys(zones).forEach((type) => {
    const conteneur = document.getElementById(zones[type][0]);
    if (!conteneur) return;
    DONNEES.filter((d) => d.type === type).forEach((item) =>
      conteneur.appendChild(zones[type][1](item))
    );
  });
})();