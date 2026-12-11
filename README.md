# Au Bon Étudiant · maquette

Maquette front de la plateforme **Au Bon Étudiant** : des étudiants de tous métiers proposent leurs services moins chers, vérifiés et encadrés. Chaque séance est un **billet à deux talons**, un pour le client, un pour l’étudiant ; la réunion des deux talons valide la séance.

Projet d’entrepreneuriat (L3 informatique, Sorbonne Université). Toutes les données sont fictives, rien n’est envoyé ni enregistré sur un serveur.

## Les points de vue

| Page | Ce qu’on y voit |
| --- | --- |
| `index.html` | Le site vitrine |
| `client.html` | L’app côté client : Léa, ses billets, la réservation, ses talons, son compte |
| `etudiant.html` | L’app côté étudiant : Clara, ses séances, ses créneaux à proposer, ses cartes cadeaux |
| `connexion.html` | Connexion et création de compte |

Un petit bouton **Démo**, en bas à droite de chaque page, permet de passer d’un point de vue à l’autre et de **réinitialiser la démo**. L’état de la démo est gardé dans l’onglet (sessionStorage) : ce que fait Léa côté client se retrouve chez Clara côté étudiant.

## Parcours de démonstration (5 minutes)

1. **Vitrine** : l’accroche, les métiers autour du chien, « Un billet, de la réservation à la carte cadeau » en trois étapes.
2. **Côté client** : « Valider la séance » sur le billet d’Inès (les deux talons se réunissent), puis « Laisser un avis ».
3. **Réserver** : ouvrir « Massage sportif et bilan », choisir un jour et une heure (le billet se remplit), « Réserver ce créneau », puis « Réserver ».
4. **Côté étudiant** : dans « Mes séances » de Clara, « Accepter » la demande de Léa ; revenir côté client, le billet est confirmé.
5. **Cartes cadeaux** : « Simuler 2 séances validées », puis choisir une carte.

## Lancer en local

Ouvrir `index.html` suffit. Pour un rendu identique à la version en ligne :

```
python3 -m http.server 8765
```

puis http://localhost:8765.

## Fichiers

- `css/tokens.css` (couleurs, polices), `css/site.css` (vitrine), `css/app.css` (application).
- `js/site.js` (vitrine), `js/app.js` (application et données fictives), `js/demo.js` (menu Démo), `js/icons.js` (icônes Lucide, ISC).
- `client.html` et `etudiant.html` sont la même application ; seule la vue de départ change (`data-role` sur `<body>`). Les deux fichiers sont des copies : toute modification de l’un doit être reportée sur l’autre.
- `assets/` : polices EB Garamond et Hanken Grotesk (OFL), mascotte du logo, favicon, logos des enseignes de cartes cadeaux (`assets/enseignes/`, sources dans `SOURCES.md`, usage illustratif).
- `prototypes/` : les trois pistes de fil conducteur étudiées (billet, ligne rouge, chien guide).
