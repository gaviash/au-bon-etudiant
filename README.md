# Maquette Au Bon Étudiant

Maquette front complète et statique : le site vitrine et l'application (côté client et côté étudiant). Toutes les données sont fictives.

## Ouvrir la maquette

Ouvrir `index.html` dans un navigateur suffit. Pour que tout se comporte comme en ligne (polices, liens entre pages), servir le dossier :

```
cd maquette
python3 -m http.server 8765
```

puis ouvrir http://localhost:8765.

## Parcours conseillé pour une soutenance (5 minutes)

1. **Vitrine** (`index.html`) : l'accroche, la constellation des métiers, le parcours d'un service en 5 étapes, l'index des métiers (filtres), la confiance, le côté étudiants (points et carte cadeau), la FAQ.
2. **Côté client** : cliquer « Voir les étudiants » dans la recherche du haut de page, ouvrir « Massage sportif et bilan », choisir un jour et une heure, réserver, confirmer. Puis « Mes réservations » : confirmer la séance d'Inès d'hier et laisser un avis avec le choix photo.
3. **Côté étudiant** : bouton « Étudiant » dans le rail (ou la barre du haut sur mobile). Tableau de bord de Clara, accepter une demande, publier une annonce (essayer « Petite gratification » et le curseur), portefeuille (« Simuler 2 séances de plus » puis choisir une enseigne), statut étudiant (déposer un justificatif).

## Écrans de l'app

| Route | Écran |
| --- | --- |
| `app.html#client/accueil` | Accueil de Léa, séance en direct, suggestions |
| `#client/explorer` | Recherche et filtres (métier, gratuit, encadré, tri) |
| `#client/service?id=s1` | Fiche d'un service, créneaux, portfolio, avis |
| `#client/reserver?id=s1` | Paiement par empreinte, récapitulatif |
| `#client/reservations` | À venir et passées, confirmation de séance |
| `#client/avis?id=r3` | Note, avis et consentement photo |
| `#client/messages` | Messagerie |
| `#etudiant/accueil` | Tableau de bord de Clara |
| `#etudiant/agenda` | Semaine, séances et demandes |
| `#etudiant/annonce` | Publier une annonce avec aperçu en direct |
| `#etudiant/portfolio` | Portfolio vérifié |
| `#etudiant/portefeuille` | Points, cartes cadeaux, mouvements |
| `#etudiant/verification` | Statut étudiant |

## Fichiers

- `css/tokens.css` : couleurs, polices, rayons, partagés ; `css/site.css` : vitrine ; `css/app.css` : application.
- `js/site.js` : vitrine ; `js/app.js` : application (données fictives en haut du fichier) ; `js/icons.js` : icônes Lucide (licence ISC).
- `assets/` : polices EB Garamond et Hanken Grotesk (licence OFL), mascotte extraite du logo d'origine, favicon.
- Le système visuel est décrit dans `../DESIGN.md`.

## Ce qui est fictif

Étudiants, écoles, avis, montants, commission (15 %), seuil de points (1 500), enseignes du catalogue : tout est de démonstration. Rien n'est enregistré ; recharger la page remet la démo à zéro.
