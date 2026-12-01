# Rapport d’audit

Projet : `zen-lavie-maquette` · 01/12/2026 18:13:08 · 6 min · 6 page(s) · audit complet (étapes : mesures, ecran)

## Résumé

- Statut : **4 échec(s)**
- Passe : `20261201-170714-complet-partiel` · version ?v=1
- Échecs : **4**
- À regarder : **1**
- Non lancé : **0**
- Contrôles passés : mesures (234), balayage (5)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261201-162106-rapide-cible | rapide | /,/soins,/pieds-beaute,/sandra-cabanon,/contact,/404 | toutes | 38 | 31 | 1 | échecs |
| 20261201-163953-standard | standard | toutes | toutes | 1 | 11 | 1 | échecs |
| 20261201-170035-standard-partiel | standard | toutes | fichiers, parcours, films | 0 | 4 | 0 | complet |
| **20261201-170714-complet-partiel** (celle-ci) | complet | toutes | mesures, ecran | 4 | 1 | 0 | échecs |

## Échecs

### contraste sur image (3)

- **contraste sur image** — `/` — div.conteneur.ouv-texte:nth-of-type(2) > div.ouv-bas > p.statut.statut--clair:nth-of-type(2) > span:nth-of-type(2) « Aujourd'hui, rendez-vous jusqu'à 21 h » — 3.29:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/404` — section#debut > div.conteneur.ouv-texte > p.ouv-intro:nth-of-type(1) « Cette page n'existe pas, ou plus. Revenez au caban » — 2.64:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/404` — section#debut > div.conteneur.ouv-texte > p.ouv-intro:nth-of-type(1) « Cette page n'existe pas, ou plus. Revenez au caban » — 4.42:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(1366×768 normal)_

### accessibilité (axe) : color-contrast (1)

- **accessibilité (axe) : color-contrast** — `/404` — .bouton--clair — Elements must meet minimum color contrast ratio thresholds _(390×844 normal)_

## À regarder

### section sans visuel (1)

- **section sans visuel** — `/contact` — section#debut « Un appel, et c'est réglé. TÉLÉPHONE 078 403 47 70  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal, 844×390 sansJs, 844×390 sansWebgl)_

## Non lancé

Tout a été lancé.


## Repères

- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /pieds-beaute : aucune section épinglée ou plein écran.
- Tient dans l'écran /sandra-cabanon : aucune section épinglée ou plein écran.
- Tient dans l'écran /soins : aucune section épinglée ou plein écran.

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
