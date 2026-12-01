# Rapport d’audit

Projet : `zen-lavie-maquette` · 01/12/2026 18:07:14 · 7 min · 6 page(s) · audit standard (étapes : fichiers, parcours, films)

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261201-170035-standard-partiel` · version ?v=1
- Échecs : **0**
- À regarder : **4**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), films d’ouverture (10), films de transition (10), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (5), parcours du projet (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261201-162106-rapide-cible | rapide | /,/soins,/pieds-beaute,/sandra-cabanon,/contact,/404 | toutes | 38 | 31 | 1 | échecs |
| 20261201-163953-standard | standard | toutes | toutes | 1 | 11 | 1 | échecs |
| **20261201-170035-standard-partiel** (celle-ci) | standard | toutes | fichiers, parcours, films | 0 | 4 | 0 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### retour avant : changement brusque (2)

- **retour avant : changement brusque** — `/soins` — à 68 ms (différence 40 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_
- **retour avant : changement brusque** — `/soins` — à 76 ms (différence 37 %) (films/retour-avant-390.png) _(390×844 retour avant)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/` — à 79 ms (différence 37 %) (films/retour-arrière-390.png) _(390×844 retour arrière)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 4 étape(s) notée(s), 25 min de travail pour 75 min de budget, 13 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /contact, /pieds-beaute, /sandra-cabanon, /soins.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2749 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2712 ms depuis le premier octet
- Ouverture /pieds-beaute (1366×768) : 2629 ms depuis le premier octet
- Ouverture /sandra-cabanon (1366×768) : 2610 ms depuis le premier octet
- Ouverture /soins (1366×768) : 2715 ms depuis le premier octet
- Ouverture / (390×844) : 2753 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (390×844) : 2776 ms depuis le premier octet
- Ouverture /pieds-beaute (390×844) : 2691 ms depuis le premier octet
- film de l'ouverture /pieds-beaute 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /sandra-cabanon (390×844) : 2689 ms depuis le premier octet
- film de l'ouverture /sandra-cabanon 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /soins (390×844) : 2790 ms depuis le premier octet
- film de l'ouverture /soins 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
