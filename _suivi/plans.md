# Plans — Zen la vie, direction A « Sous les arbres » (v1)

Palette : lin #F4EFE6 (fond dominant) · forêt #22352B (2e fond : cabanon, bande d'offre, appel final, pied) · terre cuite #A9492C (boutons, mot du titre sur lin) · abricot #E3A27A (mot sur forêt) · texte #1F2A22 · sable #E9E1D3 (cartes seulement) · vert feuille #6CB460 (détails du logo, jamais en texte).
Typographies : Castoro (titres, un mot en italique) · Albert Sans (texte 17 px, 16 px sur téléphone).
Voile : vague, couleur forêt, logo clair au centre. Intro : panneau forêt.

## Plan du site (v1)
- Accueil `/` — 9 écrans.
- Les soins `/soins` — massages, Access, forfait à composer, infos pratiques.
- Pieds & beauté `/pieds-beaute` — pédicure, épilation Elle / Lui.
- Sandra & le cabanon `/sandra-cabanon` — parcours, le lieu, ailleurs, huiles.
- Contact `/contact` — téléphone, horaires, réserver, formulaire simulé, accès.
- 404.
Non repris en v1 : Abonnement (intégré au forfait), Offre promotionnelle (intégrée au parrainage), dôTERRA et Aloe Vera (résumés dans Sandra & le cabanon), Liens, Évènements (vide), Blog (4 articles 2021-2022).

## Ouvertures (une composition par page)
- Accueil : photo plein cadre (Grok, table de massage, lumière de feuillage), titre à gauche sur dégradé forêt, ombres de feuillage vivantes.
- Les soins : écran scindé, titre et « dès 50.- » en très grand à gauche, flacons d'ambre à droite, une goutte qui tombe.
- Pieds & beauté : grand titre centré, puis bandeau panoramique (bassin) que des empreintes de pas traversent.
- Sandra & le cabanon : nom en typographie géante, portrait rond au milieu (objet d'ouverture).
- Contact : le numéro de téléphone en très grand, statut du jour dessous.

## Plan d'animation
Intro (2,2 s) : 0 s panneau forêt, ombres de feuilles qui bougent ; 0,5 s logo clair au centre ; 1 s les deux masses de feuillage s'écartent ; 1,5 s le logo glisse vers l'objet d'ouverture, le panneau s'ouvre en cercle ; 2 s titre en lignes, boutons, info du jour.
Effets propres (data-effet) :
- `feuillage` : ombres de feuilles (PNG flou rendu une fois) qui ondulent sur l'ouverture, le cabanon et l'appel final.
- `rose-des-vents` : rose dessinée en SVG qui se trace puis tourne au défilement, l'aiguille se pose au nord.
- `gouttes` : Aromatouch, 4 étapes × 2 gouttes qui tombent le long d'une ligne (colonne) au défilement.
- `trente-deux` : Access Bars, 32 points qui s'allument sur une silhouette de tête.
- `empreintes` : pas qui traversent le bandeau et la section pédicure.
- `rive` : la rive du lac qui se trace sur la carte d'accès, épingle sur Font.
Bibliothèque : lignes, mots, cascade, rideau, parallaxe, zoom, trace, vitesse, magnétique, incline.

### Accueil, section par section
1. Ouverture — feuillage, titre en lignes, zoom lent de la photo.
2. Trois façons de se faire du bien (3 grandes cartes photo, prix « dès ») — cascade, parallaxe dans les cartes, vitesse.
3. Le cabanon (fond forêt + photo du lac, vraies photos en vignettes) — feuillage, citation en mots, ligne du lac qui se trace.
4. Rose des Vents (le massage signature, prix) — rose-des-vents, rideau sur la photo.
5. Tous les soins et leurs prix (lignes de tarif, AVS/AI/étudiant) — cascade des lignes, titre en lignes.
6. Bande d'offre forêt : forfait (−10.- par soin dès 5 séances) et parrainage (−50 %) — compteur, mots.
7. Pieds & beauté (vraie photo + prix) — empreintes, zoom.
8. Sandra (portrait, parcours, devise) — rideau, lignes.
9. Appel final : horaires du jour, réserver, appeler — feuillage sur fond de hêtres, boutons magnétiques.
