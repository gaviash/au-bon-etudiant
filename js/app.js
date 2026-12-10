// App de démonstration Au Bon Étudiant : un routeur par hash, deux rôles, données fictives.
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ic = (n, c = 'i') => `<svg class="${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const eur = n => n === 0 ? 'Gratuit' : n.toLocaleString('fr-FR', { minimumFractionDigits: n % 1 ? 2 : 0 }) + ' €';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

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
    { id: 's3', ini: 'AK', nom: 'Aya Koné', court: 'Aya', metier: 'droit', filiere: 'Master 2 Droit des affaires', ecole: 'Clinique juridique de l’université', titre: 'Relecture de bail ou de contrat', duree: '45 min', prix: 10, ou: 'Paris 5e', dist: 2.1, note: 5.0, avis: 9, encadre: 'Clinique juridique, avocat superviseur', lieu: 'À la clinique juridique', profil: 'Particulier, bail d’habitation, contrat de travail ou de prestation', desc: 'Je relis votre document avec vous, repère les clauses à risque et vous explique vos droits. Avis relu par l’avocat superviseur.', prochain: 'Jeu. 17 déc.' },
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

  const state = {
    role: 'client',
    filtre: { metier: '', q: '', gratuit: false, encadre: false, tri: 'proche' },
    resas: [
      { id: 'r1', sid: 's1', jour: 'JEU', num: '10', quand: 'Aujourd’hui, 18:30', statut: 'confirme' },
      { id: 'r2', sid: 's3', jour: 'JEU', num: '17', quand: 'Jeudi 17 déc., 17:00', statut: 'reserve' },
      { id: 'r3', sid: 's4', jour: 'MER', num: '9', quand: 'Hier, 16:00', statut: 'aconfirmer' },
      { id: 'r4', sid: 's2', jour: 'MAR', num: '17', quand: 'Mardi 17 nov., 14:00', statut: 'termine', avis: 5 }
    ],
    demandes: [
      { id: 'd1', ini: 'MD', nom: 'Marc D.', service: 'Bilan postural', quand: 'Ven. 11 déc., 10:00', note: 'Douleurs au bas du dos après la course.' },
      { id: 'd2', ini: 'SR', nom: 'Sofia R.', service: 'Massage sportif et bilan', quand: 'Sam. 12 déc., 14:00', note: 'Prépare un semi-marathon en mars.' }
    ],
    points: 1240, seuil: 1500,
    cartes: [{ enseigne: 'Decathlon', montant: 20, quand: 'reçue le 2 déc.', code: 'DKT4-9QX2-77LM', vu: false }],
    journal: [
      ['hand-heart', 'Massage sportif · Sofia R.', '7 déc. · séance honorée', '+150 pts', 'plus'],
      ['person-standing', 'Bilan postural · Thomas B.', '8 déc. · séance honorée', '+150 pts', 'plus'],
      ['gift', 'Carte Decathlon 20 €', '2 déc. · échange de 1 500 points', '−1 500 pts', 'moins'],
      ['coins', 'Gratification · atelier mobilité', '28 nov. · 12 € versés après commission', '+12,00 €', 'plus']
    ],
    conv: 0,
    messages: {
      client: [
        { ini: 'CL', nom: 'Clara Lefèvre', sujet: 'Massage sportif et bilan', fil: [
          ['sys', 'Réservation confirmée pour aujourd’hui, 18:30'],
          ['lui', 'Bonjour Léa ! Venez en tenue de sport, avec une serviette si possible.'],
          ['moi', 'Parfait, j’arrive directement de la salle.'],
          ['lui', 'Super. Entrée par le 14 rue Oberkampf, interphone « Institut ». À tout à l’heure !']] },
        { ini: 'AK', nom: 'Aya Koné', sujet: 'Relecture de bail', fil: [
          ['sys', 'Demande envoyée pour jeudi 17 déc., 17:00'],
          ['lui', 'Bonjour, pouvez-vous m’envoyer le bail en PDF avant la séance ? Je le relirai avec mon superviseur.']] },
        { ini: 'IM', nom: 'Inès Moreau', sujet: 'Coupe et brushing', fil: [
          ['sys', 'Séance d’hier à confirmer'],
          ['lui', 'Merci encore d’être venue ! Si vous êtes d’accord, je peux mettre une photo floutée dans mon portfolio.']] }
      ],
      etudiant: [
        { ini: 'LM', nom: 'Léa Martin', sujet: 'Massage sportif et bilan', fil: [
          ['sys', 'Réservation confirmée pour aujourd’hui, 18:30'],
          ['moi', 'Bonjour Léa ! Venez en tenue de sport, avec une serviette si possible.'],
          ['lui', 'Parfait, j’arrive directement de la salle.']] },
        { ini: 'MD', nom: 'Marc D.', sujet: 'Bilan postural', fil: [
          ['sys', 'Nouvelle demande pour vendredi 11 déc., 10:00'],
          ['lui', 'Bonjour, est-ce que le bilan convient pour des douleurs lombaires ?']] },
        { ini: 'SR', nom: 'Sofia R.', sujet: 'Massage sportif et bilan', fil: [
          ['sys', 'Nouvelle demande pour samedi 12 déc., 14:00'],
          ['lui', 'Bonjour Clara, je prépare un semi en mars, merci pour la séance de la dernière fois !']] }
      ]
    },
    pub: { metier: 'sante', titre: 'Massage sportif et bilan', duree: '1 h', type: 'gratuit', montant: 15, lieu: 'À l’institut', creneaux: ['Lun 18:00', 'Mer 18:00', 'Jeu 18:00', 'Sam 10:00', 'Sam 14:00'] },
    verif: { fichier: false },
    resaTmp: { jour: 0, heure: '' },
    consent: 'prive'
  };

  const NAV = {
    client: [['accueil', 'house', 'Accueil'], ['explorer', 'compass', 'Explorer'], ['reservations', 'calendar', 'Réservations', () => state.resas.filter(r => ['confirme', 'reserve', 'aconfirmer'].includes(r.statut)).length], ['messages', 'message-square', 'Messages', () => 1]],
    etudiant: [['accueil', 'house', 'Tableau de bord'], ['agenda', 'calendar', 'Agenda', () => state.demandes.length || ''], ['annonce', 'plus', 'Publier'], ['portfolio', 'image', 'Portfolio'], ['portefeuille', 'wallet', 'Portefeuille'], ['messages', 'message-square', 'Messages', () => 2], ['verification', 'badge-check', 'Mon statut']]
  };
  const BAS = { client: ['accueil', 'explorer', 'reservations', 'messages'], etudiant: ['accueil', 'agenda', 'annonce', 'portefeuille', 'messages'] };
  const MOI = { client: ['LM', 'Léa Martin', 'Paris 11e'], etudiant: ['CL', 'Clara Lefèvre', 'Kiné · 3e année'] };

  // ---------- Morceaux réutilisés ----------
  const verifie = `<span class="tag vert">${ic('badge-check')}Vérifié</span>`;
  const encadreTag = s => s.encadre ? `<span class="tag rouge">${ic('graduation-cap')}Encadré</span>` : '';
  const prixTag = s => `<b class="num">${eur(s.prix)}</b>`;
  const etoile = n => `<span class="note-et">${ic('star')}${n.toFixed(1).replace('.', ',')}</span>`;
  const lienService = s => `#client/service?id=${s.id}`;

  const ligneService = s => `
    <a class="service" href="${lienService(s)}">
      <span class="mono g">${s.ini}</span>
      <span class="corps">
        <span class="titre">${s.titre}</span>
        <span class="qui">${s.court} · ${s.filiere}</span>
        <span class="meta">${verifie}${encadreTag(s)}<span class="tag">${ic('map-pin')}${s.ou}</span><span class="tag">${ic('calendar-clock')}${s.prochain}</span></span>
      </span>
      <span class="prix">${prixTag(s)}<span>${etoile(s.note)} · ${s.avis} avis</span></span>
    </a>`;

  const tuile = s => `
    <a class="tuile" href="${lienService(s)}">
      <span class="haut"><span class="mono">${s.ini}</span><span><span class="titre">${s.titre}</span><span class="discret">${s.court}, ${s.filiere.split(',')[0]}</span></span></span>
      <span class="puces">${verifie}${encadreTag(s)}</span>
      <span class="bas"><span>${ic('map-pin', 'i')} ${s.ou.split(' ·')[0]}</span><b class="num">${eur(s.prix)}</b></span>
    </a>`;

  const live = (titre, ou, actions, etape = state.etapeLive || 2) => `
    <section class="live" aria-label="Séance à venir">
      <div class="haut"><b>${ic('bell')}Au Bon Étudiant</b><span class="compte-rebours" data-rebours>dans 25 min</span></div>
      <h3>${titre}</h3>
      <p class="ou">${ou}</p>
      <div class="etapes4" aria-hidden="true">${[1, 2, 3, 4].map(i => `<i class="${i <= etape ? 'on' : ''}"></i>`).join('')}</div>
      <div class="etapes4-l"><span>Réservé</span><span>Confirmé</span><span>Séance</span><span>Avis</span></div>
      <div class="actions">${actions}</div>
    </section>`;

  const carteCadeau = (montant, sous, verrou) => `
    <div class="cc${verrou ? ' verrou' : ''}">
      <svg class="guilloche" viewBox="-260 -170 520 340" aria-hidden="true"></svg>
      <div class="h"><span class="logo"><small>Au Bon</small>Étudiant</span>${ic(verrou ? 'lock' : 'gift')}</div>
      <div class="b"><b class="num">${montant} €</b><span>${sous}</span></div>
    </div>`;

  const chiffres = n => `<div class="chiffres" aria-hidden="true">${String(n).padStart(4, '0').split('').map(c => `<span>${c}</span>`).join('')}</div>`;

  const vignette = type => ({
    web: '<span class="vign web"><i></i><i></i><i></i><i></i></span>',
    doc: '<span class="vign doc"><i></i><i></i><i></i><i></i><i></i></span>',
    logo: '<span class="vign logo"><em>Mo</em></span>',
    plan: '<span class="vign plan"><i></i><i></i><i></i><i></i></span>',
    compta: '<span class="vign compta"><i></i><i></i><i></i><i></i><i></i><i></i></span>',
    flou: `<span class="vign-flou-wrap"><span class="vign flou"></span><span class="tag">${ic('eye-off')}Visage flouté</span></span>`
  }[type]);

  // ---------- Vues client ----------
  const V = {};

  V['client/accueil'] = () => `
    <div class="tete"><div><h1>Bonjour Léa,<br><em>qu’est-ce qu’on s’offre ?</em></h1><p>Des étudiants vérifiés près de Paris 11e, prêts à s’exercer sur vos vrais besoins.</p></div></div>
    <div class="cote">
      <div>
        <form class="recherche-app" data-form="recherche">${ic('search')}<input id="r-accueil" name="q" placeholder="Une coupe, un site, un bail à relire…" aria-label="Rechercher un service"><button class="bouton petit" type="submit">Chercher</button></form>
        <div class="puces" style="margin-top:16px">${Object.entries(METIERS).slice(0, 8).map(([k, [i, l]]) => `<a class="puce" href="#client/explorer?metier=${k}">${ic(i)}${l}</a>`).join('')}<a class="puce" href="#client/explorer?metier=">${ic('compass')}Tous les métiers</a></div>
        <h2 class="sec">Près de chez vous <a href="#client/explorer">Tout voir</a></h2>
        <div class="cartes-h">${['s4', 's3', 's2', 's9', 's10'].map(id => tuile(parId(id))).join('')}</div>
        <h2 class="sec">Encadrés par un professionnel</h2>
        <div class="services">${['s7', 's6', 's13'].map(id => ligneService(parId(id))).join('')}</div>
      </div>
      <aside class="collant grille prioritaire">
        ${live('Massage sportif avec Clara', 'Kiné, 3e année · Paris 11e · encadrée par son institut', `<a class="bouton petit second" href="#client/messages?fil=s1">${ic('message-square')}Écrire</a><button class="bouton petit second" type="button" data-action="toast" data-t="14 rue Oberkampf, Paris 11e (adresse fictive)">${ic('map-pin')}Voir le lieu</button>`)}
        <div class="carte">
          <h3>À confirmer</h3>
          <p class="discret" style="margin:6px 0 14px">Coupe et brushing avec Inès, hier à 16:00. Sans réponse, la séance est validée automatiquement dans 22&nbsp;h.</p>
          <div class="grille g2" style="gap:8px"><button class="bouton petit" type="button" data-action="confirmer" data-id="r3">Elle a eu lieu</button><a class="bouton petit second" href="#client/reservations?o=passees">Signaler</a></div>
        </div>
        <div class="carte">
          <h3>Vos économies cette année</h3>
          <p style="font-size:34px;font-weight:700;letter-spacing:-.02em;margin-top:6px" class="num">186 €</p>
          <p class="discret">Estimation par rapport au tarif moyen d’un professionnel, sur 7 services. Donnée de démonstration.</p>
        </div>
      </aside>
    </div>`;

  V['client/explorer'] = p => {
    if (p.get('metier') !== null) { state.filtre.metier = p.get('metier') || ''; if (p.get('q') === null) state.filtre.q = ''; }
    if (p.get('q') !== null) state.filtre.q = p.get('q') || '';
    if (p.get('lieu')) state.lieu = p.get('lieu');
    return `
    <div class="tete"><div><h1>Explorer <em>les services</em></h1><p>${S.length} étudiants disponibles autour de ${esc(state.lieu || 'Paris 11e')} cette semaine. Données de démonstration.</p></div></div>
    <form class="recherche-app" data-form="filtre-q" style="margin-bottom:24px">${ic('search')}<input id="r-explorer" name="q" value="${esc(state.filtre.q)}" placeholder="Une coupe, un site, un bail à relire…" aria-label="Rechercher un service"><button class="bouton petit" type="submit">Chercher</button></form>
    <div class="explorer">
      <aside class="filtres-app">
        <div><h3>Métier</h3><div class="puces">
          <button type="button" class="puce" data-action="metier" data-m="" aria-pressed="${!state.filtre.metier}">Tous</button>
          ${Object.entries(METIERS).map(([k, [i, l]]) => `<button type="button" class="puce" data-action="metier" data-m="${k}" aria-pressed="${state.filtre.metier === k}">${ic(i)}${l}</button>`).join('')}
        </div></div>
        <div class="grille" style="gap:14px">
          <label class="interrupteur"><span>Gratuit seulement</span><input type="checkbox" id="f-gratuit" data-action="gratuit" ${state.filtre.gratuit ? 'checked' : ''}></label>
          <label class="interrupteur"><span>Encadré par un pro</span><input type="checkbox" id="f-encadre" data-action="encadre" ${state.filtre.encadre ? 'checked' : ''}></label>
        </div>
        <div><h3>Trier par</h3><div class="segment" role="group" aria-label="Trier">
          ${[['proche', 'Distance'], ['note', 'Note'], ['prix', 'Prix']].map(([k, l]) => `<button type="button" data-action="tri" data-t="${k}" aria-pressed="${state.filtre.tri === k}">${l}</button>`).join('')}
        </div></div>
      </aside>
      <section id="resultats" aria-live="polite">${resultats()}</section>
    </div>`;
  };

  function resultats() {
    const sansAccent = x => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const f = state.filtre, q = sansAccent(f.q.trim());
    let l = S.filter(s => (!f.metier || s.metier === f.metier || s.alt === f.metier) && (!f.gratuit || s.prix === 0) && (!f.encadre || s.encadre) &&
      (!q || sansAccent([s.titre, s.filiere, METIERS[s.metier][1], s.desc].join(' ')).includes(q)));
    l.sort(f.tri === 'note' ? (a, b) => b.note - a.note : f.tri === 'prix' ? (a, b) => a.prix - b.prix : (a, b) => a.dist - b.dist);
    if (!l.length) return `<div class="vide">${ic('search')}<b>Aucun étudiant pour ces critères</b><p>Retirez un filtre ou essayez un autre mot, par exemple « coupe » ou « site ».</p><button class="bouton petit second" type="button" data-action="reinit">Tout réafficher</button></div>`;
    return `<div class="resultats-tete"><b>${l.length} résultat${l.length > 1 ? 's' : ''}</b><span class="discret">Paris · cette semaine</span></div><div class="services">${l.map(ligneService).join('')}</div>`;
  }

  V['client/service'] = p => {
    if (!S.find(x => x.id === p.get('id'))) return `<div class="vide">${ic('search')}<b>Ce service n’existe plus</b><p>Il a peut-être été retiré par l’étudiant.</p><a class="bouton petit" href="#client/explorer">Retour à Explorer</a></div>`;
    const s = parId(p.get('id'));
    const jours = [['Ven', '11'], ['Sam', '12'], ['Lun', '14'], ['Mar', '15'], ['Mer', '16']];
    state.resaTmp = { jour: 0, heure: '', sid: s.id };
    return `
    <a class="fil" href="#client/explorer">${ic('arrow-left')}Retour aux résultats</a>
    <div class="cote">
      <div class="grille" style="gap:28px">
        <div>
          <div class="puces" style="margin-bottom:14px"><span class="tag rouge">${ic(METIERS[s.metier][0])}${METIERS[s.metier][1]}</span>${encadreTag(s)}</div>
          <h1 style="font-family:var(--serif);font-style:italic;font-weight:700;font-size:clamp(36px,4.4vw,54px);line-height:1;letter-spacing:-.02em">${s.titre}</h1>
          <p style="margin-top:14px;font-size:18px;max-width:60ch;color:var(--encre-2)">${s.desc}</p>
        </div>
        <div class="carte fiche-etu"><span class="mono xl">${s.ini}</span><div><b>${s.nom}</b><span class="discret">${s.filiere} · ${s.ecole} (fictif)</span><span class="puces">${verifie}<span class="tag">${etoile(s.note)}&nbsp;· ${s.avis} avis</span><span class="tag">${ic('repeat')}97 % de présence</span></span></div></div>
        <div class="faits">
          <div class="fait">${ic('clock')}<span>Durée</span><b>${s.duree}</b></div>
          <div class="fait">${ic('map-pin')}<span>Lieu</span><b>${s.lieu}</b></div>
          <div class="fait">${ic('graduation-cap')}<span>Encadrement</span><b>${s.encadre || 'Étudiant seul, niveau vérifié'}</b></div>
        </div>
        <div class="carte"><h3>Profil recherché</h3><p style="margin-top:6px">${s.profil}</p></div>
        <div>
          <h2 class="sec">Choisir un créneau</h2>
          <div class="jours" role="group" aria-label="Jour">${jours.map(([j, n], i) => `<button type="button" class="jour" data-action="jour" data-i="${i}" aria-pressed="${i === 0}" ${i === 3 ? 'disabled aria-label="Mardi 15 : complet"' : ''}><span>${i === 3 ? 'Complet' : j + '.'}</span><b class="num">${n}</b></button>`).join('')}</div>
          <div class="heures" role="group" aria-label="Heure" id="heures">${heures(0)}</div>
          <button class="bouton plein cta-mobile" type="button" data-action="reserver" id="btn-reserver-m" disabled>Choisir une heure</button>
        </div>
        <div>
          <h2 class="sec">Portfolio vérifié</h2>
          <div class="portfolio-mini">
            <div class="real">${vignette(s.metier === 'web' ? 'web' : s.metier === 'droit' ? 'doc' : 'plan')}<b>Séance du 28 nov.</b><span class="qui">Avis 5/5 · rattaché à la séance</span></div>
            <div class="real">${vignette(s.metier === 'web' ? 'logo' : 'flou')}<b>Séance du 21 nov.</b><span class="qui">Photo floutée, accord du client</span></div>
            <div class="real">${vignette('doc')}<b>Séance du 14 nov.</b><span class="qui">Avis 5/5 · rattaché à la séance</span></div>
          </div>
        </div>
        <div>
          <h2 class="sec">Avis de séances honorées</h2>
          <ul class="avis">
            <li><span class="qui"><b>Thomas, 34 ans</b><span class="etoiles">${ic('star').repeat(5)}</span></span><p>« Très à l’écoute, explications claires. On sent le sérieux de la formation. »</p></li>
            <li><span class="qui"><b>Nadia, 27 ans</b><span class="etoiles">${ic('star').repeat(5)}</span></span><p>« Ponctuel, précis, et le suivi par message après la séance est un vrai plus. »</p></li>
          </ul>
          <p class="demo-note">Avis de démonstration.</p>
        </div>
      </div>
      <aside class="collant carte grille" style="gap:18px">
        <div style="display:flex;justify-content:space-between;align-items:baseline"><span style="font-size:30px;font-weight:700;letter-spacing:-.02em" class="num">${eur(s.prix)}</span><span class="discret">par séance</span></div>
        <div class="recap">
          <div><span>${s.prix ? 'Gratification, payée à la réservation et conservée jusqu’à la validation' : 'Service gratuit'}</span><b class="num">${eur(s.prix)}</b></div>
          <div><span>Caution par empreinte bancaire, jamais débitée si vous venez</span><b class="num">20 €</b></div>
          <div class="total"><span>Payé aujourd’hui</span><b class="num">${s.prix ? eur(s.prix) : '0 €'}</b></div>
        </div>
        <p class="discret" id="choix-resume">Ven. 11 déc. · choisissez une heure</p>
        <button class="bouton plein" type="button" data-action="reserver" id="btn-reserver" disabled>Choisir une heure</button>
        <div class="garanti">${ic('shield-check')}<span>${s.court} est vérifiée : identité, certificat de scolarité 2026-2027 et niveau requis pour ce service.</span></div>
      </aside>
    </div>`;
  };
  const HEURES = [['11:30', '14:00', '16:00'], ['09:30', '11:00'], ['18:00', '19:00'], [], ['17:00', '18:30']];
  const heures = i => HEURES[i].map(h => `<button type="button" class="heure" data-action="heure" data-h="${h}" aria-pressed="false">${h}</button>`).join('');

  V['client/reserver'] = p => {
    const s = parId(p.get('id')), quand = p.get('quand') || 'Ven. 11 déc., 10:00';
    return `
    <a class="fil" href="#client/service?id=${s.id}">${ic('arrow-left')}Retour au service</a>
    <div class="tete"><div><h1>Réserver <em>avec ${s.court}</em></h1><p>${s.titre} · ${quand}</p></div></div>
    <div class="cote">
      <form class="grille" data-form="paiement" style="gap:20px">
        <div class="carte grille" style="gap:16px">
          <h3>Votre carte</h3>
          <div class="fichier">${ic('credit-card')}<div><b>Visa se terminant par 4242</b><span class="discret">Expire 08/28 · carte de démonstration</span></div><span class="tag vert">${ic('check')}Enregistrée</span></div>
          <div class="garanti">${ic('lock')}<span>${s.prix ? `<b>${eur(s.prix)} payés maintenant, conservés par Au Bon Étudiant.</b> Ils ne sont versés à ${s.court} qu’après votre double confirmation, ou 48 h après la séance sans contestation.` : '<b>Service gratuit.</b>'} La caution de 20 € est une empreinte bancaire : elle n’est prélevée qu’en cas d’absence sans prévenir, non contestée sous 48 h.</span></div>
        </div>
        <div class="carte grille" style="gap:14px">
          <h3>Un mot pour ${s.court}</h3>
          <label class="champ"><span>Facultatif</span><textarea id="mot" name="mot" placeholder="Ce qu’il faut savoir avant la séance">${s.metier === 'sante' ? 'Je cours 3 fois par semaine, petite gêne au mollet droit.' : ''}</textarea></label>
        </div>
        <label class="carte interrupteur" style="padding:18px 24px"><span>J’accepte les conditions d’annulation : gratuite jusqu’à 24 h avant, et la caution en cas d’absence sans prévenir.</span><input type="checkbox" id="cgv" required></label>
        <button class="bouton plein" type="submit">${ic('lock')}Confirmer la réservation</button>
      </form>
      <aside class="collant carte grille" style="gap:14px">
        <div style="display:flex;gap:12px;align-items:center"><span class="mono">${s.ini}</span><div style="display:grid"><b>${s.titre}</b><span class="discret">${s.nom}</span></div></div>
        <div class="sep" style="margin:4px 0"></div>
        <div class="recap">
          <div><span>Quand</span><b>${quand}</b></div>
          <div><span>Où</span><b>${s.ou.split(' ·')[0]}</b></div>
          <div><span>Gratification</span><b class="num">${eur(s.prix)}</b></div>
          <div><span>Caution (empreinte)</span><b class="num">20 €</b></div>
          <div class="total"><span>Payé aujourd’hui</span><b class="num">${s.prix ? eur(s.prix) : '0 €'}</b></div>
        </div>
      </aside>
    </div>`;
  };

  V['client/confirmee'] = p => {
    const r = state.resas.find(x => x.id === p.get('r'));
    if (!r) return `<div class="vide">${ic('calendar')}<b>Aucune demande en cours</b><p>Choisissez un service et un créneau pour envoyer une demande.</p><a class="bouton petit" href="#client/explorer">Explorer les services</a></div>`;
    const s = parId(r.sid); p = new URLSearchParams({ quand: r.quand });
    return `<div class="carte confirmation"><span class="rond">${ic('send')}</span><h2>Demande envoyée à ${s.court}.</h2><p>${s.court} a reçu votre demande pour ${esc(p.get('quand') || 'vendredi 11 déc., 10:00')}. Dès qu’elle accepte, vous recevez une confirmation, puis un rappel la veille.${s.prix ? ` Vos ${eur(s.prix)} restent conservés jusqu’à la validation de la séance.` : ''}</p><div class="puces" style="justify-content:center"><a class="bouton" href="#client/reservations">Voir mes réservations</a><a class="bouton second" href="#client/messages?fil=${s.id}">Écrire à ${s.court}</a></div></div>`;
  };

  const STATUT = {
    confirme: ['vert', 'circle-check', 'Confirmée'], reserve: ['ambre', 'hourglass', 'En attente de l’étudiante'],
    aconfirmer: ['rouge', 'circle-help', 'À confirmer'], termine: ['', 'check', 'Terminée'], annule: ['', 'circle-x', 'Annulée']
  };
  V['client/reservations'] = p => {
    const onglet = p.get('o') || 'venir';
    const venir = state.resas.filter(r => ['confirme', 'reserve'].includes(r.statut));
    const passees = state.resas.filter(r => !['confirme', 'reserve'].includes(r.statut));
    const liste = onglet === 'venir' ? venir : passees;
    return `
    <div class="tete"><div><h1>Mes <em>réservations</em></h1><p>Le paiement reste bloqué jusqu’à ce que vous confirmiez la séance tous les deux.</p></div><a class="bouton" href="#client/explorer">${ic('plus')}Nouvelle réservation</a></div>
    <div class="onglets-app" role="tablist"><button role="tab" type="button" data-action="onglet-resa" data-o="venir" aria-selected="${onglet === 'venir'}">À venir (${venir.length})</button><button role="tab" type="button" data-action="onglet-resa" data-o="passees" aria-selected="${onglet === 'passees'}">Passées (${passees.length})</button></div>
    <div class="grille" style="gap:12px">${liste.map(r => {
      const s = parId(r.sid), [c, i, l] = STATUT[r.statut];
      let actions = '';
      if (r.statut === 'confirme') actions = `<a class="bouton petit second" href="#client/messages?fil=${s.id}">${ic('message-square')}Écrire</a><button class="bouton petit second" type="button" data-action="annuler" data-id="${r.id}">Annuler</button>`;
      if (r.statut === 'reserve') actions = `<button class="bouton petit second" type="button" data-action="annuler" data-id="${r.id}">Annuler</button>`;
      if (r.statut === 'aconfirmer') actions = `<button class="bouton petit" type="button" data-action="confirmer" data-id="${r.id}">Elle a eu lieu</button><button class="bouton petit second" type="button" data-action="signaler">Signaler un problème</button>`;
      if (r.statut === 'termine') actions = r.avis ? `<span class="etoiles" aria-label="Votre note : ${r.avis} sur 5">${ic('star').repeat(r.avis)}</span>${r.photo ? `<a class="bouton petit second" href="#client/avis?id=${r.id}">${ic('eye')}Modifier l’autorisation photo</a>` : ''}` : `<a class="bouton petit" href="#client/avis?id=${r.id}">${ic('star')}Laisser un avis</a>`;
      return `<div class="carte resa"><span class="quand"><span>${r.jour}</span><b class="num">${r.num}</b></span><div class="corps"><b>${s.titre}</b><span class="discret">${s.nom} · ${r.quand} · ${eur(s.prix)}</span>${r.texte ? `<span class="citation">« ${esc(r.texte)} »</span>` : ''}<span class="puces"><span class="tag ${c}">${ic(i)}${l}</span>${r.statut === 'aconfirmer' ? `<span class="minuteur-l">${ic('clock')}Validation automatique dans 22&nbsp;h</span>` : ''}</span></div><div class="actions">${actions}</div></div>`;
    }).join('') || `<div class="vide">${ic('calendar')}<b>Rien à afficher ici</b><p>Vos séances apparaîtront dans cet onglet.</p></div>`}</div>`;
  };

  V['client/avis'] = p => {
    const r = state.resas.find(x => x.id === (p.get('id') || 'r3'));
    if (!r || !['termine', 'aconfirmer'].includes(r.statut)) return `<div class="vide">${ic('calendar-clock')}<b>Cette séance n’a pas encore eu lieu</b><p>Vous pourrez laisser un avis une fois la séance passée.</p><a class="bouton petit" href="#client/reservations">Mes réservations</a></div>`;
    const s = parId(r.sid);
    state.consent = r.photo || 'prive';
    return `
    <a class="fil" href="#client/reservations?o=passees">${ic('arrow-left')}Mes réservations</a>
    <div class="tete"><div><h1>Comment s’est passée <em>la séance avec ${s.court} ?</em></h1><p>${s.titre} · ${r.quand}. Votre avis rejoint son portfolio vérifié.</p></div></div>
    <form class="cote" data-form="avis" data-id="${r.id}">
      <div class="grille" style="gap:20px">
        <div class="carte grille" style="gap:14px"><h3>Votre note</h3><div class="note-choix" role="radiogroup" aria-label="Note sur 5">${[1, 2, 3, 4, 5].map(n => `<button type="button" role="radio" aria-checked="false" aria-label="${n} sur 5" data-action="note" data-n="${n}">${ic('star')}</button>`).join('')}</div>
          <div class="puces">${['Ponctuelle', 'À l’écoute', 'Travail soigné', 'Bons conseils', 'Je reviendrai'].map((t, i) => `<button type="button" class="puce" data-action="bascule" aria-pressed="${i < 2}">${t}</button>`).join('')}</div></div>
        <div class="carte"><label class="champ"><span>Votre avis, en quelques mots</span><textarea id="avis-txt" name="avis">Coupe exactement comme je voulais, et Inès a pris le temps de m’expliquer l’entretien.</textarea></label></div>
        <div class="carte grille" style="gap:14px">
          <h3>La photo de la séance</h3>
          <p class="discret">${s.court} a pris une photo du résultat. Choisissez ce qu’elle peut en faire. Vous pourrez changer d’avis à tout moment.</p>
          <div class="segment" role="radiogroup" aria-label="Usage de la photo">${[['prive', 'Usage privé'], ['floute', 'Visage flouté'], ['public', 'Publication complète']].map(([k, l]) => `<button type="button" role="radio" data-action="consent" data-c="${k}" aria-checked="${state.consent === k}">${l}</button>`).join('')}</div>
          <p class="discret" id="consent-txt">${consentTxt()}</p>
        </div>
        <button class="bouton plein" type="submit">Publier mon avis</button>
      </div>
      <aside class="collant carte grille" style="gap:14px"><div id="apercu-photo">${apercuPhoto()}</div><b>Aperçu dans son portfolio</b><p class="discret">Rattaché à la séance du 9 déc. Photo et avis disparaissent si vous retirez votre accord.</p></aside>
    </form>`;
  };
  const apercuPhoto = () => state.consent === 'prive' ? `<span class="vign prive">${ic('lock')}<b>Photo privée</b><span>Inès la garde pour elle</span></span>` : state.consent === 'floute' ? vignette('flou') : `<span class="vign-flou-wrap"><span class="vign flou net"></span><span class="tag">${ic('eye')}Publication complète</span></span>`;
  const consentTxt = () => ({ prive: 'Seule Inès garde la photo, elle n’apparaît nulle part.', floute: 'La photo apparaît dans son portfolio avec votre visage flouté.', public: 'La photo apparaît telle quelle dans son portfolio.' }[state.consent]);

  V['client/messages'] = p => messagerie('client', p);
  V['etudiant/messages'] = p => messagerie('etudiant', p);
  function messagerie(role, p) {
    const convs = state.messages[role];
    if (p && p.get('fil')) { const f = p.get('fil'), s = S.find(x => x.id === f); const i = convs.findIndex(x => x.ini === f || (s && x.nom === s.nom)); if (i >= 0) state.conv = i; }
    const c = convs[state.conv] || convs[0];
    return `
    <div class="tete"><div><h1><em>Messages</em></h1><p>Restez dans l’app : vos échanges servent de preuve en cas de litige.</p></div></div>
    <div class="messagerie">
      <div class="convs">${convs.map((x, i) => `<button type="button" class="conv" data-action="conv" data-i="${i}" aria-current="${x === c}"><span class="mono">${x.ini}</span><div><b>${x.nom}</b><span>${esc(x.fil[x.fil.length - 1][1])}</span></div></button>`).join('')}</div>
      <section class="fil-msg" aria-label="Conversation avec ${c.nom}">
        <div class="tete-fil"><span class="mono">${c.ini}</span><div><b>${c.nom}</b><span class="discret">${c.sujet}</span></div>${verifie}</div>
        <div class="bulles" id="bulles" role="log" aria-live="polite">${c.fil.map(([t, m]) => t === 'sys' ? `<p class="bulle sys">${ic('info')}${esc(m)}</p>` : `<p class="bulle ${t}">${esc(m)}</p>`).join('')}</div>
        <div class="rapides">${(role === 'client' ? ['J’arrive dans 10 min', 'Merci !', 'Je dois décaler'] : ['À tout à l’heure !', 'Pouvez-vous préciser ?', 'Merci pour votre retour']).map(t => `<button type="button" class="puce" data-action="rapide">${t}</button>`).join('')}</div>
        <form class="saisie" data-form="message"><label class="sr" for="msg">Votre message</label><input id="msg" name="msg" placeholder="Écrire à ${c.nom.split(' ')[0]}…" autocomplete="off"><button class="bouton petit" type="submit">${ic('send')}<span class="sr">Envoyer</span></button></form>
      </section>
    </div>`;
  }

  // ---------- Vues étudiant ----------
  V['etudiant/accueil'] = () => {
    const reste = state.seuil - state.points;
    return `
    <div class="tete"><div><h1>Bonjour Clara,<br><em>belle semaine en vue.</em></h1><p>${state.demandes.length ? `${state.demandes.length} demande${state.demandes.length > 1 ? 's' : ''} attend${state.demandes.length > 1 ? 'ent' : ''} votre réponse.` : 'Toutes les demandes ont une réponse.'}</p></div><a class="bouton" href="#etudiant/annonce">${ic('plus')}Publier une annonce</a></div>
    <div class="cote">
      <div class="grille" style="gap:20px">
        ${live('Massage sportif avec Léa', 'Aujourd’hui 18:30 · salle 3 de l’institut · tuteur : M. Garnier', `<a class="bouton petit second" href="#etudiant/messages?fil=LM">${ic('message-square')}Écrire à Léa</a>${state.etapeLive === 3 ? `<span class="tag nuit">${ic('circle-check')}Séance en cours</span>` : `<button class="bouton petit second" type="button" data-action="commencer">${ic('check')}Commencer la séance</button>`}`)}
        <div class="carte">
          <h3>Demandes à traiter</h3>
          <div id="demandes">${demandes()}</div>
        </div>
        <div class="carte">
          <h3>Ce mois-ci</h3>
          <div class="resume" style="margin-top:14px"><div><b>11</b><span>séances honorées</span></div><div><b>4,9</b><span>note moyenne</span></div><div><b>100 %</b><span>présence</span></div></div>
          <p class="demo-note" style="margin-top:12px">Chiffres de démonstration.</p>
        </div>
      </div>
      <aside class="collant grille">
        <div class="carte grille" style="gap:14px">
          <h3>Vos points</h3>
          <div style="display:flex;align-items:flex-end;gap:12px">${chiffres(state.points)}<span class="discret num" style="padding-bottom:6px">/ ${state.seuil.toLocaleString('fr-FR')} pts</span></div>
          <div class="jauge"><i style="width:${Math.min(100, state.points / state.seuil * 100)}%"></i></div>
          <p class="discret">${reste > 0 ? `Encore ${Math.ceil(reste / 150)} séances gratuites avant votre carte de 20 €.` : 'Seuil atteint : votre carte de 20 € vous attend.'}</p>
          ${carteCadeau(20, reste > 0 ? `Se débloque à ${state.seuil.toLocaleString('fr-FR')} points` : 'Prête à être échangée', reste > 0)}
          <a class="bouton second plein" href="#etudiant/portefeuille">Ouvrir le portefeuille</a>
        </div>
        <a class="carte" href="#etudiant/verification" style="text-decoration:none;display:flex;gap:12px;align-items:center">${ic('badge-check')}<span style="display:grid;flex:1"><b>Statut vérifié</b><span class="discret">Certificat 2026-2027 valable jusqu’au 31 août</span></span>${ic('chevron-right')}</a>
      </aside>
    </div>`;
  };
  const demandes = () => state.demandes.length ? state.demandes.map(d => `
    <div class="demande"><span class="mono">${d.ini}</span><div class="corps"><b>${d.nom} · ${d.service}</b><span class="discret">${d.quand} · gratuit, +150 pts</span><span class="discret">« ${d.note} »</span></div>
    <div class="actions"><button class="bouton petit" type="button" data-action="accepter" data-id="${d.id}">${ic('check')}Accepter</button><button class="bouton petit second" type="button" data-action="refuser" data-id="${d.id}">Refuser</button></div></div>`).join('')
    : `<div class="vide" style="margin-top:14px">${ic('circle-check')}<b>Tout est à jour</b><p>Les nouvelles demandes s’afficheront ici.</p></div>`;

  V['etudiant/agenda'] = () => {
    const jours = [['Lun', 7], ['Mar', 8], ['Mer', 9], ['Jeu', 10], ['Ven', 11], ['Sam', 12]];
    const ev = { '0-14': ['ok', 'Massage sportif', 'Sofia R.'], '1-10': ['ok', 'Bilan postural', 'Thomas B.'], '2-16': ['libre', 'Créneau libre', 'Publié'], '3-18': ['ok', 'Massage sportif', 'Léa M. · 18:30'], '5-10': ['libre', 'Créneau libre', 'Publié'] };
    if (state.demandes.find(d => d.id === 'd1')) ev['4-10'] = ['attente', 'Demande', 'Marc D.']; else if (state.accepte?.d1) ev['4-10'] = ['ok', 'Bilan postural', 'Marc D.'];
    if (state.demandes.find(d => d.id === 'd2')) ev['5-14'] = ['attente', 'Demande', 'Sofia R.']; else if (state.accepte?.d2) ev['5-14'] = ['ok', 'Massage sportif', 'Sofia R.'];
    const place = (quand, type, titre, qui) => { const m = quand.match(/(\d+) déc\.,? (\d+):(\d+)/); if (!m) return; const j = jours.findIndex(x => x[1] === +m[1]); if (j >= 0) ev[`${j}-${+m[2]}`] = [type, titre, `${qui} · ${m[2]}:${m[3]}`]; };
    state.demandes.filter(d => d.resa).forEach(d => place(d.quand, 'attente', 'Demande', d.nom));
    state.resas.filter(r => r.sid && parId(r.sid).nom === 'Clara Lefèvre' && r.statut === 'confirme' && r.id !== 'r1').forEach(r => place(r.quand, 'ok', parId(r.sid).titre, 'Léa M.'));
    let g = '<div></div>' + jours.map(([j, n], i) => `<div class="jh${i === 3 ? ' auj' : ''}">${j}.<b class="num">${n}</b></div>`).join('');
    for (let h = 9; h <= 19; h++) {
      g += `<div class="h">${h}:00</div>`;
      jours.forEach((_, i) => { const e = ev[`${i}-${h}`]; g += `<div class="c">${e ? `<span class="creneau ${e[0]}"><b>${e[1]}</b>${e[2]}</span>` : ''}</div>`; });
    }
    return `
    <div class="tete"><div><h1>Agenda <em>du 7 au 12 décembre</em></h1><p>Vos créneaux publiés, vos séances et les demandes à confirmer.</p></div><a class="bouton second" href="#etudiant/annonce">${ic('plus')}Ajouter des créneaux</a></div>
    <div class="semaine" role="table" aria-label="Semaine du 7 décembre">${g}</div>
    <div class="legende"><span><i style="background:var(--rouge)"></i>Séance confirmée</span><span><i style="background:#FBF0DC;box-shadow:inset 0 0 0 1px #EBCF9A"></i>Demande en attente</span><span><i style="border:1px dashed var(--brume)"></i>Créneau libre</span></div>
    ${state.demandes.length ? `<div class="carte" style="margin-top:24px"><h3>Demandes en attente</h3><div id="demandes">${demandes()}</div></div>` : ''}`;
  };

  V['etudiant/annonce'] = p => {
    if (p.get('q')) state.pub.titre = p.get('q');
    const pub = state.pub;
    return `
    <div class="tete"><div><h1>Publier <em>une annonce</em></h1><p>Votre annonce est publiée dès que votre niveau correspond au service. Vous gardez la main sur vos créneaux.</p></div></div>
    <form class="cote" data-form="publier">
      <div class="grille" style="gap:20px">
        <div class="carte grille" style="gap:16px">
          <h3>Le service</h3>
          <div class="ligne-champs">
            <label class="champ"><span>Métier</span><select id="p-metier" data-pub="metier">${Object.entries(METIERS).map(([k, [, l]]) => `<option value="${k}" ${k === pub.metier ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
            <label class="champ"><span>Durée</span><select id="p-duree" data-pub="duree">${['30 min', '45 min', '1 h', '1 h 30', '2 h'].map(d => `<option ${d === pub.duree ? 'selected' : ''}>${d}</option>`).join('')}</select></label>
          </div>
          <label class="champ"><span>Titre de l’annonce</span><input id="p-titre" data-pub="titre" value="${esc(pub.titre)}" maxlength="60"><small>Clair et concret, comme on le dirait à un ami.</small></label>
          <label class="champ"><span>Lieu</span><select id="p-lieu" data-pub="lieu">${['À l’institut', 'À l’école', 'Chez moi', 'À domicile', 'À distance'].map(d => `<option ${d === pub.lieu ? 'selected' : ''}>${d}</option>`).join('')}</select></label>
          <div class="conforme" id="conforme">${ic('circle-check')}Niveau conforme : 3e année de kinésithérapie, séance encadrée par l’institut.</div>
        </div>
        <div class="carte grille" style="gap:16px">
          <h3>Votre rétribution</h3>
          <div class="choix-type" role="radiogroup" aria-label="Type de service">
            <button type="button" class="type" role="radio" data-action="type" data-t="gratuit" aria-checked="${pub.type === 'gratuit'}"><b>Gratuit</b><span>+150 points par séance honorée. Au seuil, une carte cadeau.</span></button>
            <button type="button" class="type" role="radio" data-action="type" data-t="grat" aria-checked="${pub.type === 'grat'}"><b>Petite gratification</b><span>Le client paie à la réservation pour couvrir votre matériel.</span></button>
          </div>
          <div id="bloc-grat" ${pub.type === 'grat' ? '' : 'hidden'}>
            <label class="curseur"><span class="discret">Montant demandé : <b id="p-montant-l" class="num">${pub.montant} €</b></span><input type="range" id="p-montant" data-pub="montant" min="5" max="40" step="1" value="${pub.montant}"></label>
            <div class="ventilation" id="ventilation">${ventilation()}</div>
          </div>
        </div>
        <div class="carte grille" style="gap:14px">
          <h3>Vos créneaux de la semaine</h3>
          <div class="creneaux-pub" role="group" aria-label="Créneaux">${['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'].map(j => `<div class="grille" style="gap:6px"><span class="jt">${j}.</span>${['10:00', '14:00', '18:00'].map(h => `<button type="button" data-action="creneau" data-c="${j} ${h}" aria-pressed="${pub.creneaux.includes(j + ' ' + h)}">${h}</button>`).join('')}</div>`).join('')}</div>
        </div>
        <p class="erreur" id="erreur-pub" role="alert" tabindex="-1" hidden></p>
        <button class="bouton plein" type="submit">Publier l’annonce</button>
      </div>
      <aside class="collant carte apercu-annonce"><span class="etiquette">Aperçu côté client</span><div id="apercu">${apercu()}</div><p class="discret">Les clients voient aussi votre statut vérifié, vos avis et votre portfolio.</p></aside>
    </form>`;
  };
  const ventilation = () => {
    const m = state.pub.montant, com = Math.round(m * 0.15 * 100) / 100, net = m - com;
    return `<div><span>Payé par le client</span><b class="num">${eur(m)}</b></div><div><span>Commission Au Bon Étudiant (15 %, fictif)</span><b class="num">− ${com.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €</b></div><div class="net"><span>Ajouté à votre carte cadeau</span><b class="num">${net.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €</b></div>`;
  };
  const apercu = () => {
    const p = state.pub;
    return tuile({ id: 's1', ini: 'CL', titre: esc(p.titre || 'Titre de l’annonce'), court: 'Clara', filiere: 'Kinésithérapie', encadre: p.metier === 'sante' || p.metier === 'droit' ? 'oui' : '', ou: 'Paris 11e', prix: p.type === 'grat' ? +p.montant : 0 }).replace('class="tuile"', 'class="tuile" tabindex="-1"');
  };

  V['etudiant/portfolio'] = () => `
    <div class="tete"><div><h1>Mon portfolio <em>vérifié</em></h1><p>Chaque réalisation est rattachée à une séance honorée et à l’avis du client. C’est ce que voient les employeurs.</p></div><button class="bouton second" type="button" data-action="copier">${ic('paperclip')}Copier le lien public</button></div>
    <div class="grille g3">
      ${[
        ['plan', 'Programme d’étirements après bilan', 'Marc, 52 ans · 28 nov.', 'public', '« Programme clair, je le fais tous les matins. »'],
        ['flou', 'Massage sportif avant semi-marathon', 'Sofia, 29 ans · 21 nov.', 'floute', '« Jambes légères le jour J. Merci ! »'],
        ['doc', 'Bilan postural et conseils au poste', 'Thomas, 34 ans · 14 nov.', 'public', '« Très à l’écoute, explications claires. »'],
        ['plan', 'Récupération après entorse légère', 'Nadia, 27 ans · 7 nov.', 'prive', 'Avis privé, visible par vous seule'],
        ['doc', 'Massage décontracturant du dos', 'Léa, 31 ans · 31 oct.', 'public', '« Ponctuelle et précise. »'],
        ['flou', 'Séance de mobilité pour coureurs', 'Hugo, 24 ans · 24 oct.', 'floute', '« Les exercices m’ont vraiment aidé. »']
      ].map(([v, t, q, c, a]) => `<article class="real">${vignette(v)}<b>${t}</b><span class="qui">${q}</span><p style="font-family:var(--serif);font-style:italic;font-size:17px;line-height:1.3">${a}</p><span class="puces"><span class="tag vert">${ic('badge-check')}Séance honorée</span><span class="tag">${ic(c === 'prive' ? 'lock' : c === 'floute' ? 'eye-off' : 'eye')}${{ public: 'Public', floute: 'Flouté', prive: 'Privé' }[c]}</span></span></article>`).join('')}
    </div>
    <p class="demo-note">Réalisations, prénoms et avis de démonstration. En santé, aucune photo n’est publiée sans accord écrit du patient et de l’institut.</p>`;

  V['etudiant/portefeuille'] = () => {
    const reste = state.seuil - state.points;
    return `
    <div class="tete"><div><h1>Mon <em>portefeuille</em></h1><p>Vos points et vos gratifications deviennent des cartes cadeaux d’enseignes, achetées pour vous via un agrégateur.</p></div></div>
    <div class="cote">
      <div class="grille" style="gap:20px">
        <div class="carte grille" style="gap:14px">
          <div style="display:flex;flex-wrap:wrap;align-items:flex-end;gap:14px">${chiffres(state.points)}<span class="discret num" style="padding-bottom:6px">points sur ${state.seuil.toLocaleString('fr-FR')}</span></div>
          <div class="jauge"><i style="width:${Math.min(100, state.points / state.seuil * 100)}%"></i></div>
          <p class="discret">${reste > 0 ? `Encore ${reste} points, soit ${Math.ceil(reste / 150)} séances gratuites.` : 'Seuil atteint : choisissez votre enseigne ci-dessous.'}</p>
          ${reste > 0 ? `<button class="bouton calme" type="button" data-action="simuler">${ic('sparkles')}Simuler 2 séances de plus (démo)</button>` : ''}
        </div>
        <div>
          <h2 class="sec">Choisir une enseigne</h2>
          <div class="catalogue">${[['Fnac-Darty', '#2B2B2B'], ['Decathlon', '#0E5CA8'], ['Carrefour', '#1A4C9C'], ['Amazon.fr', '#232F3E'], ['Cultura', '#7A2C83'], ['Matériel pro', '#7E0F24'], ['Leroy Merlin', '#32742A'], ['Sephora', '#111111']].map(([n, c]) => `<button type="button" class="enseigne" data-action="enseigne" data-e="${n}" aria-pressed="false" ${reste > 0 ? 'disabled' : ''}><span class="pastille-e" style="background:${c}">${n}</span><span>Carte de 20 €</span></button>`).join('')}</div>
          <p class="demo-note" style="margin-top:12px">${reste > 0 ? 'Les enseignes se débloquent au seuil de 1 500 points. ' : ''}Exemples d’enseignes d’un catalogue d’agrégateur. Aucun partenariat réel.</p>
        </div>
        <div class="carte"><h3>Mouvements</h3><ul class="mouvements" style="margin-top:8px">${state.journal.map(([i, t, d, v, c]) => `<li><span class="ic">${ic(i)}</span><div><b>${t}</b><span>${d}</span></div><span class="${c} num">${v}</span></li>`).join('')}</ul></div>
      </div>
      <aside class="collant grille">
        <div class="carte grille" style="gap:14px"><h3>Mes cartes</h3>${state.cartes.map((c, i) => `${carteCadeau(c.montant, c.enseigne + ' · ' + c.quand)}<div class="code"><span>${c.vu ? c.code + ' <small>(code fictif)</small>' : '•••• •••• ••••'}</span><button class="bouton petit second" type="button" data-action="code" data-i="${i}">${ic(c.vu ? 'eye-off' : 'eye')}${c.vu ? 'Masquer' : 'Afficher le code'}</button></div>`).join('')}</div>
      </aside>
    </div>`;
  };

  V['etudiant/verification'] = () => `
    <div class="tete"><div><h1>Mon <em>statut étudiant</em></h1><p>Renouvellement de rentrée : redéposez votre justificatif de l’année en cours. Votre statut reste actif pendant le contrôle (démo).</p></div></div>
    <div class="cote">
      <div class="etapes-verif">
        <div class="ev fait"><span class="rond">${ic('check')}</span><div><b>Identité</b><span class="discret">Pièce d’identité et selfie comparés par notre prestataire de vérification. Le document est supprimé après le contrôle.</span></div><span class="tag vert">${ic('badge-check')}Contrôlée</span></div>
        <div class="ev ${state.verif.fichier ? 'fait' : 'encours'}"><span class="rond">${state.verif.fichier ? ic('check') : '2'}</span><div><b>Justificatif de l’année 2026-2027</b><span class="discret">Certificat de scolarité, carte étudiante ou contrat d’apprentissage. Aucun fichier n’est envoyé : c’est une démo.</span>
          ${state.verif.fichier ? `<div class="fichier" style="margin-top:10px">${ic('file-check')}<div><b>${esc(state.verif.fichier.nom)}</b><span class="discret">Envoyé à l’instant · ${state.verif.fichier.taille}</span></div><span class="tag ambre">${ic('hourglass')}En contrôle</span></div>`
            : `<label class="depot" style="margin-top:12px" id="depot">${ic('upload')}<b>Déposez votre certificat ici</b><span class="discret">PDF, JPG ou PNG, 10 Mo maximum</span><input type="file" class="sr" id="fichier" accept=".pdf,.jpg,.jpeg,.png"></label><p class="erreur" id="erreur-depot" role="alert" hidden></p>`}</div>${state.verif.fichier ? '' : '<span class="tag rouge">À faire</span>'}</div>
        <div class="ev"><span class="rond">3</span><div><b>Filière et niveau</b><span class="discret">Kinésithérapie, 3e année. Détermine les services que vous pouvez proposer.</span></div><span class="tag">Prérempli</span></div>
        <div class="ev"><span class="rond">4</span><div><b>Validation par l’équipe</b><span class="discret">Nous relisons votre justificatif. Il sera redemandé à la rentrée 2027.</span></div><span class="tag">Sous 48 h</span></div>
      </div>
      <aside class="collant carte grille" style="gap:12px"><h3>Pourquoi ces contrôles ?</h3><p class="discret">Un client n’accepte de confier son dos, son bail ou son site qu’à un vrai étudiant en formation. Le statut vérifié s’affiche sur toutes vos annonces.</p><div class="garanti">${ic('lock')}<span>Données hébergées dans l’Union européenne. Nous ne gardons que le résultat du contrôle.</span></div></aside>
    </div>`;

  // ---------- Routeur ----------
  const vue = $('#vue');
  function render() {
    const [chemin, qs] = (location.hash.slice(1) || 'client/accueil').split('?');
    let [role, page] = chemin.split('/');
    if (!Object.hasOwn(NAV, role)) { role = 'client'; page = 'accueil'; }
    const cle = V[`${role}/${page}`] ? `${role}/${page}` : `${role}/accueil`;
    if (state.role !== role) state.conv = 0;
    state.role = role;
    $$('.role button').forEach(b => b.setAttribute('aria-pressed', b.dataset.role === role));
    const actif = { service: 'explorer', reserver: 'explorer', confirmee: 'reservations', avis: 'reservations' }[page] || page;
    $('#liens').innerHTML = NAV[role].map(([k, i, l, n]) => { const c = n && n(); return `<a href="#${role}/${k}" ${k === actif ? 'aria-current="page"' : ''}>${ic(i)}${l}${c ? `<span class="compte num">${c}</span>` : ''}</a>`; }).join('');
    const COURT = { accueil: 'Accueil', explorer: 'Explorer', reservations: 'Réservations', messages: 'Messages', agenda: 'Agenda', annonce: 'Publier', portefeuille: 'Points' };
    $('#onglets-bas').innerHTML = BAS[role].map(k => { const [, i] = NAV[role].find(x => x[0] === k); return `<a href="#${role}/${k}" ${k === actif ? 'aria-current="page"' : ''}>${ic(i)}${COURT[k]}</a>`; }).join('');
    const [ini, nom, sous] = MOI[role];
    $('.barre-mobile .qui').textContent = nom.split(' ')[0];
    $('#moi').innerHTML = `<span class="mono">${ini}</span><div><b>${nom}</b><span>${sous}</span></div>`;
    const focus = document.activeElement?.id;
    vue.innerHTML = V[cle](new URLSearchParams(qs || ''));
    if (cle !== render.derniere) { vue.classList.remove('entre'); void vue.offsetWidth; vue.classList.add('entre'); const h = $('h1', vue); if (h && render.derniere) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
    else if (focus && document.getElementById(focus)) document.getElementById(focus).focus({ preventScroll: true });
    guilloches();
    document.title = 'Au Bon Étudiant · ' + ($('h1', vue)?.textContent || 'L’app');
    $('#annonce-vue').textContent = document.title;
    if (cle !== render.derniere) window.scrollTo({ top: 0 });
    render.derniere = cle;
  }

  function guilloches() {
    $$('svg.guilloche:not(.trace)', vue).forEach(svg => {
      let html = '';
      for (let k = 0; k < 24; k++) {
        let d = '';
        for (let i = 0; i <= 200; i++) { const x = -260 + i * 2.6, y = -165 + k * 14 + 9 * Math.sin(x / 26 + k * .55) + 4 * Math.sin(x / 9 - k); d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }
        html += `<path d="${d}"/>`;
      }
      svg.innerHTML = html; svg.classList.add('trace');
    });
  }

  let toastT;
  function toast(t) {
    const el = $('#toast'); el.innerHTML = ic('circle-check') + esc(t); el.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(() => { el.hidden = true; }, 2800);
  }

  // ---------- Actions ----------
  const A = {
    metier: b => { state.filtre.metier = b.dataset.m; $$('[data-action=metier]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#resultats').innerHTML = resultats(); },
    gratuit: b => { state.filtre.gratuit = b.checked; $('#resultats').innerHTML = resultats(); },
    encadre: b => { state.filtre.encadre = b.checked; $('#resultats').innerHTML = resultats(); },
    tri: b => { state.filtre.tri = b.dataset.t; $$('[data-action=tri]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#resultats').innerHTML = resultats(); },
    reinit: () => { Object.assign(state.filtre, { metier: '', q: '', gratuit: false, encadre: false }); location.hash = '#client/explorer?metier='; render(); },
    jour: b => { state.resaTmp.jour = +b.dataset.i; state.resaTmp.heure = ''; $$('[data-action=jour]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#heures').innerHTML = heures(+b.dataset.i); majResa(); },
    heure: b => { state.resaTmp.heure = b.dataset.h; $$('[data-action=heure]').forEach(x => x.setAttribute('aria-pressed', x === b)); majResa(); },
    reserver: () => { location.hash = `#client/reserver?id=${state.resaTmp.sid}&quand=${encodeURIComponent(quandTxt())}`; },
    confirmer: b => { const r = state.resas.find(x => x.id === b.dataset.id); r.statut = 'termine'; toast('Séance confirmée, merci !'); location.hash = `#client/avis?id=${r.id}`; },
    annuler: b => { const r = state.resas.find(x => x.id === b.dataset.id); r.statut = 'annule'; toast('Réservation annulée, rien ne vous est débité'); render(); },
    signaler: () => toast('Signalement envoyé à l’équipe, réponse sous 24 h'),
    'onglet-resa': b => { location.hash = '#client/reservations?o=' + b.dataset.o; },
    note: b => { const n = +b.dataset.n; $$('[data-action=note]').forEach((x, i) => { x.classList.toggle('on', i < n); x.setAttribute('aria-checked', i + 1 === n); }); },
    bascule: b => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'),
    consent: b => { state.consent = b.dataset.c; $$('[data-action=consent]').forEach(x => x.setAttribute('aria-checked', x === b)); $('#consent-txt').textContent = consentTxt(); $('#apercu-photo').innerHTML = apercuPhoto(); },
    conv: b => { state.conv = +b.dataset.i; const h = `#${state.role}/messages`; if (location.hash !== h) location.hash = h; else render(); },
    rapide: b => envoyer(b.textContent),
    accepter: b => { const d = state.demandes.find(x => x.id === b.dataset.id); state.accepte = { ...state.accepte, [d.id]: true }; state.demandes = state.demandes.filter(x => x !== d); state.messages.etudiant.find(x => x.nom === d.nom)?.fil.push(['sys', 'Séance confirmée pour ' + d.quand]); if (d.resa) { const r = state.resas.find(x => x.id === d.resa); if (r) r.statut = 'confirme'; } toast(`Séance avec ${d.nom} confirmée`); render(); },
    commencer: () => { state.etapeLive = 3; toast('Séance commencée : Léa est prévenue'); render(); },
    refuser: b => { const d = state.demandes.find(x => x.id === b.dataset.id); state.demandes = state.demandes.filter(x => x !== d); state.messages.etudiant.find(x => x.nom === d.nom)?.fil.push(['sys', 'Demande refusée']); if (d.resa) { const r = state.resas.find(x => x.id === d.resa); if (r) r.statut = 'annule'; } toast(`Demande de ${d.nom} refusée, avec un message poli`); render(); },
    type: b => { state.pub.type = b.dataset.t; $$('[data-action=type]').forEach(x => x.setAttribute('aria-checked', x === b)); $('#bloc-grat').hidden = state.pub.type !== 'grat'; $('#apercu').innerHTML = apercu(); },
    creneau: b => { const c = b.dataset.c, l = state.pub.creneaux; const i = l.indexOf(c); i < 0 ? l.push(c) : l.splice(i, 1); b.setAttribute('aria-pressed', i < 0); },
    copier: () => { const url = location.href.split('#')[0] + '#etudiant/portfolio'; (navigator.clipboard?.writeText(url) || Promise.reject()).then(() => toast('Lien du portfolio copié'), () => toast('Lien : ' + url)); },
    simuler: () => { state.points += 300; state.journal.unshift(['hand-heart', 'Deux séances honorées (démo)', 'aujourd’hui', '+300 pts', 'plus']); toast('+300 points : seuil atteint !'); render(); },
    enseigne: b => {
      if (b.getAttribute('aria-disabled') === 'true') return toast('Encore quelques séances avant d’échanger vos points');
      state.cartes.unshift({ enseigne: b.dataset.e, montant: 20, quand: 'reçue aujourd’hui', code: 'ABE-' + Math.random().toString(36).slice(2, 6).toUpperCase() + '-' + Math.random().toString(36).slice(2, 6).toUpperCase(), vu: false });
      state.points -= state.seuil; state.journal.unshift(['gift', `Carte ${b.dataset.e} 20 €`, 'aujourd’hui · échange de 1 500 points', '−1 500 pts', 'moins']); toast(`Carte ${b.dataset.e} de 20 € ajoutée`); render();
    },
    code: b => { const c = state.cartes[+b.dataset.i]; c.vu = !c.vu; render(); },
    toast: b => toast(b.dataset.t)
  };
  const JOURS_L = ['Ven. 11 déc.', 'Sam. 12 déc.', 'Lun. 14 déc.', 'Mar. 15 déc.', 'Mer. 16 déc.'];
  const quandTxt = () => JOURS_L[state.resaTmp.jour] + (state.resaTmp.heure ? ', ' + state.resaTmp.heure : '');
  function majResa() {
    const ok = !!state.resaTmp.heure;
    ['#btn-reserver', '#btn-reserver-m'].forEach(sel => { const b = $(sel); if (b) { b.disabled = !ok; b.textContent = ok ? 'Réserver ce créneau' : 'Choisir une heure'; } });
    $('#choix-resume').textContent = quandTxt() + (ok ? '' : ' · choisissez une heure');
  }
  function envoyer(t) {
    t = t.trim(); if (!t) return;
    const c = state.messages[state.role][state.conv]; c.fil.push(['moi', t]);
    // Léa et Clara partagent le même fil : le message arrive aussi de l'autre côté
    const autre = state.role === 'client' ? 'etudiant' : 'client', nom = state.role === 'client' ? 'Léa Martin' : 'Clara Lefèvre';
    if (c.nom === (state.role === 'client' ? 'Clara Lefèvre' : 'Léa Martin')) state.messages[autre].find(x => x.nom === nom)?.fil.push(['lui', t]);
    const bulles = $('#bulles'); bulles.insertAdjacentHTML('beforeend', `<p class="bulle moi">${esc(t)}</p>`); bulles.scrollTop = bulles.scrollHeight;
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-action]');
    if (b && A[b.dataset.action] && b.type !== 'checkbox') { A[b.dataset.action](b); }
    const r = e.target.closest('.role button');
    if (r) { const page = location.hash.split('/')[1]?.split('?')[0]; location.hash = `#${r.dataset.role}/${['accueil', 'messages'].includes(page) ? page : 'accueil'}`; }
  });
  $('.evitement').addEventListener('click', e => { e.preventDefault(); vue.focus(); });
  document.addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const b = e.target.closest('[role=tab],[role=radio]'); if (!b) return;
    const g = [...b.parentElement.querySelectorAll('[role=tab],[role=radio]')], i = g.indexOf(b);
    const n = g[(i + (e.key === 'ArrowRight' ? 1 : g.length - 1)) % g.length]; n.click(); e.preventDefault();
    const id = n.id || (n.dataset.n && `[data-n="${n.dataset.n}"]`) || (n.dataset.c && `[data-c="${n.dataset.c}"]`) || (n.dataset.o && `[data-o="${n.dataset.o}"]`) || (n.dataset.t && `[data-t="${n.dataset.t}"]`);
    setTimeout(() => (id && (document.getElementById(id) || $(`[role=${n.getAttribute('role')}]${id}`)))?.focus(), 0);
  });
  document.addEventListener('change', e => {
    const t = e.target;
    if (t.matches('input[type=checkbox][data-action]')) A[t.dataset.action](t);
    if (t.id === 'fichier' && t.files.length) deposer(t.files[0]);
  });
  document.addEventListener('input', e => {
    const t = e.target, k = t.dataset.pub;
    if (!k) return;
    state.pub[k] = t.value;
    if (k === 'montant') { $('#p-montant-l').textContent = t.value + ' €'; $('#ventilation').innerHTML = ventilation(); }
    if (k === 'metier' || k === 'lieu') { const ok = ['sante', 'massage'].includes(state.pub.metier) && (state.pub.metier !== 'sante' || state.pub.lieu === 'À l’institut'); const c = $('#conforme'); c.classList.toggle('non', !ok); c.innerHTML = ok ? ic('circle-check') + 'Niveau conforme : 3e année de kinésithérapie, séance encadrée par l’institut.' : ic('triangle-alert') + (['sante', 'massage'].includes(state.pub.metier) ? 'En santé, la séance doit avoir lieu à l’institut, sous supervision.' : 'Votre filière ne couvre pas ce métier : l’annonce sera refusée.'); }
    $('#apercu').innerHTML = apercu();
  });
  document.addEventListener('submit', e => {
    const f = e.target.dataset.form; if (!f) return;
    e.preventDefault();
    if (f === 'recherche' || f === 'filtre-q') { state.filtre.q = e.target.q.value; if (f === 'filtre-q') { $('#resultats').innerHTML = resultats(); } else location.hash = '#client/explorer?q=' + encodeURIComponent(state.filtre.q); }
    if (f === 'paiement') { const p = new URLSearchParams(location.hash.split('?')[1]); const id = 'r' + Date.now(), quand = p.get('quand') || 'Ven. 11 déc., 10:00'; state.resas.splice(1, 0, { id, sid: p.get('id'), jour: quand.slice(0, 3).toUpperCase(), num: (quand.match(/\d+/) || ['11'])[0], quand, statut: 'reserve', mot: e.target.mot.value }); if (parId(p.get('id')).nom === 'Clara Lefèvre') state.demandes.unshift({ id: 'd' + id, resa: id, ini: 'LM', nom: 'Léa Martin', service: parId(p.get('id')).titre, quand, note: e.target.mot.value || 'Pas de précision.' }); location.hash = `#client/confirmee?r=${id}`; }
    if (f === 'avis') { const n = $$('[data-action=note].on').length; if (!n) { toast('Choisissez une note avant de publier'); return; } const r = state.resas.find(x => x.id === e.target.dataset.id); if (r) Object.assign(r, { avis: n, texte: e.target.avis.value, photo: state.consent }); toast('Avis publié, merci !'); location.hash = '#client/reservations?o=passees'; }
    if (f === 'message') { envoyer(e.target.msg.value); e.target.msg.value = ''; }
    if (f === 'publier') {
      const pub = state.pub, err = !pub.titre.trim() ? 'Donnez un titre à votre annonce.' : !['sante', 'massage'].includes(pub.metier) ? 'Votre filière ne couvre pas ce métier.' : pub.metier === 'sante' && !['À l’institut'].includes(pub.lieu) ? 'En santé, la séance doit avoir lieu à l’institut, sous supervision.' : !pub.creneaux.length ? 'Choisissez au moins un créneau.' : '';
      const z = $('#erreur-pub'); if (err) { z.textContent = err; z.hidden = false; z.focus(); return; }
      S.unshift({ ...parId('s1'), id: 'p' + Date.now(), titre: esc(pub.titre.trim()), duree: pub.duree, lieu: pub.lieu, prix: pub.type === 'grat' ? +pub.montant : 0, metier: pub.metier, avis: 0, note: 5, prochain: pub.creneaux[0].replace(' ', '. ') });
      toast('Annonce publiée, visible dans Explorer'); location.hash = '#etudiant/agenda';
    }
  });
  // Glisser-déposer du justificatif
  document.addEventListener('dragover', e => { const d = e.target.closest?.('#depot'); if (d) { e.preventDefault(); d.classList.add('survol'); } });
  document.addEventListener('drop', e => { const d = e.target.closest?.('#depot'); if (d) { e.preventDefault(); if (e.dataTransfer.files.length) deposer(e.dataTransfer.files[0]); } });
  function deposer(f) {
    const ok = /\.(pdf|jpe?g|png)$/i.test(f.name) && f.size <= 10e6;
    if (!ok) { const z = $('#erreur-depot'); z.textContent = `« ${f.name} » n’est pas accepté : PDF, JPG ou PNG de 10 Mo maximum.`; z.hidden = false; return; }
    state.verif.fichier = { nom: f.name, taille: Math.max(1, Math.round(f.size / 1024)) + ' Ko' }; toast('Justificatif envoyé, contrôle sous 48 h'); render();
  }

  // Compte à rebours de la séance du jour (fictif : 25 min après l'ouverture de la démo)
  const fin = Date.now() + 25 * 60000;
  setInterval(() => { const m = Math.max(0, Math.round((fin - Date.now()) / 60000)); $$('[data-rebours]').forEach(el => { el.textContent = m ? `dans ${m} min` : 'maintenant'; }); }, 15000);

  window.addEventListener('hashchange', render);
  render();
})();
