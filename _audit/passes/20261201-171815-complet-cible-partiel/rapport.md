# Rapport d’audit

Projet : `zen-lavie-maquette` · 01/12/2026 18:20:02 · 2 min · 2 page(s) · audit complet ciblé sur /404 (étapes : fichiers, mesures)

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261201-171815-complet-cible-partiel` · version ?v=1
- Échecs : **1**
- À regarder : **1**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (78), balayage (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261201-162106-rapide-cible | rapide | /,/soins,/pieds-beaute,/sandra-cabanon,/contact,/404 | toutes | 38 | 31 | 1 | échecs |
| 20261201-163953-standard | standard | toutes | toutes | 1 | 11 | 1 | échecs |
| 20261201-170035-standard-partiel | standard | toutes | fichiers, parcours, films | 0 | 4 | 0 | complet |
| 20261201-170714-complet-partiel | complet | toutes | mesures, ecran | 4 | 1 | 0 | échecs |
| 20261201-171333-complet-cible-partiel | complet | /,/404 | fichiers, mesures | 1 | 1 | 0 | échecs |
| 20261201-171547-complet-cible-partiel | complet | /404 | fichiers, mesures | 1 | 1 | 0 | échecs |
| **20261201-171815-complet-cible-partiel** (celle-ci) | complet | /404 | fichiers, mesures | 1 | 1 | 0 | échecs |

## Échecs

### accessibilité (axe) : color-contrast (1)

- **accessibilité (axe) : color-contrast** — `/404` — a[data-action-principale=""] — Elements must meet minimum color contrast ratio thresholds _(1366×768 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 4 étape(s) notée(s), 25 min de travail pour 75 min de budget, 13 min d’attente de l’utilisateur.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/404 --seulement=fichiers,mesures
```
