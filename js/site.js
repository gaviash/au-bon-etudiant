// Vitrine : menu mobile, recherche à deux onglets, pastilles des métiers, guillochage de la carte cadeau.
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Menu mobile
  const burger = $('.burger'), menu = $('#menu');
  burger.addEventListener('click', () => {
    const ouvert = menu.classList.toggle('ouvert');
    burger.setAttribute('aria-expanded', ouvert);
  });
  const fermer = () => { menu.classList.remove('ouvert'); burger.setAttribute('aria-expanded', false); };
  $$('#menu a').forEach(a => a.addEventListener('click', fermer));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('ouvert')) { fermer(); burger.focus(); } });

  // Flèches gauche et droite dans les groupes d'onglets et de boutons radio
  document.addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const b = e.target.closest('[role=tab],[role=radio]'); if (!b) return;
    const g = [...b.parentElement.querySelectorAll('[role=tab],[role=radio]')], i = g.indexOf(b);
    const n = g[(i + (e.key === 'ArrowRight' ? 1 : g.length - 1)) % g.length]; n.focus(); n.click(); e.preventDefault();
  });

  // Recherche : l'onglet change le libellé et la destination dans l'app
  const modes = {
    client: { lib: 'Service', val: 'Massage sportif', lieu: 'Paris 11e', go: 'Réserver', route: 'client/explorer' },
    etudiant: { lib: 'Ce que vous savez faire', val: 'Massage sportif', lieu: 'Paris 11e', go: 'Proposer', route: 'etudiant/annonce' }
  };
  let mode = 'client';
  $$('.onglets button').forEach(b => b.addEventListener('click', () => {
    modes[mode].val = $('#q-service').value; modes[mode].lieu = $('#q-lieu').value;
    mode = b.dataset.mode;
    $('#q-lieu').value = modes[mode].lieu;
    $$('.onglets button').forEach(x => { x.setAttribute('aria-selected', x === b); x.tabIndex = x === b ? 0 : -1; });
    $('#lib-service').textContent = modes[mode].lib;
    $('#q-service').value = modes[mode].val;
    $('#lib-go').textContent = modes[mode].go;
  }));
  $('#recherche').addEventListener('submit', e => {
    e.preventDefault();
    const p = new URLSearchParams({ q: $('#q-service').value.trim(), lieu: $('#q-lieu').value.trim() });
    location.href = modes[mode].route.split('/')[0] + '.html#' + modes[mode].route + '?' + p;
  });

  // Index des métiers (données de démonstration)
  const metiers = [ // icône, nom, filtre du guichet, encadré
    ['scissors', 'Coiffure', 'coiffure'], ['sparkles', 'Esthétique', 'esthetique'], ['hand-heart', 'Massage bien-être', 'massage'],
    ['stethoscope', 'Santé encadrée', 'sante', true], ['code-xml', 'Développement web', 'web'], ['pen-tool', 'Graphisme', 'graphisme'],
    ['camera', 'Photographie', 'photo'], ['scale', 'Droit', 'droit', true], ['calculator', 'Comptabilité', 'compta'],
    ['languages', 'Langues', 'langues'], ['book-open', 'Cours particuliers', 'cours'], ['chef-hat', 'Cuisine', 'cuisine'],
    ['dumbbell', 'Coaching sportif', 'sport'], ['wrench', 'Réparation', 'reparation']
  ];
  // Une pastille par métier, vers le guichet filtré
  $('#index-metiers').innerHTML = metiers.map(([ic, nom, slug, enc]) => `
    <li class="metier"><a href="client.html#client/guichet?metier=${slug}"><span class="ico"><svg class="i"><use href="#i-${ic}"/></svg></span><span class="nom">${nom}</span>${enc ? '<span class="encadre">Encadré</span>' : ''}</a></li>`).join('');

  // Guillochage de la carte cadeau : lignes ondulées façon billet
  const NS = 'http://www.w3.org/2000/svg';
  $$('svg.guilloche').forEach(svg => {
    for (let k = 0; k < 24; k++) {
      let d = '';
      for (let i = 0; i <= 200; i++) {
        const x = -260 + i * 2.6;
        const y = -165 + k * 14 + 9 * Math.sin(x / 26 + k * 0.55) + 4 * Math.sin(x / 9 - k);
        d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
      }
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', d);
      svg.appendChild(p);
    }
  });
})();
