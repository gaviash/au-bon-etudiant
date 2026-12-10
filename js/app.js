// App de démonstration Au Bon Étudiant : chaque séance est un billet à deux talons.
// Un routeur par hash, deux rôles (Léa cliente, Clara étudiante), données fictives.
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ic = (n, c = 'i') => `<svg class="${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const eur = n => n === 0 ? 'Gratuit' : n.toLocaleString('fr-FR', { minimumFractionDigits: n % 1 ? 2 : 0 }) + ' €';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const sansAccent = x => String(x).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

  // ---------- Données de démonstration (toutes fictives) ----------
  const METIERS = {
    coiffure: ['scissors', 'Coiffure'], esthetique: ['sparkles', 'Esthétique'], massage: ['hand-heart', 'Massage'],
    sante: ['stethoscope', 'Santé encadrée'], web: ['code-xml', 'Développement web'], graphisme: ['pen-tool', 'Graphisme'],
    photo: ['camera', 'Photo'], droit: ['scale', 'Droit'], compta: ['calculator', 'Comptabilité'],
    langues: ['languages', 'Langues'], cours: ['book-open', 'Cours'], cuisine: ['chef-hat', 'Cuisine'],
    sport: ['dumbbell', 'Sport'], reparation: ['wrench', 'Réparation']
  };
  const S = [
    { id: 's1', ini: 'CL', nom: 'Clara Lefèvre', court: 'Clara', metier: 'sante', alt: 'massage', filiere: 'Kinésithérapie, 3e année', ecole: 'IFMK Paris-Est', titre: 'Massage sportif et bilan', duree: '1 h', prix: 0, ou: 'Paris 11e', dist: 0.8, note: 4.9, avis: 32, encadre: 'Clinique pédagogique de l’institut, tuteur présent', lieu: 'À l’institut', profil: 'Sportif ou sportive, douleurs légères, sans pathologie en cours', desc: 'Bilan de 15 minutes puis massage sportif ciblé (jambes, dos). Je vous laisse un programme d’étirements à refaire chez vous.', prochain: 'Aujourd’hui 18:30' },
    { id: 's2', ini: 'YB', nom: 'Yanis Benali', court: 'Yanis', metier: 'web', filiere: 'BUT Informatique, 2e année', ecole: 'IUT de Paris', titre: 'Site vitrine pour un commerce', duree: '3 séances', prix: 40, ou: 'Paris 18e · ou à distance', dist: 3.4, note: 4.8, avis: 12, encadre: 'Projet suivi par un enseignant référent', lieu: 'À distance et un rendez-vous', profil: 'Commerce ou association avec un besoin simple (5 pages max.)', desc: 'Je conçois et mets en ligne un site de 5 pages, responsive, avec formulaire de contact et fiche Google. Vous gardez les accès.', prochain: 'Lun. 14 déc.' },
    { id: 's3', ini: 'AK', nom: 'Aya Koné', court: 'Aya', metier: 'droit', filiere: 'Master 2 Droit des affaires', ecole: 'Clinique juridique de l’université', titre: 'Relecture de bail ou de contrat', duree: '45 min', prix: 10, ou: 'Paris 5e', dist: 2.1, note: 5.0, avis: 9, encadre: 'Clinique juridique, avocat superviseur', lieu: 'À la clinique juridique', profil: 'Particulier, bail d’habitation, contrat de travail ou de prestation', desc: 'Je relis votre document avec vous, repère les clauses à risque et vous explique vos droits. Avis relu par l’avocat superviseur.', prochain: 'Ven. 11 déc.' },
    { id: 's4', ini: 'IM', nom: 'Inès Moreau', court: 'Inès', metier: 'coiffure', filiere: 'BP Coiffure, 2e année', ecole: 'École de coiffure du Marais', titre: 'Coupe et brushing', duree: '1 h 30', prix: 0, ou: 'Paris 11e', dist: 1.2, note: 4.7, avis: 41, encadre: 'Salon d’application, formatrice présente', lieu: 'Au salon de l’école', profil: 'Cheveux mi-longs à longs, sans coloration récente', desc: 'Coupe dégradée et brushing, pour préparer l’épreuve pratique de janvier. Shampoing et soins fournis par l’école.', prochain: 'Sam. 12 déc.' },
    { id: 's5', ini: 'HM', nom: 'Hugo Martin', court: 'Hugo', metier: 'photo', filiere: 'École de photographie, 3e année', ecole: 'École de photo de Paris', titre: 'Portrait en extérieur, 10 photos', duree: '1 h', prix: 25, ou: 'Paris 20e', dist: 4.0, note: 4.8, avis: 18, encadre: 'Retouches validées par un enseignant', lieu: 'Parc de Belleville', profil: 'Toute personne qui veut un portrait pro ou perso', desc: 'Séance en lumière naturelle, 10 photos retouchées livrées sous 7 jours. Vous choisissez l’usage de chaque photo.', prochain: 'Dim. 13 déc.' },
    { id: 's6', ini: 'SD', nom: 'Sarah Dubois', court: 'Sarah', metier: 'compta', filiere: 'DCG, 2e année', ecole: 'Lycée Jean-Lurçat, DCG', titre: 'Budget et déclaration de revenus', duree: '1 h', prix: 0, ou: 'Paris 13e · ou en visio', dist: 2.9, note: 4.9, avis: 14, encadre: 'Cas relu par une enseignante', lieu: 'En visio ou à la médiathèque', profil: 'Étudiant, jeune actif, première déclaration', desc: 'On fait votre budget mensuel ensemble et on prépare votre déclaration de revenus, pas à pas.', prochain: 'Mar. 15 déc.' },
    { id: 's7', ini: 'MH', nom: 'Mehdi Haddad', court: 'Mehdi', metier: 'sante', filiere: 'Chirurgie dentaire, 5e année', ecole: 'Centre de soins dentaires universitaire', titre: 'Détartrage et contrôle', duree: '45 min', prix: 15, ou: 'Paris 12e', dist: 2.6, note: 4.8, avis: 27, encadre: 'Enseignant chirurgien-dentiste présent', lieu: 'Au centre de soins universitaire', profil: 'Adulte, sans soin urgent', desc: 'Contrôle complet et détartrage au centre de soins de la faculté, sous la responsabilité d’un enseignant.', prochain: 'Ven. 11 déc.' },
    { id: 's8', ini: 'LG', nom: 'Lou Garnier', court: 'Lou', metier: 'graphisme', filiere: 'DN MADE Graphisme, 3e année', ecole: 'École Estienne', titre: 'Logo et carte de visite', duree: '2 séances', prix: 30, ou: 'Paris 13e · ou à distance', dist: 3.1, note: 4.9, avis: 11, encadre: 'Projet présenté en atelier', lieu: 'À distance', profil: 'Petite activité, association, projet perso', desc: 'Trois pistes de logo, une retenue et déclinée en carte de visite. Fichiers sources fournis.', prochain: 'Lun. 14 déc.' },
    { id: 's9', ini: 'NL', nom: 'Nathan Leroy', court: 'Nathan', metier: 'cours', filiere: 'Licence de mathématiques, 3e année', ecole: 'Sorbonne Université', titre: 'Cours de maths, niveau lycée', duree: '1 h 30', prix: 12, ou: 'Paris 5e', dist: 1.9, note: 4.7, avis: 22, encadre: '', lieu: 'À la bibliothèque ou chez vous', profil: 'Lycéen, de la seconde à la terminale', desc: 'Méthode, exercices types du bac et fiches de révision. Première séance de bilan offerte.', prochain: 'Mer. 16 déc.' },
    { id: 's10', ini: 'EP', nom: 'Emma Petit', court: 'Emma', metier: 'esthetique', filiere: 'CAP Esthétique, 2e année', ecole: 'École d’esthétique Opéra', titre: 'Manucure et soin des mains', duree: '1 h', prix: 0, ou: 'Paris 9e', dist: 2.4, note: 4.6, avis: 35, encadre: 'Formatrice présente', lieu: 'À l’école', profil: 'Ongles naturels, sans vernis semi-permanent', desc: 'Manucure complète et pose de vernis classique, pour l’examen pratique de février.', prochain: 'Lun. 14 déc.' },
    { id: 's11', ini: 'JF', nom: 'Jules Fabre', court: 'Jules', metier: 'cuisine', filiere: 'École hôtelière, 2e année', ecole: 'École hôtelière de Paris', titre: 'Dîner pour 8 personnes', duree: '1 soirée', prix: 35, ou: 'Paris et proche banlieue', dist: 5.2, note: 4.9, avis: 8, encadre: '', lieu: 'Chez vous', profil: 'Repas de famille ou entre amis, cuisine équipée', desc: 'Entrée, plat, dessert de saison. Courses à votre charge, liste envoyée la veille.', prochain: 'Sam. 19 déc.' },
    { id: 's12', ini: 'LR', nom: 'Léna Roux', court: 'Léna', metier: 'sport', filiere: 'Master STAPS, 1re année', ecole: 'UFR STAPS', titre: 'Coaching course à pied', duree: '1 h', prix: 0, ou: 'Paris 12e', dist: 2.7, note: 4.8, avis: 16, encadre: '', lieu: 'Bois de Vincennes', profil: 'Débutant ou reprise, objectif 10 km', desc: 'Séance de fractionné adaptée et plan d’entraînement de 4 semaines.', prochain: 'Dim. 13 déc.' },
    { id: 's13', ini: 'TN', nom: 'Tom Nguyen', court: 'Tom', metier: 'reparation', filiere: 'Bac pro Maintenance des cycles', ecole: 'Lycée professionnel', titre: 'Révision complète de vélo', duree: '1 h', prix: 8, ou: 'Paris 19e', dist: 4.4, note: 4.7, avis: 19, encadre: 'Atelier du lycée, professeur présent', lieu: 'À l’atelier du lycée', profil: 'Vélo de ville ou VTC', desc: 'Réglage freins et vitesses, graissage, contrôle complet. Pièces à votre charge.', prochain: 'Mer. 16 déc.' },
    { id: 's14', ini: 'CB', nom: 'Camille Bernard', court: 'Camille', metier: 'langues', filiere: 'Licence LEA anglais-espagnol', ecole: 'Université Paris Cité', titre: 'Traduction anglais, 2 pages', duree: '48 h', prix: 15, ou: 'À distance', dist: 0, note: 4.9, avis: 13, encadre: 'Relue par une enseignante', lieu: 'À distance', profil: 'Lettre de motivation, CV, courrier', desc: 'Traduction soignée de 2 pages vers l’anglais, relue par une enseignante de l’université.', prochain: 'Sous 48 h' }
  ];
  const parId = id => S.find(s => s.id === id) || S[0];
  const existe = id => S.some(s => s.id === id);
  const de = n => /^[AEIOUYÉÈÊÂÎÔ]/i.test(n) ? 'd’' + n : 'de ' + n; // « d’Inès », « de Clara »
  const net = prix => Math.round(prix * 85) / 100; // gratification moins la commission fictive de 15 %
  const lieuOk = p => ['sante', 'massage'].includes(p.metier) && p.lieu === 'À l’institut';
  const msgConforme = p => lieuOk(p) ? 'Niveau conforme : 3e année de kinésithérapie, séance encadrée par l’institut.' : ['sante', 'massage'].includes(p.metier) ? 'Vos séances doivent avoir lieu à l’institut, sous la supervision de votre tuteur.' : 'Votre filière ne couvre pas ce métier : l’annonce sera refusée.';
  const CLARA = 'Clara Lefèvre';
  let numero = 430; // prochains numéros de billet émis pendant la démo

  // ---------- État de la démo ----------
  const state = {
    role: 'client',
    filtre: { metier: '', q: '', gratuit: false, encadre: false, tri: 'proche' },
    lieu: 'Paris 11e',
    // Billets de Léa. statut : emis (en attente de l'étudiant), confirme, areunir (séance passée), reuni (talons réunis), annule
    billets: [
      { id: 'b412', num: '0412', sid: 's1', jour: 'Ce soir', date: 'Jeu. 10 déc.', heure: '18:30', statut: 'confirme', salle: 'Salle 3' },
      { id: 'b398', num: '0398', sid: 's4', jour: 'Hier', date: 'Mer. 9 déc.', heure: '16:00', statut: 'areunir', compost: 'Composté hier, 16:04' },
      { id: 'b421', num: '0421', sid: 's3', jour: 'Jeudi 17', date: 'Jeu. 17 déc.', heure: '17:00', statut: 'emis' },
      { id: 'b377', num: '0377', sid: 's2', jour: '17 nov.', date: 'Mar. 17 nov.', heure: '14:00', statut: 'reuni', avis: 5, texte: 'Site livré en avance, et Yanis m’a montré comment le modifier.', photo: 'public' },
      { id: 'b361', num: '0361', sid: 's5', jour: '2 nov.', date: 'Lun. 2 nov.', heure: '10:00', statut: 'reuni', avis: 4, texte: 'Belle lumière, des portraits que j’utilise enfin.', photo: 'floute' },
      { id: 'b344', num: '0344', sid: 's6', jour: '20 oct.', date: 'Mar. 20 oct.', heure: '18:00', statut: 'reuni', avis: 5, texte: 'Ma première déclaration, enfin claire.', photo: 'prive' },
      { id: 'b329', num: '0329', sid: 's13', jour: '4 oct.', date: 'Dim. 4 oct.', heure: '11:00', statut: 'reuni', avis: 5, texte: 'Vélo comme neuf.', photo: 'public' }
    ],
    // Carnet de Clara : demandes à émettre et souches des séances
    demandes: [
      { id: 'd1', ini: 'MD', nom: 'Marc D.', service: 'Bilan postural', date: 'Ven. 11 déc.', heure: '10:00', note: 'Douleurs au bas du dos après la course.' },
      { id: 'd2', ini: 'SR', nom: 'Sofia R.', service: 'Massage sportif et bilan', date: 'Sam. 12 déc.', heure: '14:00', note: 'Prépare un semi-marathon en mars.' }
    ],
    souches: [
      { id: 'c412', num: '0412', ini: 'LM', nom: 'Léa Martin', service: 'Massage sportif et bilan', date: 'Jeu. 10 déc.', heure: '18:30', statut: 'confirme' },
      { id: 'c405', num: '0405', ini: 'TB', nom: 'Thomas B.', service: 'Bilan postural', date: 'Mar. 8 déc.', heure: '10:00', statut: 'reuni' },
      { id: 'c401', num: '0401', ini: 'SR', nom: 'Sofia R.', service: 'Massage sportif et bilan', date: 'Lun. 7 déc.', heure: '14:00', statut: 'reuni' }
    ],
    points: 1200, seuil: 1500,
    cartes: [{ enseigne: 'Decathlon', montant: 20, quand: 'reçue le 2 déc.', code: 'DKT4-9QX2-77LM', vu: false }],
    journal: [
      ['ticket', 'Talon rendu · Sofia R.', '7 déc. · massage sportif', '+150 pts', 'plus'],
      ['ticket', 'Talon rendu · Thomas B.', '8 déc. · bilan postural', '+150 pts', 'plus'],
      ['gift', 'Carte Decathlon 20 €', '2 déc. · 10 talons échangés', '−1 500 pts', 'moins'],
      ['coins', 'Gratification · atelier mobilité', '28 nov. · 12 € après commission', '+12,00 €', 'plus']
    ],
    conv: 0,
    messages: {
      client: [
        { ini: 'CL', nom: 'Clara Lefèvre', sujet: 'Billet N° 0412 · massage sportif', fil: [
          ['sys', 'Billet N° 0412 confirmé pour ce soir, 18:30'],
          ['lui', 'Bonjour Léa ! Venez en tenue de sport, avec une serviette si possible.'],
          ['moi', 'Parfait, j’arrive directement de la salle.'],
          ['lui', 'Super. Entrée par le 14 rue Oberkampf, interphone « Institut ». À tout à l’heure !']] },
        { ini: 'AK', nom: 'Aya Koné', sujet: 'Billet N° 0421 · relecture de bail', fil: [
          ['sys', 'Billet N° 0421 émis pour jeudi 17 déc., 17:00'],
          ['lui', 'Bonjour, pouvez-vous m’envoyer le bail en PDF avant la séance ? Je le relirai avec mon superviseur.']] },
        { ini: 'IM', nom: 'Inès Moreau', sujet: 'Billet N° 0398 · coupe et brushing', fil: [
          ['sys', 'Inès a rendu son talon N° 0398'],
          ['lui', 'Merci encore d’être venue ! Si vous êtes d’accord, je peux mettre une photo floutée dans mon portfolio.']] }
      ],
      etudiant: [
        { ini: 'LM', nom: 'Léa Martin', sujet: 'Souche N° 0412 · ce soir 18:30', fil: [
          ['sys', 'Billet N° 0412 confirmé pour ce soir, 18:30'],
          ['moi', 'Bonjour Léa ! Venez en tenue de sport, avec une serviette si possible.'],
          ['lui', 'Parfait, j’arrive directement de la salle.']] },
        { ini: 'MD', nom: 'Marc D.', sujet: 'Demande de billet · bilan postural', fil: [
          ['sys', 'Marc demande un billet pour vendredi 11 déc., 10:00'],
          ['lui', 'Bonjour, est-ce que le bilan convient pour des douleurs lombaires ?']] },
        { ini: 'SR', nom: 'Sofia R.', sujet: 'Demande de billet · massage sportif', fil: [
          ['sys', 'Sofia demande un billet pour samedi 12 déc., 14:00'],
          ['lui', 'Bonjour Clara, je prépare un semi en mars, merci pour la séance de la dernière fois !']] }
      ]
    },
    pub: { metier: 'sante', titre: 'Massage sportif et bilan', duree: '1 h', type: 'gratuit', montant: 15, lieu: 'À l’institut', creneaux: ['Lun 18:00', 'Mer 18:00', 'Jeu 18:00', 'Sam 10:00', 'Sam 14:00'] },
    verif: { fichier: null },
    choix: { jour: 0, heure: '', sid: '' },
    composte: false,
    consentTmp: 'prive'
  };
  const billetDe = id => state.billets.find(b => b.id === id);

  const NAV = {
    client: [['accueil', 'ticket', 'Mes billets', () => state.billets.filter(b => b.statut === 'areunir').length || ''], ['guichet', 'store', 'Le guichet'], ['talons', 'layers', 'Mes talons'], ['compte', 'user', 'Mon compte'], ['messages', 'message-square', 'Messages', () => 1]],
    etudiant: [['accueil', 'notebook-tabs', 'Mon carnet', () => state.demandes.length || ''], ['agenda', 'calendar', 'Agenda'], ['vente', 'plus', 'Mettre en vente'], ['portfolio', 'image', 'Talons signés'], ['portefeuille', 'wallet', 'Portefeuille'], ['messages', 'message-square', 'Messages', () => 2], ['verification', 'badge-check', 'Mon statut'], ['compte', 'user', 'Mon compte']]
  };
  const BAS = { client: ['accueil', 'guichet', 'talons', 'messages'], etudiant: ['accueil', 'agenda', 'vente', 'portefeuille', 'messages'] };
  const COURT = { accueil: 'Billets', guichet: 'Guichet', talons: 'Talons', messages: 'Messages', agenda: 'Agenda', vente: 'Vendre', portefeuille: 'Points' };
  const COURT_ETU = { accueil: 'Carnet' };
  const MOI = { client: ['LM', 'Léa Martin', 'Paris 11e'], etudiant: ['CL', 'Clara Lefèvre', 'Kiné · 3e année'] };
  // Un étudiant qui vient de s'inscrire (« Camille ») remplace Clara dans l'en-tête et le compte
  const moi = role => { const nv = role === 'etudiant' && state.verif.nouveau; return nv ? [esc(nv.slice(0, 2).toUpperCase()), esc(nv), 'Statut à vérifier'] : MOI[role]; };

  // ---------- Le billet ----------
  const PALIERS = ['Émis', 'Confirmé', 'Composté', 'Talons réunis'];
  const palier = st => ({ emis: 1, confirme: 2, areunir: 3, reuni: 4, annule: 0 }[st] || 0);
  const guilloche = '<svg class="guilloche" viewBox="-260 -170 520 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true"></svg>';
  const marque = '<span class="logo"><small>Au Bon</small>Étudiant</span>';
  const etoiles = n => `<span class="etoiles" aria-label="${n} sur 5">${ic('star').repeat(n)}</span>`;

  // o : { cls, titre, haut, champs:[[libellé, valeur]], etat, talonQui, num, talon (html), tampon, label }
  const billet = o => `
    <article class="billet ${o.cls || ''}" ${o.id ? `id="${o.id}"` : ''} aria-label="${esc(o.label || 'Billet ' + o.titre)}">
      <div class="corps">${guilloche}
        <div class="b-haut">${marque}<span>${o.haut}</span></div>
        <h3>${o.titre}</h3>
        <dl class="b-champs">${o.champs.map(([l, v]) => `<div><dt>${l}</dt><dd>${v}</dd></div>`).join('')}</dl>
        ${o.etat !== undefined ? `<ol class="b-etat" aria-label="Étapes du billet">${PALIERS.map((p, i) => `<li class="${i < o.etat ? 'fait' : ''}" ${i === o.etat - 1 ? 'aria-current="step"' : ''}>${p}</li>`).join('')}</ol>` : ''}
      </div>
      <div class="talon">${guilloche}
        <div><span class="t-qui">${o.talonQui}</span><b class="t-num num">N° ${o.num}</b></div>
        ${o.talon || ''}
      </div>
      ${o.tampon ? `<span class="tampon ${o.tampon[0]}">${o.tampon[1]}</span>` : ''}
    </article>`;

  const composteur = (txt, fait, rouge) => `<div class="composteur${fait ? ' fait' : ''}"><img src="assets/mascotte-${rouge ? 'rouge' : 'blanc'}.png" alt="" width="551" height="614"><span>${txt}</span></div>`;

  // Billet de Léa, rendu selon son statut
  function billetClient(b, grand) {
    const s = parId(b.sid);
    const champs = [['Étudiant·e', `${s.court} ${s.nom.split(' ')[1][0]}.`], ['Filière', s.filiere.split(',')[0]], ['Heure', `<span class="num">${b.heure}</span>`], ['Lieu', s.lieu]];
    if (grand) champs.push(['Tarif', s.prix ? `${eur(s.prix)} payés` : 'Gratuit'], ['Caution', '20 € · empreinte'], ['Cadre', s.encadre ? s.encadre.split(',')[0] : 'Niveau vérifié'], ['Date', b.date]);
    const o = { id: 'billet-' + b.id, titre: s.titre, haut: `${b.jour} · ${b.heure}`, champs, etat: b.statut === 'confirme' && grand && state.composte ? 3 : palier(b.statut), num: b.num, talonQui: 'Talon de Léa', label: `Billet N° ${b.num}, ${s.titre}` };
    if (b.statut === 'confirme' && !grand) { o.cls = 'avenir'; o.talon = composteur('À composter le jour J'); }
    if (b.statut === 'confirme' && grand) { o.cls = 'grand'; o.talon = composteur(state.composte ? 'Composté à 18:27' : 'À composter à l’arrivée', state.composte) + `<button class="t-action" type="button" data-action="toast" data-t="14 rue Oberkampf, Paris 11e (adresse fictive)">${ic('map-pin')}Voir le lieu</button>`; }
    if (b.statut === 'areunir') { o.cls = 'separe'; o.talonQui = `Talon ${de(s.court)}`; o.talon = composteur(b.compost || 'Composté'); }
    if (b.statut === 'emis') { o.cls = 'attente'; o.tampon = ['ambre', `Confirmation attendue · ${s.court}`]; }
    if (b.statut === 'annule') { o.cls = 'attente'; o.tampon = ['sang', 'Annulé']; }
    if (b.statut === 'reuni') { o.cls = 'reuni'; o.tampon = ['vert', 'Talons réunis']; }
    return billet(o);
  }

  // Petit talon de collection
  const talonMini = b => { const s = parId(b.sid); return `
    <a class="t-mini" href="#client/talon?id=${b.id}">
      <span class="t-n num">N° ${b.num}</span>
      <b>${s.titre}</b>
      <span class="t-q">${s.court} · ${s.filiere.split(',')[0]} · ${b.jour}</span>
      ${b.avis ? etoiles(b.avis) : '<span class="t-q">Talon à signer</span>'}
    </a>`; };

  // Billet en vente au guichet
  const vente = s => `
    <a class="vente" href="#client/service?id=${s.id}">
      <span class="v-corps">
        <span class="v-qui"><span class="mono">${s.ini}</span><span><b>${s.titre}</b><span>${s.court} · ${s.filiere.split(',')[0]}</span></span></span>
        <span class="v-meta"><span>${ic('map-pin')}${s.ou.split(' ·')[0]}</span><span>${ic('calendar-clock')}${s.prochain}</span>${s.encadre ? `<span class="enc">${ic('graduation-cap')}Encadré</span>` : ''}</span>
      </span>
      <span class="v-souche"><b class="num">${s.prix ? eur(s.prix) : '0 €'}</b><span>${s.prix ? 'le billet' : 'gratuit'}</span><span class="v-note">${ic('star')}${s.note.toFixed(1).replace('.', ',')}</span></span>
    </a>`;

  const chiffres = n => `<div class="chiffres" aria-hidden="true">${String(Math.max(0, n)).padStart(4, '0').split('').map(c => `<span>${c}</span>`).join('')}</div>`;
  const carteCadeau = (montant, sous, verrou) => `
    <div class="cc${verrou ? ' verrou' : ''}">${guilloche}
      <div class="h">${marque}${ic(verrou ? 'lock' : 'gift')}</div>
      <div class="b"><b class="num">${montant} €</b><span>${sous}</span></div>
    </div>`;
  const vignette = type => ({
    web: '<span class="vign web"><i></i><i></i><i></i><i></i></span>',
    doc: '<span class="vign doc"><i></i><i></i><i></i><i></i><i></i></span>',
    plan: '<span class="vign plan"><i></i><i></i><i></i><i></i></span>',
    flou: `<span class="vign-flou-wrap"><span class="vign flou"></span><span class="tag">${ic('eye-off')}Visage flouté</span></span>`,
    net: `<span class="vign-flou-wrap"><span class="vign flou net"></span><span class="tag">${ic('eye')}Publication complète</span></span>`,
    prive: `<span class="vign prive">${ic('lock')}<b>Photo privée</b></span>`
  }[type]);

  // ---------- Vues client ----------
  const V = {};

  V['client/accueil'] = () => {
    const ce = state.billets.find(b => b.statut === 'confirme');
    const ar = state.billets.filter(b => b.statut === 'areunir');
    const at = state.billets.filter(b => b.statut === 'emis' || (b.statut === 'confirme' && b !== ce));
    const reunis = state.billets.filter(b => b.statut === 'reuni');
    const arHtml = ar.map(b => { const s = parId(b.sid); return `
    <h2 class="sec">À réunir <small>la séance d’${b.jour === 'Hier' ? 'hier' : b.jour}</small></h2>
    <section class="a-reunir" id="reunir-${b.id}">${billetClient(b, false)}
      <div class="consigne"><p><b>${s.court} a rendu son talon.</b> Rendez le vôtre si la séance a bien eu lieu : ${s.prix ? `${eur(net(s.prix))} lui sont versés en carte cadeau` : `${s.court} reçoit 150 points`}. Sans réponse, les talons se réunissent seuls dans 22&nbsp;h.</p>
      <div class="actions">${b.litige ? `<span class="tag ambre">${ic('triangle-alert')}Signalement en cours : rien n’est versé</span>` : `<button class="bouton" type="button" data-action="reunir" data-id="${b.id}">${ic('check')}Rendre mon talon</button><button class="bouton second" type="button" data-action="signaler" data-id="${b.id}">Signaler un problème</button>`}</div></div>
    </section>`; }).join('');
    return `
    <div class="tete compacte"><div><h1>Vos billets, <em>Léa.</em></h1><p>Un billet par séance, coupé en deux talons : un pour vous, un pour l’étudiant.</p></div></div>
    ${arHtml}
    ${ce ? `<h2 class="sec">Ce soir <small>avec ${parId(ce.sid).court}</small></h2><section aria-label="Ce soir">${billetClient(ce, true)}
      <div class="sous-billet"><a class="bouton petit second" href="#client/messages?fil=${ce.sid}">${ic('message-square')}Écrire à ${parId(ce.sid).court}</a>${state.composte ? '<span class="tag vert">' + ic('circle-check') + 'Billet composté, bonne séance</span>' : `<button class="bouton petit" type="button" data-action="composter">${ic('ticket')}Composter mon billet</button>`}<span class="discret">Le jour J, on composte en arrivant : l’étudiante sait que vous êtes là.</span></div></section>` : ''}
    ${at.length ? `<h2 class="sec">À venir <small>billets émis et confirmés</small></h2><div class="pile">${at.map(b => billetClient(b, false)).join('')}</div>` : ''}
    <h2 class="sec">Mes talons <a href="#client/talons">Toute la collection</a></h2>
    <div class="talons">
      <div class="t-pile"><b class="num">${reunis.length}</b><span>talons gardés cette année. Chacun a fait avancer un étudiant vers son diplôme.</span></div>
      ${reunis.slice(0, 4).map(talonMini).join('')}
    </div>
    <h2 class="sec">Au guichet près de chez vous <a href="#client/guichet">Tout le guichet</a></h2>
    <div class="guichet">${['s4', 's7', 's8'].map(id => vente(parId(id))).join('')}</div>`;
  };

  V['client/guichet'] = p => {
    if (p.get('metier') !== null) { state.filtre.metier = p.get('metier') || ''; if (p.get('q') === null) Object.assign(state.filtre, { q: '', gratuit: false, encadre: false }); }
    if (p.get('q') !== null) { state.filtre.q = p.get('q') || ''; if (p.get('metier') === null) Object.assign(state.filtre, { metier: '', gratuit: false, encadre: false }); }
    if (p.get('lieu')) state.lieu = /paris/i.test(p.get('lieu')) ? p.get('lieu') : 'Paris (démo disponible à Paris seulement)';
    return `
    <div class="tete"><div><h1>Le <em>guichet</em></h1><p>${S.length} offres de billets autour de ${esc(state.lieu)} cette semaine. Données de démonstration.</p></div></div>
    <form class="recherche-app" data-form="filtre-q">${ic('search')}<input id="r-guichet" name="q" value="${esc(state.filtre.q)}" placeholder="Une coupe, un site, un bail à relire…" aria-label="Rechercher un billet"><button class="bouton petit" type="submit">Chercher</button></form>
    <div class="filtres-ligne">
      <div class="puces defile" role="group" aria-label="Métier">
        <button type="button" class="puce" data-action="metier" data-m="" aria-pressed="${!state.filtre.metier}">Tous</button>
        ${Object.entries(METIERS).map(([k, [i, l]]) => `<button type="button" class="puce" data-action="metier" data-m="${k}" aria-pressed="${state.filtre.metier === k}">${ic(i)}${l}</button>`).join('')}
      </div>
      <div class="options">
        <label class="interrupteur"><span>Gratuit</span><input type="checkbox" id="f-gratuit" data-action="gratuit" ${state.filtre.gratuit ? 'checked' : ''}></label>
        <label class="interrupteur"><span>Encadré</span><input type="checkbox" id="f-encadre" data-action="encadre" ${state.filtre.encadre ? 'checked' : ''}></label>
        <div class="segment" role="group" aria-label="Trier par">${[['proche', 'Distance'], ['note', 'Note'], ['prix', 'Prix']].map(([k, l]) => `<button type="button" data-action="tri" data-t="${k}" aria-pressed="${state.filtre.tri === k}">${l}</button>`).join('')}</div>
      </div>
    </div>
    <section id="resultats" aria-live="polite">${resultats()}</section>`;
  };

  function resultats() {
    const f = state.filtre, q = sansAccent(f.q.trim());
    const l = S.filter(s => (!f.metier || s.metier === f.metier || s.alt === f.metier) && (!f.gratuit || s.prix === 0) && (!f.encadre || s.encadre) &&
      (!q || sansAccent([s.titre, s.filiere, METIERS[s.metier][1], s.desc].join(' ')).includes(q)));
    l.sort(f.tri === 'note' ? (a, b) => b.note - a.note : f.tri === 'prix' ? (a, b) => a.prix - b.prix : (a, b) => a.dist - b.dist);
    if (!l.length) return `<div class="vide">${ic('ticket')}<b>Aucun billet pour ces critères</b><p>Retirez un filtre ou essayez un autre mot, par exemple « coupe » ou « site ».</p><button class="bouton petit second" type="button" data-action="reinit">Tout réafficher</button></div>`;
    return `<p class="resultats-tete"><b>${l.length} offre${l.length > 1 ? 's' : ''}</b><span class="discret">Paris · cette semaine</span></p><div class="guichet">${l.map(vente).join('')}</div>`;
  }

  const JOURS = [['Ven.', '11', 'Ven. 11 déc.'], ['Sam.', '12', 'Sam. 12 déc.'], ['Lun.', '14', 'Lun. 14 déc.'], ['Mar.', '15', 'Mar. 15 déc.'], ['Mer.', '16', 'Mer. 16 déc.'], ['Jeu.', '17', 'Jeu. 17 déc.']];
  const HEURES = [['11:30', '14:00', '16:00'], ['09:30', '11:00'], ['18:00', '19:00'], [], ['17:00', '18:30'], ['10:00', '17:00']];
  const pris = new Set(); // créneaux déjà émis : « sid|jour|heure »

  V['client/service'] = p => {
    if (!existe(p.get('id'))) return `<div class="vide">${ic('ticket')}<b>Ce billet n’est plus en vente</b><p>L’étudiant l’a peut-être retiré.</p><a class="bouton petit" href="#client/guichet">Retour au guichet</a></div>`;
    const s = parId(p.get('id'));
    const premier = Math.max(0, heuresDe(s).findIndex(h => h.length));
    state.choix = { jour: premier, heure: '', sid: s.id };
    return `
    <a class="fil" href="#client/guichet">${ic('arrow-left')}Retour au guichet</a>
    <div class="cote">
      <div class="grille" style="gap:28px">
        <div>
          <div class="puces"><span class="tag rouge">${ic(METIERS[s.metier][0])}${METIERS[s.metier][1]}</span>${s.encadre ? `<span class="tag rouge">${ic('graduation-cap')}Encadré</span>` : ''}</div>
          <h1 class="titre-fiche">${s.titre}</h1>
          <p class="chapeau-fiche">${s.desc}</p>
        </div>
        <div class="carte fiche-etu"><span class="mono xl">${s.ini}</span><div><b>${s.nom}</b><span class="discret">${s.filiere} · ${s.ecole} (fictif)</span><span class="puces"><span class="tag vert">${ic('badge-check')}Statut vérifié</span><span class="tag">${ic('star')}${s.note.toFixed(1).replace('.', ',')} · ${s.avis} talons signés</span></span></div></div>
        <div>
          <h2 class="sec">Choisir votre billet</h2>
          <div class="jours" role="group" aria-label="Jour">${JOURS.map(([j, n], i) => { const H = heuresDe(s); return `<button type="button" class="jour" data-action="jour" data-i="${i}" aria-pressed="${i === premier}" ${H[i].length ? '' : `disabled aria-label="${j} ${n} : complet"`}><span>${H[i].length ? j : 'Complet'}</span><b class="num">${n}</b></button>`; }).join('')}</div>
          <div class="heures" role="group" aria-label="Heure" id="heures">${heures(premier)}</div>
          <div class="specimen-m" id="specimen-m">${specimen(s)}</div>
          <button class="bouton plein cta-mobile" type="button" data-action="reserver" id="btn-reserver-m" disabled>Choisir une heure</button>
        </div>
        <div class="faits">
          <div class="fait">${ic('clock')}<span>Durée</span><b>${s.duree}</b></div>
          <div class="fait">${ic('map-pin')}<span>Lieu</span><b>${s.lieu}</b></div>
          <div class="fait">${ic('graduation-cap')}<span>Encadrement</span><b>${s.encadre || 'Étudiant seul, niveau vérifié'}</b></div>
        </div>
        <div class="carte"><h3>Profil recherché</h3><p style="margin-top:6px">${s.profil}</p></div>
        <div>
          <h2 class="sec">Talons signés</h2>
          <ul class="avis">
            <li><span class="qui"><b>Thomas, 34 ans</b>${etoiles(5)}</span><p>« Très à l’écoute, explications claires. On sent le sérieux de la formation. »</p></li>
            <li><span class="qui"><b>Nadia, 27 ans</b>${etoiles(5)}</span><p>« Ponctuel, précis, et le suivi par message après la séance est un vrai plus. »</p></li>
          </ul>
          <p class="demo-note">Avis de démonstration.</p>
        </div>
      </div>
      <aside class="collant grille aside-fiche" style="gap:14px">
        <p class="etiquette">Votre billet, avant émission</p>
        <div id="specimen">${specimen(s)}</div>
        <button class="bouton plein" type="button" data-action="reserver" id="btn-reserver" disabled>Choisir une heure</button>
        <div class="garanti">${ic('shield-check')}<span>${s.prix ? `${eur(s.prix)} payés à l’émission, conservés jusqu’à ce que vos deux talons soient réunis.` : 'Billet gratuit.'} Caution de 20&nbsp;€ par empreinte bancaire, prélevée seulement en cas d’absence sans prévenir.</span></div>
      </aside>
    </div>`;
  };
  const heuresDe = s => (s.creneaux ? JOURS.map(([j]) => s.creneaux.filter(c => c.startsWith(j.slice(0, 3))).map(c => c.split(' ')[1])) : HEURES).map((l, i) => l.filter(h => !pris.has(`${s.id}|${i}|${h}`)));
  const heures = i => heuresDe(parId(state.choix.sid))[i].map(h => `<button type="button" class="heure" data-action="heure" data-h="${h}" aria-pressed="false">${h}</button>`).join('');
  const specimen = s => billet({ cls: 'specimen', titre: s.titre, haut: 'Spécimen', num: '····', talonQui: 'Votre talon', label: 'Spécimen de votre billet',
    champs: [['Étudiant·e', `${s.court} ${s.nom.split(' ')[1][0]}.`], ['Date', JOURS[state.choix.jour][2]], ['Heure', state.choix.heure ? `<span class="num">${state.choix.heure}</span>` : '<span class="vide-champ">à choisir</span>'], ['Tarif', s.prix ? eur(s.prix) : 'Gratuit']],
    talon: composteur('Émis à la réservation', false, true) });

  V['client/emettre'] = p => {
    if (!existe(p.get('id'))) return V['client/service'](p);
    const s = parId(p.get('id')), j = Number(p.get('j')), h = p.get('h');
    if (!Number.isInteger(j) || !(heuresDe(s)[j] || []).includes(h)) return `<div class="vide">${ic('calendar-clock')}<b>Ce créneau est indisponible</b><p>Il a peut-être été pris entre-temps.</p><a class="bouton petit" href="#client/service?id=${s.id}">Choisir un autre créneau</a></div>`;
    return `
    <a class="fil" href="#client/service?id=${s.id}">${ic('arrow-left')}Changer de créneau</a>
    <div class="tete"><div><h1>Émettre <em>votre billet</em></h1><p>${s.titre} avec ${s.court} · ${JOURS[j][2]}, ${h}</p></div></div>
    <form class="cote" data-form="emettre" data-id="${s.id}" data-j="${j}" data-h="${h}">
      <div class="grille" style="gap:20px">
        <div class="carte grille" style="gap:14px">
          <h3>Paiement et caution</h3>
          <div class="fichier">${ic('credit-card')}<div><b>Visa se terminant par 4242</b><span class="discret">Carte de démonstration</span></div><span class="tag vert">${ic('check')}Enregistrée</span></div>
          <div class="garanti">${ic('lock')}<span>${s.prix ? `<b>${eur(s.prix)} payés maintenant, conservés par Au Bon Étudiant.</b> ${s.court} en reçoit ${eur(net(s.prix))} en carte cadeau (après 15&nbsp;% de commission, fictive) quand vos deux talons sont réunis, ou 48&nbsp;h après la séance sans contestation.` : '<b>Billet gratuit.</b>'} La caution de 20&nbsp;€ est une empreinte : rien n’est prélevé si vous venez.</span></div>
        </div>
        <div class="carte"><label class="champ"><span>Un mot pour ${s.court} (facultatif)</span><textarea id="mot" name="mot" placeholder="Ce qu’il faut savoir avant la séance">${s.metier === 'sante' ? 'Je cours 3 fois par semaine, petite gêne au mollet droit.' : ''}</textarea></label></div>
        <label class="carte interrupteur" style="padding:18px 24px"><span>J’accepte les conditions : annulation gratuite jusqu’à 24&nbsp;h avant, caution en cas d’absence sans prévenir.</span><input type="checkbox" id="cgv" required></label>
        <button class="bouton plein" type="submit">${ic('ticket')}Émettre mon billet</button>
      </div>
      <aside class="collant">${billet({ cls: 'specimen', titre: s.titre, haut: `${JOURS[j][2]} · ${h}`, num: '····', talonQui: 'Votre talon', champs: [['Étudiant·e', `${s.court} ${s.nom.split(' ')[1][0]}.`], ['Lieu', s.lieu], ['Tarif', s.prix ? eur(s.prix) : 'Gratuit'], ['Caution', '20 € · empreinte']], talon: composteur('Émis à la réservation', false, true) })}</aside>
    </form>`;
  };

  V['client/emis'] = p => {
    const b = billetDe(p.get('b'));
    if (!b) return `<div class="vide">${ic('ticket')}<b>Aucun billet émis</b><p>Choisissez un billet au guichet.</p><a class="bouton petit" href="#client/guichet">Aller au guichet</a></div>`;
    const s = parId(b.sid);
    return `<div class="emission"><div class="fente" aria-hidden="true"></div><div class="imprime">${billetClient(b, false)}</div>
      <h1>Billet N° ${b.num} ${{ confirme: 'confirmé', annule: 'annulé' }[b.statut] || 'émis'}.</h1><p>${b.statut === 'annule' ? `${s.court} ne peut pas vous recevoir ${b.date.toLowerCase()}, ${b.heure}. Rien ne vous est débité.` : b.statut === 'confirme' ? `${s.court} a confirmé votre billet pour ${b.date.toLowerCase()}, ${b.heure}.` : `${s.court} reçoit votre demande pour ${b.date.toLowerCase()}, ${b.heure}. Dès qu’elle confirme, votre billet passe au rouge.`}${s.prix && b.statut !== 'annule' ? ` Vos ${eur(s.prix)} restent conservés jusqu’à la réunion des talons.` : ''}</p>
      <div class="puces" style="justify-content:center"><a class="bouton" href="#client/accueil">Voir mes billets</a><a class="bouton second" href="#client/messages?fil=${s.id}">Écrire à ${s.court}</a></div></div>`;
  };

  V['client/talons'] = () => {
    const reunis = state.billets.filter(b => b.statut === 'reuni');
    const annules = state.billets.filter(b => b.statut === 'annule');
    return `
    <div class="tete"><div><h1>Mes <em>talons</em></h1><p>Chaque talon gardé est une séance honorée. Signez-le pour laisser votre avis : il rejoint le portfolio de l’étudiant.</p></div></div>
    <div class="bilan-talons"><div><b class="num">${reunis.length}</b><span>talons réunis</span></div><div><b class="num">${reunis.filter(b => b.avis).length}</b><span>talons signés</span></div><div><b class="num">${new Set(reunis.map(b => b.sid)).size}</b><span>étudiants aidés</span></div></div>
    <div class="collection">${reunis.map(talonMini).join('')}</div>
    ${annules.length ? `<h2 class="sec">Billets annulés</h2>${annules.map(b => billetClient(b, false)).join('')}` : ''}
    <p class="demo-note">Talons de démonstration.</p>`;
  };

  V['client/talon'] = p => {
    const b = billetDe(p.get('id'));
    if (!b || b.statut !== 'reuni') return `<div class="vide">${ic('calendar-clock')}<b>Ce talon n’est pas encore à signer</b><p>On signe son talon une fois la séance passée et les deux talons réunis.</p><a class="bouton petit" href="#client/accueil">Mes billets</a></div>`;
    const s = parId(b.sid); state.consentTmp = b.photo || 'prive';
    return `
    <a class="fil" href="#client/talons">${ic('arrow-left')}Mes talons</a>
    <div class="tete"><div><h1>Signer <em>votre talon</em></h1><p>${s.titre} avec ${s.court} · ${b.date}. Votre signature devient un avis vérifié dans son portfolio.</p></div></div>
    <form class="cote" data-form="signer" data-id="${b.id}">
      <div class="grille" style="gap:20px">
        <div class="carte grille" style="gap:14px"><h3>Votre note</h3><div class="note-choix" role="radiogroup" aria-label="Note sur 5">${[1, 2, 3, 4, 5].map(n => `<button type="button" role="radio" aria-checked="${b.avis === n}" aria-label="${n} sur 5" data-action="note" data-n="${n}" class="${b.avis >= n ? 'on' : ''}">${ic('star')}</button>`).join('')}</div>
          <div class="puces">${['Ponctuel·le', 'À l’écoute', 'Travail soigné', 'Bons conseils', 'Je reviendrai'].map((t, i) => `<button type="button" class="puce" data-action="bascule" aria-pressed="${b.qualites ? b.qualites.includes(t) : i < 2}">${t}</button>`).join('')}</div></div>
        <div class="carte"><label class="champ"><span>Votre avis, en quelques mots</span><textarea id="avis-txt" name="avis">${esc(b.texte || '')}</textarea></label></div>
        <div class="carte grille" style="gap:14px">
          <h3>La photo de la séance</h3>
          <p class="discret">${s.court} a pris une photo du résultat. Choisissez ce qu’elle peut en faire ; vous pourrez changer d’avis à tout moment.</p>
          <div class="apercu-photo-m" id="apercu-photo-m">${apercuPhoto()}</div>
          <div class="segment" role="radiogroup" aria-label="Usage de la photo">${[['prive', 'Usage privé'], ['floute', 'Visage flouté'], ['public', 'Publication complète']].map(([k, l]) => `<button type="button" role="radio" data-action="consent" data-c="${k}" aria-checked="${state.consentTmp === k}">${l}</button>`).join('')}</div>
        </div>
        <button class="bouton plein" type="submit">${ic('pen-tool')}Signer mon talon</button>
      </div>
      <aside class="collant grille prioritaire" style="gap:12px">
        <div class="talon-signe">${guilloche}<span class="t-qui">Talon de Léa</span><b class="t-num num">N° ${b.num}</b><b class="t-titre">${s.titre}</b><span class="t-q">${s.court} · ${b.date}</span><div id="apercu-photo">${apercuPhoto()}</div><span class="signature">Léa M.</span></div>
        <p class="discret">Photo et avis disparaissent du portfolio si vous retirez votre accord.</p>
      </aside>
    </form>`;
  };
  const apercuPhoto = () => vignette({ prive: 'prive', floute: 'flou', public: 'net' }[state.consentTmp]);

  V['client/messages'] = p => messagerie('client', p);
  V['etudiant/messages'] = p => messagerie('etudiant', p);
  function messagerie(role, p) {
    const convs = state.messages[role];
    if (p && p.get('fil')) { const f = p.get('fil'), s = S.find(x => x.id === f); let i = convs.findIndex(x => x.ini === f || (s && x.nom === s.nom));
      if (i < 0 && s && role === 'client') { const b = state.billets.find(x => x.sid === s.id); convs.push({ ini: s.ini, nom: s.nom, sujet: b ? `Billet N° ${b.num} · ${s.titre.toLowerCase()}` : s.titre, fil: [['sys', b ? `Conversation ouverte sur le billet N° ${b.num}` : 'Nouvelle conversation']] }); i = convs.length - 1; }
      if (i >= 0) state.conv = i; }
    const c = convs[state.conv] || convs[0];
    return `
    <div class="tete"><div><h1><em>Messages</em></h1><p>Chaque échange est rattaché à son billet : il sert de preuve en cas de litige.</p></div></div>
    <div class="messagerie">
      <div class="convs">${convs.map((x, i) => `<button type="button" class="conv" data-action="conv" data-i="${i}" aria-current="${x === c}"><span class="mono">${x.ini}</span><div><b>${x.nom}</b><span>${esc(x.fil[x.fil.length - 1][1])}</span></div></button>`).join('')}</div>
      <section class="fil-msg" aria-label="Conversation avec ${c.nom}">
        <div class="tete-fil"><span class="mono">${c.ini}</span><div><b>${c.nom}</b><span class="discret">${c.sujet}</span></div><span class="tag vert">${ic('badge-check')}Vérifié</span></div>
        <div class="bulles" id="bulles" role="log" aria-live="polite">${c.fil.map(([t, m]) => t === 'sys' ? `<p class="bulle sys">${ic('ticket')}${esc(m)}</p>` : `<p class="bulle ${t}">${esc(m)}</p>`).join('')}</div>
        <div class="rapides">${(role === 'client' ? ['J’arrive dans 10 min', 'Merci !', 'Je dois décaler'] : ['À tout à l’heure !', 'Pouvez-vous préciser ?', 'Merci pour votre retour']).map(t => `<button type="button" class="puce" data-action="rapide">${t}</button>`).join('')}</div>
        <form class="saisie" data-form="message"><label class="sr" for="msg">Votre message</label><input id="msg" name="msg" placeholder="Écrire à ${c.nom.split(' ')[0]}…" autocomplete="off"><button class="bouton petit" type="submit">${ic('send')}<span class="sr">Envoyer</span></button></form>
      </section>
    </div>`;
  }

  // ---------- Vues étudiant ----------
  const soucheCarte = c => billet({ cls: 'souche-c' + (c.statut === 'confirme' ? ' grand' : ''), titre: c.service, haut: `${c.date} · ${c.heure}`, num: c.num, talonQui: 'Souche de Clara', label: `Souche N° ${c.num}`,
    champs: [['Client·e', c.nom], ['Heure', `<span class="num">${c.heure}</span>`], ['Lieu', 'Institut, salle 3'], ['Tuteur', 'M. Garnier']],
    etat: palier(state.composte && c.statut === 'confirme' ? 'areunir' : c.statut),
    talon: composteur(state.composte ? 'Léa a composté à 18:27' : 'Léa composte en arrivant', state.composte) });

  V['etudiant/accueil'] = () => {
    const ce = state.souches.find(c => c.statut === 'confirme');
    const reste = state.seuil - state.points;
    return `
    <div class="tete"><div><h1>Votre carnet, <em>Clara.</em></h1><p>Vous gardez la souche de chaque billet. ${state.demandes.length ? `${state.demandes.length} billet${state.demandes.length > 1 ? 's' : ''} demandé${state.demandes.length > 1 ? 's' : ''} attend${state.demandes.length > 1 ? 'ent' : ''} votre émission.` : 'Toutes les demandes ont une réponse.'}</p></div><a class="bouton" href="#etudiant/vente">${ic('plus')}Mettre des billets en vente</a></div>
    <div class="cote">
      <div class="grille" style="gap:24px">
        ${ce ? `<section aria-label="Ce soir">${soucheCarte(ce)}<div class="sous-billet"><a class="bouton petit second" href="#etudiant/messages?fil=LM">${ic('message-square')}Écrire à Léa</a>${state.composte ? '<span class="tag vert">' + ic('circle-check') + 'Léa est arrivée, séance en cours</span>' : '<span class="discret">Le talon de Léa sera composté à son arrivée.</span>'}</div></section>` : ''}
        <section class="carte"><h3>Billets demandés</h3><div id="demandes">${demandesHtml()}</div></section>
        <section class="carte"><h3>Souches de la semaine</h3><ul class="souches">${state.souches.filter(c => c !== ce).map(c => `<li><span class="s-num num">N° ${c.num}</span><div><b>${c.service}</b><span class="discret">${c.nom} · ${c.date}, ${c.heure}</span></div><span class="tag ${c.statut === 'reuni' ? 'vert' : 'rouge'}">${ic(c.statut === 'reuni' ? 'check' : 'calendar-clock')}${c.statut === 'reuni' ? 'Talons réunis' : 'À venir'}</span></li>`).join('')}</ul></section>
      </div>
      <aside class="collant grille">
        <div class="carte grille" style="gap:14px">
          <h3>Talons rendus</h3>
          <div class="ligne-chiffres">${chiffres(state.points)}<span class="discret num">/ ${state.seuil.toLocaleString('fr-FR')} pts</span><span class="sr">${state.points} points sur ${state.seuil}</span></div>
          <div class="jauge"><i style="width:${Math.min(100, state.points / state.seuil * 100)}%"></i></div>
          <p class="discret">${reste > 0 ? `Chaque talon rendu sur un billet gratuit vaut 150 points. Encore ${Math.ceil(reste / 150)} avant votre carte de 20 €.` : 'Seuil atteint : votre carte de 20 € vous attend.'}</p>
          ${carteCadeau(20, reste > 0 ? 'Se débloque à 1 500 points' : 'Prête à être échangée', reste > 0)}
          <a class="bouton second plein" href="#etudiant/portefeuille">Ouvrir le portefeuille</a>
        </div>
        <a class="carte lien-carte" href="#etudiant/portfolio">${ic('image')}<span><b>Talons signés</b><span class="discret">6 réalisations dans votre portfolio</span></span>${ic('chevron-right')}</a>
        <a class="carte lien-carte" href="#etudiant/verification">${ic('badge-check')}<span><b>Autorisée à émettre</b><span class="discret">Statut vérifié jusqu’au 31 août 2027</span></span>${ic('chevron-right')}</a>
      </aside>
    </div>`;
  };
  const demandesHtml = () => state.demandes.length ? state.demandes.map(d => `
    <div class="demande"><span class="mono">${d.ini}</span><div class="corps"><b>${d.nom} · ${d.service}</b><span class="discret">${d.date}, ${d.heure} · ${d.prix ? eur(d.prix) : 'gratuit, +150 pts'}</span><span class="discret">« ${esc(d.note)} »</span></div>
    <div class="actions"><button class="bouton petit" type="button" data-action="accepter" data-id="${d.id}">${ic('ticket')}Émettre le billet</button><button class="bouton petit second" type="button" data-action="refuser" data-id="${d.id}">Refuser</button></div></div>`).join('')
    : `<div class="vide" style="margin-top:14px">${ic('circle-check')}<b>Tout est à jour</b><p>Les nouvelles demandes de billet s’afficheront ici.</p></div>`;

  V['etudiant/agenda'] = () => {
    const jours = [['Jeu.', 10], ['Ven.', 11], ['Sam.', 12], ['Lun.', 14], ['Mar.', 15], ['Mer.', 16], ['Jeu.', 17]];
    const ev = {};
    (state.enVente || ['Mer 16:00', 'Sam 10:00']).forEach(c => { const [j, h] = c.split(' '); const k = JOURS.findIndex(x => x[0].startsWith(j)); const i = k < 0 ? -1 : jours.findIndex(x => x[1] === +JOURS[k][1]); if (i >= 0) ev[`${i}-${parseInt(h, 10)}`] = ['libre', 'En vente', `1 billet · ${h}`]; });
    const place = (date, heure, type, titre, qui) => { const m = String(date).match(/(\d+)/); const j = jours.findIndex(x => m && x[1] === +m[1]); if (j >= 0) ev[`${j}-${parseInt(heure, 10)}`] = [type, titre, `${qui} · ${heure}`]; };
    state.souches.forEach(c => place(c.date, c.heure, 'ok', c.service.split(' ').slice(0, 2).join(' '), c.nom.split(' ')[0]));
    state.demandes.forEach(d => place(d.date, d.heure, 'attente', 'Demandé', d.nom.split(' ')[0]));
    let g = '<div></div>' + jours.map(([j, n], i) => `<div class="jh${i === 0 ? ' auj' : ''}">${j}<b class="num">${n}</b></div>`).join('');
    for (let h = 9; h <= 19; h++) {
      g += `<div class="h num">${h}:00</div>`;
      jours.forEach((_, i) => { const e = ev[`${i}-${h}`]; g += `<div class="c">${e ? `<span class="creneau ${e[0]}"><b>${e[1]}</b>${e[2]}</span>` : ''}</div>`; });
    }
    return `
    <div class="tete"><div><h1>Agenda <em>du 10 au 17 décembre</em></h1><p>Billets vendus, billets demandés et billets encore en vente.</p></div><a class="bouton second" href="#etudiant/vente">${ic('plus')}Mettre des billets en vente</a></div>
    <div class="semaine-cadre"><div class="semaine" role="table" aria-label="Du 10 au 17 décembre">${g}</div></div>
    <div class="legende"><span><i style="background:var(--rouge)"></i>Billet confirmé</span><span><i style="background:#FBF0DC;box-shadow:inset 0 0 0 1px #EBCF9A"></i>Billet demandé</span><span><i style="border:1px dashed #B79EA5"></i>Billet en vente</span></div>
    ${state.demandes.length ? `<section class="carte" style="margin-top:24px"><h3>Billets demandés</h3><div id="demandes">${demandesHtml()}</div></section>` : ''}`;
  };

  V['etudiant/vente'] = p => {
    if (p.get('q')) state.pub.titre = p.get('q');
    const pub = state.pub;
    return `
    <div class="tete"><div><h1>Mettre des billets <em>en vente</em></h1><p>Un créneau coché devient un billet au guichet. Votre annonce est publiée si votre niveau correspond au service.</p></div></div>
    <form class="cote" data-form="publier">
      <div class="grille" style="gap:20px">
        <div class="carte grille" style="gap:16px">
          <h3>Le service</h3>
          <div class="ligne-champs">
            <label class="champ"><span>Métier</span><select id="p-metier" data-pub="metier">${Object.entries(METIERS).map(([k, [, l]]) => `<option value="${k}" ${k === pub.metier ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
            <label class="champ"><span>Durée</span><select id="p-duree" data-pub="duree">${['30 min', '45 min', '1 h', '1 h 30', '2 h'].map(d => `<option ${d === pub.duree ? 'selected' : ''}>${d}</option>`).join('')}</select></label>
          </div>
          <label class="champ"><span>Titre du billet</span><input id="p-titre" data-pub="titre" value="${esc(pub.titre)}" maxlength="60"><small>Clair et concret, comme on le dirait à un ami.</small></label>
          <label class="champ"><span>Lieu</span><select id="p-lieu" data-pub="lieu">${['À l’institut', 'À l’école', 'Chez moi', 'À domicile', 'À distance'].map(d => `<option ${d === pub.lieu ? 'selected' : ''}>${d}</option>`).join('')}</select></label>
          <div class="conforme ${lieuOk(pub) ? '' : 'non'}" id="conforme">${ic(lieuOk(pub) ? 'circle-check' : 'triangle-alert')}${msgConforme(pub)}</div>
        </div>
        <div class="carte grille" style="gap:16px">
          <h3>Le prix du billet</h3>
          <div class="choix-type" role="radiogroup" aria-label="Prix du billet">
            <button type="button" class="type" role="radio" data-action="type" data-t="gratuit" aria-checked="${pub.type === 'gratuit'}"><b>Billet gratuit</b><span>Chaque talon rendu vous rapporte 150 points. Au seuil, une carte cadeau.</span></button>
            <button type="button" class="type" role="radio" data-action="type" data-t="grat" aria-checked="${pub.type === 'grat'}"><b>Petite gratification</b><span>Le client paie à l’émission ; vous recevez une carte cadeau quand les talons sont réunis.</span></button>
          </div>
          <div id="bloc-grat" ${pub.type === 'grat' ? '' : 'hidden'}>
            <label class="curseur"><span class="discret">Prix du billet : <b id="p-montant-l" class="num">${pub.montant} €</b></span><input type="range" id="p-montant" data-pub="montant" min="5" max="40" step="1" value="${pub.montant}"></label>
            <div class="ventilation" id="ventilation">${ventilation()}</div>
          </div>
        </div>
        <div class="carte grille" style="gap:14px">
          <h3>Vos billets de la semaine <small class="discret" id="nb-billets">${pub.creneaux.length} billets</small></h3>
          <div class="creneaux-pub" role="group" aria-label="Créneaux">${JOURS.map(([jj, n]) => jj.slice(0, 3)).map((j, k) => `<div class="grille" style="gap:6px"><span class="jt">${j}. ${JOURS[k][1]}</span>${['10:00', '14:00', '18:00'].map(h => `<button type="button" data-action="creneau" data-c="${j} ${h}" aria-pressed="${pub.creneaux.includes(j + ' ' + h)}">${h}</button>`).join('')}</div>`).join('')}</div>
        </div>
        <p class="erreur" id="erreur-pub" role="alert" tabindex="-1" hidden></p>
        <button class="bouton plein" type="submit">${ic('store')}Mettre en vente</button>
      </div>
      <aside class="collant grille prioritaire" style="gap:12px"><p class="etiquette">Votre billet au guichet</p><div id="apercu">${apercu()}</div><p class="discret">Les clients voient aussi votre statut vérifié et vos talons signés.</p></aside>
    </form>`;
  };
  const ventilation = () => {
    const m = +state.pub.montant, com = Math.round(m * 15) / 100, net = m - com, f = x => x.toLocaleString('fr-FR', { minimumFractionDigits: 2 }) + ' €';
    return `<div><span>Payé par le client</span><b class="num">${f(m)}</b></div><div><span>Commission Au Bon Étudiant (15 %, fictif)</span><b class="num">− ${f(com)}</b></div><div class="net"><span>En carte cadeau pour vous</span><b class="num">${f(net)}</b></div>`;
  };
  const apercu = () => { const p = state.pub; return vente({ ...parId('s1'), titre: esc(p.titre || 'Titre du billet'), lieu: p.lieu, prix: p.type === 'grat' ? +p.montant : 0, prochain: p.creneaux[0] ? p.creneaux[0].replace(' ', '. ') : 'à définir', encadre: p.metier === 'sante' ? 'oui' : '' }).replace('<a class="vente"', '<div class="vente"').replace(/<\/a>\s*$/, '</div>'); };

  V['etudiant/portfolio'] = () => `
    <div class="tete"><div><h1>Mes talons <em>signés</em></h1><p>Votre portfolio, vue privée : chaque réalisation est rattachée à un billet réuni et signée par le client. Les employeurs ne voient que les réalisations publiques.</p></div><button class="bouton second" type="button" data-action="copier">${ic('paperclip')}Copier le lien public</button></div>
    <div class="grille g3">
      ${[['plan', 'Programme d’étirements après bilan', 'Marc, 52 ans', '0388', 'public', 'Programme clair, je le fais tous les matins.'],
         ['flou', 'Massage sportif avant semi-marathon', 'Sofia, 29 ans', '0401', 'floute', 'Jambes légères le jour J. Merci !'],
         ['doc', 'Bilan postural et conseils au poste', 'Thomas, 34 ans', '0405', 'public', 'Très à l’écoute, explications claires.'],
         ['prive', 'Récupération après entorse légère', 'Nadia, 27 ans', '0372', 'prive', 'Avis privé, visible par vous seule.'],
         ['doc', 'Massage décontracturant du dos', 'Léa, 31 ans', '0366', 'public', 'Ponctuelle et précise.'],
         ['flou', 'Séance de mobilité pour coureurs', 'Hugo, 24 ans', '0351', 'floute', 'Les exercices m’ont vraiment aidé.']
        ].map(([v, t, q, n, c, a]) => `<article class="real signe"><span class="r-num num">Talon N° ${n}</span>${vignette(v)}<b>${t}</b><p class="citation">« ${a} »</p><span class="signature-mini">${q.split(',')[0]}</span><span class="puces"><span class="tag vert">${ic('ticket')}Talons réunis</span><span class="tag">${ic(c === 'prive' ? 'lock' : c === 'floute' ? 'eye-off' : 'eye')}${{ public: 'Public', floute: 'Flouté', prive: 'Privé' }[c]}</span></span></article>`).join('')}
    </div>
    <p class="demo-note">Réalisations, prénoms et avis de démonstration. En santé, aucune photo n’est publiée sans accord écrit du patient et de l’institut.</p>`;

  V['etudiant/portefeuille'] = () => {
    const reste = state.seuil - state.points;
    return `
    <div class="tete"><div><h1>Mon <em>portefeuille</em></h1><p>Les talons rendus deviennent des points, les points deviennent des cartes cadeaux d’enseignes, achetées pour vous via un agrégateur.</p></div></div>
    <div class="cote">
      <div class="grille" style="gap:20px">
        <div class="carte grille" style="gap:14px">
          <div class="ligne-chiffres">${chiffres(state.points)}<span class="discret num">points sur ${state.seuil.toLocaleString('fr-FR')}</span><span class="sr">${state.points} points sur ${state.seuil}</span></div>
          <div class="jauge"><i style="width:${Math.min(100, state.points / state.seuil * 100)}%"></i></div>
          <div class="pile-talons" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<i class="${i < Math.floor(state.points / 150) ? 'on' : ''}"></i>`).join('')}</div>
          <p class="discret">${reste > 0 ? `${Math.floor(state.points / 150)} talons sur 10 : encore ${Math.ceil(reste / 150)} billets gratuits honorés.` : 'Carnet complet : choisissez votre enseigne.'}</p>
          ${reste > 0 ? `<button class="bouton calme" type="button" data-action="simuler">${ic('sparkles')}Simuler 2 talons rendus (démo)</button>` : ''}
        </div>
        <div>
          <h2 class="sec">Échanger contre une carte</h2>
          <div class="catalogue">${[['Fnac-Darty', '#2B2B2B'], ['Decathlon', '#0E5CA8'], ['Carrefour', '#1A4C9C'], ['Amazon.fr', '#232F3E'], ['Cultura', '#7A2C83'], ['Matériel pro', '#7E0F24'], ['Leroy Merlin', '#32742A'], ['Sephora', '#111111']].map(([n, c]) => `<button type="button" class="enseigne" data-action="enseigne" data-e="${n}" ${reste > 0 ? 'disabled' : ''}><span class="pastille-e" style="background:${c}">${n}</span><span>Carte de 20 €</span></button>`).join('')}</div>
          <p class="demo-note" style="margin-top:12px">${reste > 0 ? 'Les enseignes se débloquent à 1 500 points. ' : ''}Exemples d’enseignes d’un catalogue d’agrégateur. Aucun partenariat réel.</p>
        </div>
        <div class="carte"><h3>Mouvements</h3><ul class="mouvements">${state.journal.map(([i, t, d, v, c]) => `<li><span class="ic">${ic(i)}</span><div><b>${t}</b><span>${d}</span></div><span class="${c} num">${v}</span></li>`).join('')}</ul></div>
      </div>
      <aside class="collant grille"><div class="carte grille" style="gap:14px"><h3>Mes cartes</h3>${state.cartes.map((c, i) => `${carteCadeau(c.montant, c.enseigne + ' · ' + c.quand)}<div class="code"><span>${c.vu ? c.code + ' <small>(code fictif)</small>' : '•••• •••• ••••'}</span><button class="bouton petit second" type="button" data-action="code" data-i="${i}">${ic(c.vu ? 'eye-off' : 'eye')}${c.vu ? 'Masquer' : 'Afficher le code'}</button></div>`).join('')}</div></aside>
    </div>`;
  };

  V['etudiant/verification'] = p => { if (p.get('nouveau') && state.verif.nouveau !== p.get('nouveau').slice(0, 30)) state.verif = { fichier: null, nouveau: p.get('nouveau').slice(0, 30), identite: false }; const nv = state.verif.nouveau; return `
    <div class="tete"><div><h1>${nv ? `Bienvenue, <em>${esc(nv)}.</em>` : 'Autorisée <em>à émettre</em>'}</h1><p>${nv ? 'Votre compte est créé. Pour vendre vos premiers billets, il reste à vérifier votre statut étudiant (démo).' : 'Pour vendre des billets, il faut un statut étudiant vérifié. Renouvellement de rentrée : votre statut reste actif pendant le contrôle (démo).'}</p></div></div>
    <div class="cote">
      <div class="etapes-verif">
        ${nv && !state.verif.identite ? `<div class="ev encours"><span class="rond">1</span><div><b>Identité</b><span class="discret">Pièce d’identité et selfie comparés par notre prestataire. Le document est supprimé après le contrôle.</span><button class="bouton petit" type="button" data-action="identite" style="margin-top:10px;justify-self:start">${ic('id-card')}Lancer la vérification (démo)</button></div><span class="tag rouge">À faire</span></div>`
          : `<div class="ev fait"><span class="rond">${ic('check')}</span><div><b>Identité</b><span class="discret">Pièce d’identité et selfie comparés par notre prestataire. Le document est supprimé après le contrôle.</span></div><span class="tag vert">${ic('badge-check')}Contrôlée</span></div>`}
        <div class="ev ${state.verif.fichier ? 'fait' : nv && !state.verif.identite ? '' : 'encours'}"><span class="rond">${state.verif.fichier ? ic('check') : '2'}</span><div><b>Justificatif de l’année 2026-2027</b><span class="discret">Certificat de scolarité, carte étudiante ou contrat d’apprentissage. Aucun fichier n’est envoyé : c’est une démo.</span>
          ${state.verif.fichier ? `<div class="fichier" style="margin-top:10px">${ic('file-check')}<div><b>${esc(state.verif.fichier.nom)}</b><span class="discret">Déposé à l’instant · ${state.verif.fichier.taille}</span></div><span class="tag ambre">${ic('hourglass')}En contrôle</span></div>`
            : `<label class="depot" style="margin-top:12px" id="depot">${ic('upload')}<b>Déposez votre certificat ici</b><span class="discret">PDF, JPG ou PNG, 10 Mo maximum</span><input type="file" class="sr" id="fichier" accept=".pdf,.jpg,.jpeg,.png"></label><p class="erreur" id="erreur-depot" role="alert" hidden></p>`}</div>${state.verif.fichier ? '' : '<span class="tag rouge">À faire</span>'}</div>
        <div class="ev"><span class="rond">3</span><div><b>Filière et niveau</b><span class="discret">${nv ? 'À renseigner : détermine les billets que vous pouvez vendre.' : 'Kinésithérapie, 3e année : détermine les billets que vous pouvez vendre.'}</span></div><span class="tag">${nv ? 'À venir' : 'Prérempli'}</span></div>
        <div class="ev"><span class="rond">4</span><div><b>Validation par l’équipe</b><span class="discret">Nous relisons votre justificatif sous 48&nbsp;h. Il sera redemandé à la rentrée 2027.</span></div><span class="tag">Sous 48 h</span></div>
      </div>
      <aside class="collant carte grille" style="gap:12px"><h3>Pourquoi ces contrôles ?</h3><p class="discret">Un client n’accepte de confier son dos, son bail ou son site qu’à un vrai étudiant en formation. Votre statut s’imprime sur chaque billet.</p><div class="garanti">${ic('lock')}<span>Le projet prévoit un hébergement dans l’Union européenne ; seul le résultat du contrôle est conservé.</span></div></aside>
    </div>`; };

  // ---------- Mon compte (les deux rôles) ----------
  const carteMembre = (role) => { const [ini, nom, sous] = moi(role); return billet({ cls: 'membre', titre: nom, haut: role === 'client' ? 'Carte de membre' : 'Carte d’émettrice', num: role === 'client' ? 'M-2291' : 'E-0187', talonQui: role === 'client' ? 'Membre depuis' : 'Émettrice depuis', label: 'Carte de membre',
    champs: role === 'client' ? [['Quartier', 'Paris 11e'], ['Talons', `${state.billets.filter(b => b.statut === 'reuni').length} gardés`], ['Caution', 'Visa ··4242'], ['Statut', 'Vérifiée']] : [['Filière', 'Kiné, 3e année'], ['École', 'IFMK Paris-Est'], ['Tuteur', 'M. Garnier'], ['Statut', 'Vérifiée']],
    talon: `<b class="depuis">${role === 'client' ? 'mars 2026' : 'sept. 2026'}</b>` + composteur(sous) }); };
  const reglage = (id, titre, sous, on, fixe) => { const v = (state.reglages || {})[state.role + id]; return `<label class="interrupteur reglage"><span><b>${titre}</b><span class="discret">${sous}</span></span><input type="checkbox" id="${id}" data-action="reglage" ${(v === undefined ? on : v) || fixe ? 'checked' : ''} ${fixe ? 'disabled' : ''}></label>`; };
  const vueCompte = role => `
    <div class="tete"><div><h1>Mon <em>compte</em></h1><p>Vos informations, vos réglages et vos données. Tout est fictif dans cette démo.</p></div></div>
    <div class="cote">
      <div class="grille" style="gap:20px">
        <section class="carte grille" style="gap:6px"><h3>Notifications</h3>
          ${role === 'client' ? reglage('n1', 'Rappel la veille', 'Heure, lieu et consignes de la séance', true) + reglage('n2', 'Talon à rendre', 'Quand l’étudiant a rendu le sien', true) + reglage('n3', 'Nouveaux billets près de chez moi', 'Une fois par semaine, pas plus', false)
            : reglage('n1', 'Billet demandé', 'Dès qu’un client demande un de vos créneaux', true) + reglage('n2', 'Client arrivé', 'Quand le client composte son billet', true) + reglage('n3', 'Rappel de renouvellement', 'Un mois avant la rentrée', true)}
        </section>
        <section class="carte grille" style="gap:12px"><h3>${role === 'client' ? 'Paiement et caution' : 'Rétribution'}</h3>
          ${role === 'client' ? `<div class="fichier">${ic('credit-card')}<div><b>Visa se terminant par 4242</b><span class="discret">Carte de démonstration · sert aux gratifications et aux empreintes de caution</span></div><button class="bouton petit second" type="button" data-action="toast" data-t="Démo : changement de carte non disponible">Changer</button></div>`
            : `<div class="fichier">${ic('gift')}<div><b>Cartes cadeaux d’enseignes</b><span class="discret">Vos talons rendus et vos gratifications nettes y sont convertis</span></div><a class="bouton petit second" href="#etudiant/portefeuille">Portefeuille</a></div>`}
        </section>
        <section class="carte grille" style="gap:12px"><h3>Photos et données</h3>
          ${role === 'client' ? reglage('p1', 'Photos privées par défaut', 'Chaque photo attend votre accord avant de quitter la séance', true) : reglage('p1', 'Accord du client à chaque photo', 'Règle de la plateforme : aucune photo n’entre au portfolio sans accord', true, true)}
          <div class="actions"><button class="bouton petit second" type="button" data-action="exporter">${ic('file-check')}Télécharger mes données (démo)</button><button class="bouton petit second danger" type="button" data-action="toast" data-t="Démo : une vraie suppression demanderait une confirmation par e-mail">Simuler une demande de suppression</button></div>
        </section>
      </div>
      <aside class="collant grille prioritaire" style="gap:14px">${carteMembre(role)}<a class="bouton second plein" href="connexion.html">${ic('log-out')}Se déconnecter</a></aside>
    </div>`;
  V['client/compte'] = () => vueCompte('client');
  V['etudiant/compte'] = () => vueCompte('etudiant');

  // ---------- Routeur ----------
  const vue = $('#vue');
  const ALIAS = { explorer: 'guichet', reservations: 'accueil', annonce: 'vente' };
  function render() {
    const [chemin, qs] = (location.hash.slice(1) || (document.body.dataset.role || 'client') + '/accueil').split('?');
    let [role, page] = chemin.split('/');
    if (!Object.hasOwn(NAV, role)) { role = 'client'; page = 'accueil'; }
    page = ALIAS[page] || page;
    const cle = V[`${role}/${page}`] ? `${role}/${page}` : `${role}/accueil`;
    if (state.role !== role) state.conv = 0;
    state.role = role;
    const html = V[cle](new URLSearchParams(qs || '')); // avant l'en-tête : la vue peut enregistrer un nouvel inscrit
    $$('.role button').forEach(b => b.setAttribute('aria-pressed', b.dataset.role === role));
    const actif = { service: 'guichet', emettre: 'guichet', emis: 'accueil', talon: 'talons' }[page] || page;
    $('#liens').innerHTML = NAV[role].map(([k, i, l, n]) => { const c = n && n(); return `<a href="#${role}/${k}" ${k === actif ? 'aria-current="page"' : ''}>${ic(i)}${l}${c ? `<span class="compte num">${c}</span>` : ''}</a>`; }).join('');
    $('#onglets-bas').innerHTML = BAS[role].map(k => { const [, i] = NAV[role].find(x => x[0] === k); return `<a href="#${role}/${k}" ${k === actif ? 'aria-current="page"' : ''}>${ic(i)}${(role === 'etudiant' && COURT_ETU[k]) || COURT[k]}</a>`; }).join('');
    const [ini, nom, sous] = moi(role);
    $('#moi').innerHTML = `<a class="moi-lien" href="#${role}/compte"><span class="mono">${ini}</span><div><b>${nom}</b><span>${sous}</span></div></a>`;
    const q = $('.barre-mobile .qui'); q.innerHTML = ic('user') + `<span>${nom.split(' ')[0]}</span>`; q.setAttribute('aria-label', `Mon compte (${nom.split(' ')[0]})`); q.href = `#${role}/compte`; if (page === 'compte') q.setAttribute('aria-current', 'page'); else q.removeAttribute('aria-current');
    const focus = document.activeElement && document.activeElement.id;
    vue.innerHTML = html;
    if (cle !== render.derniere) { vue.classList.remove('entre'); void vue.offsetWidth; vue.classList.add('entre'); const h = $('h1', vue); if (h && render.derniere) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
    else if (focus && document.getElementById(focus)) document.getElementById(focus).focus({ preventScroll: true });
    guilloches();
    document.title = 'Au Bon Étudiant · ' + (($('h1', vue) || {}).textContent || 'L’app');
    $('#annonce-vue').textContent = document.title;
    if (cle !== render.derniere) window.scrollTo({ top: 0 });
    render.derniere = cle;
    sauver();
  }

  function guilloches() {
    $$('svg.guilloche:not(.trace)', vue).forEach(svg => {
      let h = '';
      for (let k = 0; k < 24; k++) { let d = ''; for (let i = 0; i <= 200; i++) { const x = -260 + i * 2.6, y = -165 + k * 14 + 9 * Math.sin(x / 26 + k * .55) + 4 * Math.sin(x / 9 - k); d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); } h += `<path d="${d}"/>`; }
      svg.innerHTML = h; svg.classList.add('trace');
    });
  }

  let toastT;
  function toast(t) {
    const el = $('#toast'); el.innerHTML = ic('circle-check') + esc(t); el.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(() => { el.hidden = true; }, 3000);
  }
  const majChoix = () => {
    const ok = !!state.choix.heure;
    ['#btn-reserver', '#btn-reserver-m'].forEach(sel => { const b = $(sel); if (b) { b.disabled = !ok; b.textContent = ok ? 'Émettre ce billet' : 'Choisir une heure'; } });
    ['#specimen', '#specimen-m'].forEach(sel => { const sp = $(sel); if (sp) sp.innerHTML = specimen(parId(state.choix.sid)); }); guilloches();
  };
  function envoyer(t) {
    t = t.trim(); if (!t) return;
    const c = state.messages[state.role][state.conv]; c.fil.push(['moi', t]);
    const autre = state.role === 'client' ? 'etudiant' : 'client', moi = state.role === 'client' ? 'Léa Martin' : CLARA;
    if (c.nom === (state.role === 'client' ? CLARA : 'Léa Martin')) { const x = state.messages[autre].find(y => y.nom === moi); if (x) x.fil.push(['lui', t]); }
    const bulles = $('#bulles'); bulles.insertAdjacentHTML('beforeend', `<p class="bulle moi">${esc(t)}</p>`); bulles.scrollTop = bulles.scrollHeight;
    const ap = $(`.conv[data-i="${state.conv}"] div span`); if (ap) ap.textContent = t;
  }
  function deposer(f) {
    const ok = /\.(pdf|jpe?g|png)$/i.test(f.name) && f.size > 0 && f.size <= 10e6;
    if (!ok) { const z = $('#erreur-depot'); z.textContent = `« ${f.name} » n’est pas accepté : PDF, JPG ou PNG non vide, 10 Mo maximum.`; z.hidden = false; return; }
    state.verif.fichier = { nom: f.name, taille: Math.max(1, Math.round(f.size / 1024)) + ' Ko' }; toast('Justificatif déposé, contrôle sous 48 h'); render();
  }

  // ---------- Actions ----------
  const A = {
    metier: b => { state.filtre.metier = b.dataset.m; $$('[data-action=metier]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#resultats').innerHTML = resultats(); },
    gratuit: b => { state.filtre.gratuit = b.checked; $('#resultats').innerHTML = resultats(); },
    encadre: b => { state.filtre.encadre = b.checked; $('#resultats').innerHTML = resultats(); },
    tri: b => { state.filtre.tri = b.dataset.t; $$('[data-action=tri]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#resultats').innerHTML = resultats(); },
    reinit: () => { Object.assign(state.filtre, { metier: '', q: '', gratuit: false, encadre: false }); if (location.hash === '#client/guichet') render(); else location.hash = '#client/guichet'; },
    jour: b => { state.choix.jour = +b.dataset.i; state.choix.heure = ''; state.choix.sid = state.choix.sid || 's1'; $$('[data-action=jour]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#heures').innerHTML = heures(+b.dataset.i); majChoix(); },
    heure: b => { state.choix.heure = b.dataset.h; $$('[data-action=heure]').forEach(x => x.setAttribute('aria-pressed', x === b)); majChoix(); },
    reserver: () => { location.hash = `#client/emettre?id=${state.choix.sid}&j=${state.choix.jour}&h=${encodeURIComponent(state.choix.heure)}`; },
    composter: () => { state.composte = true; state.messages.etudiant[0].fil.push(['sys', 'Léa a composté son billet à 18:27']); toast('Billet composté : Clara sait que vous êtes là'); render(); },
    reunir: b => {
      const bi = billetDe(b.dataset.id), s = parId(bi.sid), zone = $('#reunir-' + bi.id);
      if (bi.litige || bi.statut !== 'areunir') return;
      bi.statut = 'reuni'; b.disabled = true; zone.classList.add('reuni');
      const lent = !matchMedia('(prefers-reduced-motion: reduce)').matches;
      setTimeout(() => { zone.querySelector('.billet').insertAdjacentHTML('beforeend', '<span class="tampon vert pose">Talons réunis</span>'); zone.querySelector('.consigne').innerHTML = `<p><b>Talons réunis.</b> La séance est validée : ${s.prix ? `${s.court} reçoit ${eur(net(s.prix))} en carte cadeau` : `${s.court} reçoit ses 150 points`} et peut ajouter cette réalisation à son portfolio. Votre talon rejoint votre collection.</p><a class="bouton" href="#client/talon?id=${bi.id}">${ic('pen-tool')}Signer mon talon</a>`; zone.querySelectorAll('.b-etat li').forEach((li, k, l) => { li.classList.add('fait'); if (k === l.length - 1) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); }); toast('Talons réunis'); }, lent ? 900 : 0);
    },
    signaler: b => { const bi = billetDe(b.dataset.id); if (bi) bi.litige = true; toast('Signalement envoyé : l’équipe vous répond sous 24 h, rien n’est versé d’ici là'); render(); },
    note: b => { const n = +b.dataset.n; $$('[data-action=note]').forEach((x, i) => { x.classList.toggle('on', i < n); x.setAttribute('aria-checked', i + 1 === n); }); },
    bascule: b => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'),
    consent: b => { state.consentTmp = b.dataset.c; $$('[data-action=consent]').forEach(x => x.setAttribute('aria-checked', x === b)); $('#apercu-photo').innerHTML = apercuPhoto(); $('#apercu-photo-m').innerHTML = apercuPhoto(); },
    conv: b => { state.conv = +b.dataset.i; const h = `#${state.role}/messages`; if (location.hash !== h) location.hash = h; else render(); },
    rapide: b => envoyer(b.textContent),
    accepter: b => {
      const d = state.demandes.find(x => x.id === b.dataset.id); state.demandes = state.demandes.filter(x => x !== d);
      state.souches.push({ id: 'c' + d.id, num: d.num || String(numero++).padStart(4, '0'), ini: d.ini, nom: d.nom, service: d.service, date: d.date, heure: d.heure, statut: 'confirme' });
      const nouveau = state.souches[state.souches.length - 1].num;
      const conv = state.messages.etudiant.find(x => x.nom === d.nom); if (conv) { conv.fil.push(['sys', `Billet N° ${nouveau} émis pour ${d.date.toLowerCase()}, ${d.heure}`]); conv.sujet = `Billet N° ${nouveau} · ${d.service.toLowerCase()}`; }
      if (d.billet) { const fc = state.messages.client.find(x => x.nom === CLARA); if (fc) fc.fil.push(['sys', `Clara a confirmé le billet N° ${nouveau}`]); }
      if (d.billet) { const bi = billetDe(d.billet); if (bi) bi.statut = 'confirme'; }
      toast(`Billet émis pour ${d.nom}`); render();
    },
    refuser: b => { const d = state.demandes.find(x => x.id === b.dataset.id); state.demandes = state.demandes.filter(x => x !== d); const conv = state.messages.etudiant.find(x => x.nom === d.nom); if (conv) conv.fil.push(['sys', 'Demande refusée avec un message poli']); if (d.billet) { const bi = billetDe(d.billet); if (bi) bi.statut = 'annule'; } toast(`Demande de ${d.nom} refusée`); render(); },
    type: b => { state.pub.type = b.dataset.t; $$('[data-action=type]').forEach(x => x.setAttribute('aria-checked', x === b)); $('#bloc-grat').hidden = state.pub.type !== 'grat'; $('#apercu').innerHTML = apercu(); },
    creneau: b => { const c = b.dataset.c, l = state.pub.creneaux, i = l.indexOf(c); i < 0 ? l.push(c) : l.splice(i, 1); b.setAttribute('aria-pressed', i < 0); $('#nb-billets').textContent = l.length + ' billet' + (l.length > 1 ? 's' : ''); $('#apercu').innerHTML = apercu(); },
    copier: () => { const url = 'https://aubonetudiant.fr/clara-lefevre'; (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(() => toast('Lien public copié (adresse de démonstration)'), () => toast('Lien public : ' + url)); },
    simuler: () => { state.points += 300; state.journal.unshift(['ticket', 'Deux talons rendus (démo)', 'aujourd’hui', '+300 pts', 'plus']); toast('+300 points : carnet complet'); render(); },
    enseigne: b => {
      if (state.points < state.seuil) return;
      state.cartes.unshift({ enseigne: b.dataset.e, montant: 20, quand: 'reçue aujourd’hui', code: 'ABE-' + Math.random().toString(36).slice(2, 6).toUpperCase() + '-' + Math.random().toString(36).slice(2, 6).toUpperCase(), vu: false });
      state.points -= state.seuil; state.journal.unshift(['gift', `Carte ${b.dataset.e} 20 €`, 'aujourd’hui · 10 talons échangés', '−1 500 pts', 'moins']); toast(`Carte ${b.dataset.e} de 20 € ajoutée`); render();
    },
    code: b => { const c = state.cartes[+b.dataset.i]; c.vu = !c.vu; render(); },
    toast: b => toast(b.dataset.t),
    identite: () => { state.verif.identite = true; toast('Identité contrôlée (démo)'); render(); },
    reglage: b => { state.reglages = { ...state.reglages, [state.role + b.id]: b.checked }; toast(b.checked ? 'Réglage activé' : 'Réglage désactivé'); },
    exporter: () => { const blob = new Blob([JSON.stringify({ note: 'Export de démonstration, données fictives', compte: moi(state.role)[1], billets: state.billets, talons: state.billets.filter(x => x.statut === 'reuni').length }, null, 2)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'au-bon-etudiant-mes-donnees-demo.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); toast('Export de démonstration téléchargé'); },
  };

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-action]');
    if (b && A[b.dataset.action] && b.type !== 'checkbox' && !b.disabled) A[b.dataset.action](b);
    const r = e.target.closest('.role button');
    if (r) { const page = (location.hash.split('/')[1] || '').split('?')[0], cible = `#${r.dataset.role}/${['accueil', 'messages', 'compte'].includes(page) ? page : 'accueil'}`; sauver(); if (document.body.dataset.role && document.body.dataset.role !== r.dataset.role) location.href = `${r.dataset.role}.html${cible}`; else location.hash = cible; }
  });
  document.addEventListener('change', e => {
    const t = e.target;
    if (t.matches('input[type=checkbox][data-action]')) A[t.dataset.action](t);
    if (t.id === 'fichier' && t.files.length) deposer(t.files[0]);
  });
  document.addEventListener('input', e => {
    const t = e.target, k = t.dataset.pub; if (!k) return;
    state.pub[k] = t.value;
    if (k === 'montant') { $('#p-montant-l').textContent = t.value + ' €'; $('#ventilation').innerHTML = ventilation(); }
    if (k === 'metier' || k === 'lieu') { const ok = lieuOk(state.pub), c = $('#conforme'); c.classList.toggle('non', !ok); c.innerHTML = ic(ok ? 'circle-check' : 'triangle-alert') + msgConforme(state.pub); }
    $('#apercu').innerHTML = apercu();
  });
  document.addEventListener('submit', e => {
    const f = e.target.dataset.form; if (!f) return;
    e.preventDefault();
    if (f === 'filtre-q') { state.filtre.q = e.target.q.value; $('#resultats').innerHTML = resultats(); }
    if (f === 'emettre') {
      const s = parId(e.target.dataset.id), j = +e.target.dataset.j, h = e.target.dataset.h;
      if (!(heuresDe(s)[j] || []).includes(h)) { toast('Ce créneau vient d’être pris : choisissez-en un autre'); location.hash = `#client/service?id=${s.id}`; return; }
      pris.add(`${s.id}|${j}|${h}`);
      const id = 'b' + numero, num = String(numero++).padStart(4, '0');
      state.billets.splice(1, 0, { id, num, sid: s.id, jour: JOURS[j][2].split(' ').slice(0, 2).join(' '), date: JOURS[j][2], heure: h, statut: 'emis', mot: e.target.mot.value });
      const fc = state.messages.client.find(x => x.nom === s.nom); if (fc) { fc.fil.push(['sys', `Billet N° ${num} émis pour ${JOURS[j][2].toLowerCase()}, ${h}`]); fc.sujet = `Billet N° ${num} · ${s.titre.toLowerCase()}`; }
      if (s.nom === CLARA) state.demandes.unshift({ id: 'd' + id, billet: id, num, ini: 'LM', nom: 'Léa Martin', service: s.titre, date: JOURS[j][2], heure: h, prix: s.prix, note: e.target.mot.value || 'Pas de précision.' });
      location.hash = `#client/emis?b=${id}`;
    }
    if (f === 'signer') { const n = $$('[data-action=note].on').length; if (!n) { toast('Choisissez une note avant de signer'); return; } const b = billetDe(e.target.dataset.id); Object.assign(b, { avis: n, texte: e.target.avis.value, photo: state.consentTmp, qualites: $$('[data-action=bascule][aria-pressed=true]').map(x => x.textContent) }); toast('Avis enregistré sur votre talon'); location.hash = '#client/talons'; }
    if (f === 'message') { envoyer(e.target.msg.value); e.target.msg.value = ''; }
    if (f === 'publier') {
      const pub = state.pub, err = !pub.titre.trim() ? 'Donnez un titre à votre billet.' : !lieuOk(pub) ? msgConforme(pub) : !pub.creneaux.length ? 'Cochez au moins un créneau.' : '';
      const z = $('#erreur-pub'); if (err) { z.textContent = err; z.hidden = false; z.focus(); return; }
      S.unshift({ ...parId('s1'), id: 'p' + Date.now(), titre: esc(pub.titre.trim()), duree: pub.duree, lieu: pub.lieu, prix: pub.type === 'grat' ? +pub.montant : 0, metier: pub.metier, alt: '', avis: 0, note: 5, creneaux: [...pub.creneaux], prochain: pub.creneaux[0].replace(' ', '. ') });
      state.enVente = [...pub.creneaux];
      toast(`${pub.creneaux.length} billets mis en vente au guichet`); location.hash = '#etudiant/agenda';
    }
  });
  document.addEventListener('dragover', e => { const d = e.target.closest && e.target.closest('#depot'); if (d) { e.preventDefault(); d.classList.add('survol'); } });
  document.addEventListener('drop', e => { const d = e.target.closest && e.target.closest('#depot'); if (d) { e.preventDefault(); if (e.dataTransfer.files.length) deposer(e.dataTransfer.files[0]); } });
  $('.evitement').addEventListener('click', e => { e.preventDefault(); vue.focus(); });
  document.addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const b = e.target.closest('[role=tab],[role=radio]'); if (!b) return;
    const g = [...b.parentElement.querySelectorAll('[role=tab],[role=radio]')], i = g.indexOf(b);
    const n = g[(i + (e.key === 'ArrowRight' ? 1 : g.length - 1)) % g.length]; e.preventDefault();
    const sel = ['n', 'c', 't'].map(k => n.dataset[k] !== undefined ? `[data-${k}="${n.dataset[k]}"]` : '').join('');
    n.click(); setTimeout(() => { const x = $(`[role=${n.getAttribute('role')}]${sel}`); if (x) x.focus(); }, 0);
  });

  // Compte à rebours de la séance du soir (fictif : 25 min après l'ouverture de la démo)
  const fin = Date.now() + 25 * 60000;
  setInterval(() => { const m = Math.max(0, Math.round((fin - Date.now()) / 60000)); $$('.billet.grand .b-haut span:last-child').forEach(el => { if (/·/.test(el.textContent) && !/Spécimen/.test(el.textContent)) el.textContent = el.textContent.replace(/^[^·]+/, m ? `Dans ${m} min ` : 'Maintenant '); }); }, 30000);

  // Démo rejouable : l'état survit au rechargement et au passage d'une page à l'autre (même onglet)
  const CLE = 'abe-demo-v1';
  function sauver() { if (window.ABE_NOSAVE) return; try { sessionStorage.setItem(CLE, JSON.stringify({ state, publies: S.filter(s => s.id.startsWith('p')), pris: [...pris], numero })); } catch (e) {} }
  try { const d = JSON.parse(sessionStorage.getItem(CLE) || 'null'); if (d) { Object.assign(state, d.state); S.unshift(...d.publies); d.pris.forEach(x => pris.add(x)); numero = d.numero; } } catch (e) {}
  window.ABE_RESET = () => { window.ABE_NOSAVE = true; try { sessionStorage.removeItem(CLE); } catch (e) {} };
  addEventListener('pagehide', sauver);
  document.addEventListener('click', () => setTimeout(sauver, 0));
  document.addEventListener('submit', () => setTimeout(sauver, 0));
  window.addEventListener('hashchange', render);
  render();
})();
