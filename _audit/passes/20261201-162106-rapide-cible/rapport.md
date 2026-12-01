# Rapport d’audit

Projet : `zen-lavie-maquette` · 01/12/2026 17:38:15 · 17 min · 6 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /,/soins,/pieds-beaute,/sandra-cabanon,/contact,/404

## Résumé

- Statut : **38 échec(s)**
- Passe : `20261201-162106-rapide-cible` · version ?v=1
- Échecs : **38**
- À regarder : **31**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (36), films d’ouverture (10), films de transition (10), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (5), parcours du projet (1), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (6), souris immobile (5), vitesse (5), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✗ absent | aucun data-grille="manipuler" sur l’accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 5 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en vague |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### image de partage (5)

- **image de partage** — `contact.html` — fichier introuvable : /assets/partage/contact-fr.jpg
- **image de partage** — `index.html` — fichier introuvable : /assets/partage/accueil-fr.jpg
- **image de partage** — `pieds-beaute.html` — fichier introuvable : /assets/partage/pieds-beaute-fr.jpg
- **image de partage** — `sandra-cabanon.html` — fichier introuvable : /assets/partage/sandra-cabanon-fr.jpg
- **image de partage** — `soins.html` — fichier introuvable : /assets/partage/soins-fr.jpg

### photo faible affichée en grand (2)

- **photo faible affichée en grand** — `/` — section#sandra > figure.media.sandra-media > picture > img « Sandra Cedraschi, praticienne de Zen la vie, souri » — portrait-sandra (3/5, faible, 32 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/` — section#sandra > figure.media.sandra-media > picture > img « Sandra Cedraschi, praticienne de Zen la vie, souri » — portrait-sandra (3/5, faible, 49 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_

### zone tactile sous 44 px (15)

- **zone tactile sous 44 px** — `/` — section#tarifs > ul.tarifs-liste.fx-fini > li.tarif:nth-of-type(1) > a.t-nom « Massage Rose des Vents » — 358 × 33 px _(390×844 normal, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/` — section#tarifs > ul.tarifs-liste.fx-fini > li.tarif:nth-of-type(2) > a.t-nom « Massage 5 Continents » — 358 × 33 px _(390×844 normal, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/` — section#tarifs > ul.tarifs-liste.fx-fini > li.tarif:nth-of-type(3) > a.t-nom « Aromatouch » — 358 × 33 px _(390×844 normal, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/` — section#tarifs > ul.tarifs-liste.fx-fini > li.tarif:nth-of-type(4) > a.t-nom « Access Bars » — 358 × 33 px _(390×844 normal, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/` — section#tarifs > ul.tarifs-liste.fx-fini > li.tarif:nth-of-type(5) > a.t-nom « MTVSS » — 358 × 33 px _(390×844 normal, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/` — section#tarifs > ul.tarifs-liste.fx-fini > li.tarif:nth-of-type(6) > a.t-nom « Mimétismes biomimétiques » — 358 × 33 px _(390×844 normal, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/` — section#tarifs > ul.tarifs-liste.fx-fini > li.tarif:nth-of-type(7) > a.t-nom « Lifting facial énergétique » — 358 × 33 px _(390×844 normal, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/` — section#tarifs > ul.tarifs-liste > li.tarif:nth-of-type(1) > a.t-nom « Massage Rose des Vents » — 358 × 33 px _(390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — section#tarifs > ul.tarifs-liste > li.tarif:nth-of-type(2) > a.t-nom « Massage 5 Continents » — 358 × 33 px _(390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — section#tarifs > ul.tarifs-liste > li.tarif:nth-of-type(3) > a.t-nom « Aromatouch » — 358 × 33 px _(390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — section#tarifs > ul.tarifs-liste > li.tarif:nth-of-type(4) > a.t-nom « Access Bars » — 358 × 33 px _(390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — section#tarifs > ul.tarifs-liste > li.tarif:nth-of-type(5) > a.t-nom « MTVSS » — 358 × 33 px _(390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — section#tarifs > ul.tarifs-liste > li.tarif:nth-of-type(6) > a.t-nom « Mimétismes biomimétiques » — 358 × 33 px _(390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — section#tarifs > ul.tarifs-liste > li.tarif:nth-of-type(7) > a.t-nom « Lifting facial énergétique » — 358 × 33 px _(390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/contact` — div.conteneur.ouv-numero-grille:nth-of-type(2) > div.ouv-numero-contenu > p.numero-bloc:nth-of-type(2) > a.numero-geant « 078 403 47 70 » — 248 × 42 px _(320×568 sansJs)_

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.conteneur.ouv-texte:nth-of-type(2) > div.ouv-bas > p.statut.statut--clair:nth-of-type(2) « Lundi à mercredi : 8 h – 12 h et 14 h – 21 h » _(320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/sandra-cabanon` — div.conteneur.ouv-nom-grille > div.ouv-nom-texte:nth-of-type(1) > div.ouv-bas > p.statut:nth-of-type(2) « Lundi à mercredi : 8 h – 12 h et 14 h – 21 h » _(320×568 sansJs)_

### contraste insuffisant (4)

- **contraste insuffisant** — `/contact` — section#rendez-vous > div.conteneur.rdv-grille > div.rdv-gauche > p.surtitre:nth-of-type(1) « RENDEZ-VOUS » — 4.40:1 (minimum 4.5:1) _(390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, 390×844 sansWebgl, 320×568 sansJs)_
- **contraste insuffisant** — `/pieds-beaute` — div.conteneur.ouv-bandeau-tete:nth-of-type(1) > p.ouv-actions:nth-of-type(3) > span.pastille-prix > strong « 60.– » — 4.40:1 (minimum 4.5:1) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/pieds-beaute` — section#epilation > div.conteneur.epil-grille > div:nth-of-type(2) > p.surtitre:nth-of-type(1) « ÉPILATION » — 4.40:1 (minimum 4.5:1) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/soins` — section#aromatouch > div.conteneur.aroma-grille > div.soin-texte:nth-of-type(1) > p.surtitre:nth-of-type(1) « AROMATOUCH » — 4.40:1 (minimum 4.5:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### accessibilité (axe) : color-contrast (3)

- **accessibilité (axe) : color-contrast** — `/contact` — .rdv-gauche > .surtitre.vu[data-anime=""] — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_
- **accessibilité (axe) : color-contrast** — `/pieds-beaute` — .pastille-prix > strong ; div:nth-child(2) > .surtitre.vu[data-anime=""] — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_
- **accessibilité (axe) : color-contrast** — `/soins` — .soin-texte > .surtitre.vu[data-anime=""] — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_

### débordement horizontal (1)

- **débordement horizontal** — `/sandra-cabanon` — section#debut > div.conteneur.ouv-nom-grille > div.ouv-portrait-cadre:nth-of-type(2) > svg.ouv-portrait-anneau — page large de 1397 px pour un écran de 1366 px _(1366×768 normal)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/sandra-cabanon` — div.ouv-nom-texte:nth-of-type(1) > div.ouv-bas > p.ouv-actions:nth-of-type(1) > a.bouton « Prendre rendez-vous » _(320×568 sansJs)_

### lien profond (4)

- **lien profond** — `/ → /soins#rose-des-vents` — section cachée sous l'en-tête (58 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /soins#mtvss` — section cachée sous l'en-tête (17 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /soins#mimetismes` — section cachée sous l'en-tête (17 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /soins#lifting` — section cachée sous l'en-tête (17 px) _(1366×768 lien profond)_

### section sans effet au défilement (1)

- **section sans effet au défilement** — `/soins` — section#debut.ouv.ouv-scindee — aucun élément data-effet (bibliothèque : data-anime="lignes|mots|lettres|cascade|rideau", data-fx ; ou effet du projet marqué data-effet) _(1366×768 normal, 390×844 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### grille : objet d’ouverture hors du premier écran (2)

- **grille : objet d’ouverture hors du premier écran** — `/` — 0 × 0 px visibles : l’intro et le voile s’ouvrent depuis le centre de l’écran à cette taille _(390×844)_
- **grille : objet d’ouverture hors du premier écran** — `/contact` — 302 × 51 px visibles : l’intro et le voile s’ouvrent depuis le centre de l’écran à cette taille _(390×844)_

### texte de contenu sous 13 px (ordinateur) (15)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > figure.media.ouv-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.familles-grille.fx-fini:nth-of-type(2) > a.famille:nth-of-type(1) > figure.media.famille-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.familles-grille.fx-fini:nth-of-type(2) > a.famille:nth-of-type(2) > figure.media.famille-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.familles-grille.fx-fini:nth-of-type(2) > a.famille:nth-of-type(3) > figure.media.famille-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#cabanon > figure.media.cabanon-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#rose-des-vents > div.rose-visuel:nth-of-type(1) > figure.media.rose-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#rendez-vous-fin > figure.media.appel-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.ouv-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#debut > div.conteneur.ouv-numero-grille:nth-of-type(2) > figure.media.ouv-numero-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/pieds-beaute` — section#debut > div.bandeau:nth-of-type(2) > figure.media.bandeau-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/pieds-beaute` — div.conteneur.epil-grille > div.epil-visuel:nth-of-type(1) > figure.media.epil-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/sandra-cabanon` — div.huiles-grille.fx-fini:nth-of-type(2) > article.huile-carte:nth-of-type(1) > figure.media.huile-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/soins` — section#debut > div.ouv-scindee-visuel:nth-of-type(2) > figure.media.ouv-scindee-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/soins` — article#rose-des-vents > div.rose-visuel:nth-of-type(1) > figure.media.rose-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/soins` — article#cinq-continents > figure.media.soin-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### section sans visuel (7)

- **section sans visuel** — `/` — section#tarifs « LES PRIX Tous les soins, en un coup d'œil. SOIN DU » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 844×390 normal)_
- **section sans visuel** — `/` — section#tarifs « LES PRIX Tous les soins, en un coup d'œil. Massage » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/contact` — section#debut « Un appel, et c'est réglé. TÉLÉPHONE 078 403 47 70  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal)_
- **section sans visuel** — `/sandra-cabanon` — section#parcours « SON PARCOURS Des huiles essentielles à son cabanon » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/sandra-cabanon` — section#ailleurs « ET AUSSI Sandra vous retrouve ailleurs. EMS L'Arbr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/soins` — section#forfait « FORFAIT À LA CARTE Composez votre forfait. Dès 5 s » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/soins` — section#pratique « BON À SAVOIR Avant de venir. Paiement En espèces o » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### retour avant : changement brusque (2)

- **retour avant : changement brusque** — `/soins` — à 68 ms (différence 51 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_
- **retour avant : changement brusque** — `/soins` — à 57 ms (différence 46 %) (films/retour-avant-390.png) _(390×844 retour avant)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 4 étape(s) notée(s), 25 min de travail pour 75 min de budget, 13 min d’attente de l’utilisateur.
- Audit rapide : étapes lourdes sur /, /contact, /pieds-beaute, /sandra-cabanon, /soins.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2766 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2786 ms depuis le premier octet
- Ouverture /pieds-beaute (1366×768) : 2683 ms depuis le premier octet
- film de l'ouverture /pieds-beaute 1366×768 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /sandra-cabanon (1366×768) : 2598 ms depuis le premier octet
- Ouverture /soins (1366×768) : 2736 ms depuis le premier octet
- film de l'ouverture /soins 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2750 ms depuis le premier octet
- Ouverture /contact (390×844) : 2774 ms depuis le premier octet
- Ouverture /pieds-beaute (390×844) : 2664 ms depuis le premier octet
- Ouverture /sandra-cabanon (390×844) : 2694 ms depuis le premier octet
- Ouverture /soins (390×844) : 2858 ms depuis le premier octet
- film de l'ouverture /soins 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 356 images d’intro, 11 de voile et 157 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /pieds-beaute : aucune section épinglée ou plein écran.
- Tient dans l'écran /sandra-cabanon : aucune section épinglée ou plein écran.
- Tient dans l'écran /soins : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 385, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 224, tâche la plus longue 0 ms
- Fluidité /pieds-beaute 1366×768 (molette) : 0 % d'images lentes sur 228, tâche la plus longue 0 ms
- Fluidité /sandra-cabanon 1366×768 (molette) : 0 % d'images lentes sur 284, tâche la plus longue 0 ms
- Fluidité /soins 1366×768 (molette) : 0 % d'images lentes sur 374, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1429, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1395, tâche la plus longue 0 ms
- Fluidité /pieds-beaute 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- Fluidité /sandra-cabanon 390×844 (doigt) : 0 % d'images lentes sur 1417, tâche la plus longue 0 ms
- Fluidité /soins 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Vitesse / : 0.35 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.36 s de calcul au chargement (téléphone ralenti).
- Vitesse /pieds-beaute : 0.31 s de calcul au chargement (téléphone ralenti).
- Vitesse /sandra-cabanon : 0.29 s de calcul au chargement (téléphone ralenti).
- Vitesse /soins : 0.39 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures,parcours,mouvement
```
