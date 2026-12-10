// Vitrine : menu mobile, recherche à deux onglets, index des métiers, consentement, guillochage de la carte cadeau.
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
    client: { lib: 'Service', val: 'Massage sportif', lieu: 'Paris 11e', go: 'Voir les étudiants', route: 'client/explorer' },
    etudiant: { lib: 'Ce que vous savez faire', val: 'Massage sportif', lieu: 'Paris 11e', go: 'Préparer une annonce', route: 'etudiant/annonce' }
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
  const metiers = [
    ['beaute', 'scissors', 'Coiffure', 'Coupe, couleur, balayage', 'CAP, BP, écoles privées', 'Gratuit à 15 €', 'coiffure'],
    ['beaute', 'sparkles', 'Esthétique', 'Soin visage, manucure, épilation', 'CAP, BTS esthétique', 'Gratuit à 12 €', 'esthetique'],
    ['beaute', 'hand-heart', 'Massage bien-être', 'Massage relaxant, sportif', 'Écoles de praticiens', 'Gratuit à 20 €', 'massage'],
    ['sante', 'person-standing', 'Kinésithérapie', 'Bilan, rééducation simple', 'IFMK, 3e à 5e année', 'Gratuit', 'sante', true],
    ['sante', 'smile', 'Soins dentaires', 'Détartrage, contrôle', 'Faculté, centre de soins universitaire', 'Tarif réduit', 'sante', true],
    ['sante', 'stethoscope', 'Ostéopathie', 'Consultation en clinique pédagogique', 'Écoles agréées, 5e année', 'Gratuit à 15 €', 'sante', true],
    ['numerique', 'code-xml', 'Développement web', 'Site vitrine, appli, automatisation', 'BUT, licences, écoles', '20 à 80 €', 'web'],
    ['numerique', 'pen-tool', 'Graphisme', 'Logo, affiche, identité', 'DN MADE, écoles d’art', '10 à 50 €', 'graphisme'],
    ['numerique', 'camera', 'Photographie', 'Portrait, événement, produit', 'Écoles de photo', 'Gratuit à 30 €', 'photo'],
    ['conseil', 'scale', 'Droit', 'Relecture de bail, démarches', 'Masters, cliniques juridiques', 'Gratuit à 10 €', 'droit', true],
    ['conseil', 'calculator', 'Comptabilité', 'Budget, déclaration, devis', 'BTS, DCG', 'Gratuit à 15 €', 'compta'],
    ['conseil', 'languages', 'Langues', 'Traduction, conversation', 'Licences LLCE, LEA', '5 à 20 €', 'langues'],
    ['conseil', 'book-open', 'Cours particuliers', 'Maths, physique, prépa bac', 'Licences, écoles d’ingénieurs', '8 à 18 €', 'cours'],
    ['maison', 'chef-hat', 'Cuisine', 'Repas pour 10, cours à domicile', 'Écoles hôtelières', '10 à 40 €', 'cuisine'],
    ['maison', 'dumbbell', 'Coaching sportif', 'Séance individuelle', 'STAPS, BPJEPS', 'Gratuit à 12 €', 'sport'],
    ['maison', 'wrench', 'Réparation', 'Vélo, petit électroménager', 'CAP, bac pro', '5 à 25 €', 'reparation']
  ];
  const liste = $('#index-metiers');
  liste.innerHTML = metiers.map(([fam, ic, nom, ex, fil, prix, slug, enc], i) => `
    <li class="metier${i > 5 ? ' replie' : ''}" data-famille="${fam}">
      <a href="client.html#client/guichet?metier=${slug}">
        <span class="ico"><svg class="i"><use href="#i-${ic}"/></svg></span>
        <span><span class="nom">${nom}${enc ? '<span class="encadre">Encadré</span>' : ''}</span><span class="ex">${ex} · ${fil}</span></span>
        <span class="prix"><b class="num">${prix}</b>par séance</span>
      </a>
    </li>`).join('');
  $$('.filtre').forEach(f => f.addEventListener('click', () => {
    $$('.filtre').forEach(x => x.setAttribute('aria-pressed', x === f));
    $$('.metier').forEach(m => { m.hidden = f.dataset.famille !== 'tous' && m.dataset.famille !== f.dataset.famille; });
    const tous = f.dataset.famille === 'tous', ouvert = $('#tout-voir').getAttribute('aria-expanded') === 'true';
    $$('.metier').forEach((m, i) => m.classList.toggle('replie', tous && !ouvert && i > 5));
    $('#tout-voir').hidden = !tous;
    $('#nb-metiers').textContent = $$('.metier:not([hidden])').length + ' métiers affichés';
  }));
  $('#tout-voir').addEventListener('click', e => {
    const ouvert = e.currentTarget.getAttribute('aria-expanded') !== 'true';
    $$('.metier').forEach((m, i) => m.classList.toggle('replie', !ouvert && i > 5));
    e.currentTarget.setAttribute('aria-expanded', ouvert);
    e.currentTarget.textContent = ouvert ? 'Réduire la liste' : 'Voir les 16 métiers';
  });

  // Choix de consentement photo
  $$('.consentement [role=radio]').forEach(b => b.addEventListener('click', () => {
    $$('.consentement [role=radio]').forEach(x => x.setAttribute('aria-checked', x === b));
  }));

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
