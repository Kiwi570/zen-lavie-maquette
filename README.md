# Zen la vie — maquette v2

Maquette de démonstration du futur site de **Zen la vie** (Sandra Cedraschi, espace bien-être à Font, Estavayer-le-Lac).
Adresse : https://zen-lavie-maquette.vercel.app · site actuel : https://www.zen-lavie.com

Direction « Sous les arbres » : lin, vert forêt du logo, terre cuite ; Castoro et Albert Sans ; ombres de feuillage vivantes,
boussole à tourner qui propose un soin, tiroir Rendez-vous, carte forfait à tamponner, gouttes de l'Aromatouch, 32 points de l'Access Bars, empreintes de pas, rive du lac ; voile de transition en vague.

Pages : accueil, Les soins, Pieds & beauté, Sandra & le cabanon, Contact, 404.

## Fiche pour le client : ce qu'il faut fournir

À compléter avant la mise en ligne définitive :
- Mentions légales (éditeur, responsable, numéro IDE ou équivalent) : à compléter.
- Politique de confidentialité (nLPD suisse), liée depuis le formulaire : à compléter.
- Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse vérifiée le 1er décembre 2026).
- Assurances professionnelles, éventuelles reconnaissances (ASCA, RME…) : aucune n'est citée sur le site actuel, rien n'est affiché.
- Crédits : les images marquées « Illustration générée » ont été créées par IA (Grok). Garder la mention sur le site final.

- **Images en attente** : 7 illustrations Grok v2 (`recu/grok/*-v2.jpg`, consignes dans `plan-images.json`) ; tant qu'elles manquent, `produire.mjs` signale 7 sources introuvables et les images v1 restent en place.

Informations retirées ou remplacées faute de source :
- **Massage 5 Continents** (Les soins) : aucune description sur le site actuel ; phrase d'attente « Sandra vous le présente volontiers au téléphone ».
- **Aromatouch** (Les soins) : le contenu de chaque étape n'est pas décrit ; seules « 4 étapes, 2 huiles par étape » sont affichées.
- **Horaires** (Contact, statut du jour) : jeudi et vendredi lus comme « fermé le matin » (site actuel ambigu) ; samedi « un sur deux » sans dire lesquels, donc sans statut ; vacances et fermetures annuelles inconnues. Jours fériés du canton de Fribourg pris en compte.
- **Abonnement** : remplacé par le forfait à la carte (règles de la carte des forfaits). Aucun autre abonnement n'est affiché.
- **Événements** (vide-grenier du cœur, ateliers dôTERRA) : aucune date fournie, rien n'est affiché sauf « ateliers sur demande ».
- **Blog** : 4 articles de 2021-2022 non repris (v2 possible).
- Témoignages et avis : aucun sur le site actuel, aucun affiché.

## Incohérences relevées sur le site actuel
- Jeudi « fermé 14h00-21h00 », vendredi « fermé 18h30-21h00 » : à clarifier.
- Lifting facial énergétique : 75 min (page Access) ou 1 h (tarifs) ; la maquette affiche 1 h (tarifs).
- Mimétismes biomimétiques : 60 min (page Access) ou environ 30 min (tarifs) ; la maquette affiche environ 30 min (tarifs).
- Deux identifiants différents pour la boutique Forever.
- Page MTVSS : témoignages de guérison (fibromes, cancer). Ce sont des allégations thérapeutiques que la publicité ne peut pas faire : **non reprises**.

## À retirer ou remplacer à la mise en ligne définitive
- `noindex` dans chaque page et `X-Robots-Tag` dans `vercel.json`.
- Le formulaire simulé de la page Contact (à brancher sur un vrai envoi, ou à remplacer par la réservation HealthAdvisor seule).
- Le calcul du forfait est indicatif : à confirmer par Sandra.
- Les mentions « à compléter » du pied de page et du formulaire.
- À garder : la mention « Illustration générée » sur chaque image créée par IA.

## Fonctionnement
- Textes : `donnees/textes/fr.json` ; soins et prix : `donnees/soins.json`, `donnees/pieds.json` ; horaires : `donnees/horaires.json`.
- Pages : `source/pages/*.mjs`, générées par `node outils/generer.mjs` (ne jamais modifier les `.html` à la main).
- Images : `plan-images.json` et le pipeline de la bibliothèque (`produire.mjs`).
- Audit : `node _audit/audit.mjs` (rapport dans `_audit/rapport/rapport.md`).
