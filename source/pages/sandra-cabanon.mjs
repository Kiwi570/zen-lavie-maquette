/* Sandra & le cabanon : nom en typographie géante et portrait rond (objet d'ouverture), parcours,
   le cabanon en vraies photos, ailleurs, huiles et aloe, devise. */
import { html } from '../../outils/gabarit.mjs';
import { statut, feuillage, appelFinal } from '../gabarits/blocs.mjs';

export const page = { cle: 'sandra-cabanon', fichier: 'sandra-cabanon', imagePartage: 'portrait-sandra-800.webp' };

export default (c) => {
  const ct = c.site.contact;
  const etapes = [1, 2, 3, 4, 5, 6];
  return html`
<section class="ouv ouv-nom" id="debut">
  <div class="conteneur ouv-nom-grille">
    <div class="ouv-nom-texte">
      <p class="surtitre" data-anime="gsap" data-ouv-suite>${c.t('sandraPage.tete.sur')}</p>
      <h1 class="ouv-titre ouv-titre--geant" data-anime="gsap">
        <span class="ligne"><span class="ligne-in">${c.t('sandraPage.tete.prenom')}</span></span>
        <span class="ligne"><span class="ligne-in"><em>${c.t('sandraPage.tete.nom')}</em></span></span>
      </h1>
      <p class="ouv-intro ouv-intro--sombre masque-ecran-bas" data-anime="gsap" data-ouv-suite>${c.t('sandraPage.tete.texte')}</p>
      <div class="ouv-bas" data-anime="gsap" data-ouv-suite>
        <p class="ouv-actions">${c.lien('contact', { ancre: 'rendez-vous', classe: 'bouton', texte: c.t('sandraPage.tete.reserver'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
        ${statut(c)}
      </div>
    </div>
    <div class="ouv-portrait-cadre">
      <svg class="ouv-portrait-anneau" viewBox="0 0 200 200" aria-hidden="true" data-effet="anneau"><circle cx="100" cy="100" r="97" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2 5"/></svg>
      ${c.media({ nom: 'portrait-sandra', alt: c.s('sandraPage.tete.alt'), cadrage: '55% 38%', priorite: true, classe: 'ouv-portrait', sizes: '(max-width: 760px) 70vw, 34vw', attrs: 'data-iris-centre="disque"' })}
    </div>
  </div>
</section>

<section class="parcours conteneur" id="parcours">
  <div class="tete-section parcours-tete">
    <p class="surtitre" data-anime>${c.t('sandraPage.parcours.sur')}</p>
    <h2 data-anime="lignes">${c.t('sandraPage.parcours.titre')} <em>${c.t('sandraPage.parcours.titreMot')}</em></h2>
  </div>
  <div class="frise" data-visuel>
    <svg class="frise-trait" viewBox="0 0 4 600" preserveAspectRatio="none" aria-hidden="true" data-fx="trace"><path d="M2 0 V 600" stroke="currentColor" stroke-width="2" fill="none"/></svg>
    <ol class="frise-liste" data-anime="cascade">
      ${etapes.map((n) => html`<li><span class="frise-point" aria-hidden="true"></span><h3>${c.t(`sandraPage.parcours.e${n}t`)}</h3><p>${c.t(`sandraPage.parcours.e${n}`)}</p></li>`)}
    </ol>
  </div>
</section>

<section class="lieu" id="cabanon">
  ${feuillage('feuillage--lieu')}
  <div class="conteneur lieu-grille">
    <div class="lieu-texte">
      <p class="surtitre" data-anime>${c.t('sandraPage.cabanon.sur')}</p>
      <h2 data-anime="lignes">${c.t('sandraPage.cabanon.titre')} <em>${c.t('sandraPage.cabanon.titreMot')}</em></h2>
      <p data-anime>${c.t('sandraPage.cabanon.texte')}</p>
      <p data-anime>${c.t('accueil.cabanon.texte')}</p>
    </div>
    <div class="lieu-photos">
      ${c.media({ nom: 'cabanon-interieur', alt: c.s('sandraPage.cabanon.interieur'), cadrage: '50% 60%', classe: 'lp-1', sizes: '(max-width: 760px) 90vw, 30vw', legende: c.t('sandraPage.cabanon.interieur'), attrs: 'data-anime="rideau"' })}
      ${c.media({ nom: 'cabanon-exterieur', alt: c.s('sandraPage.cabanon.exterieur'), classe: 'lp-2', sizes: '(max-width: 760px) 45vw, 18vw', legende: c.t('sandraPage.cabanon.exterieur'), attrs: 'data-fx="vitesse" data-fx-force="2"' })}
      ${c.media({ nom: 'salle-pedicure', alt: c.s('sandraPage.cabanon.salle'), classe: 'lp-3', sizes: '(max-width: 760px) 45vw, 18vw', legende: c.t('sandraPage.cabanon.salle'), attrs: 'data-fx="vitesse" data-fx-force="3"' })}
    </div>
  </div>
</section>

<section class="ailleurs conteneur" id="ailleurs">
  <div class="tete-section">
    <p class="surtitre" data-anime>${c.t('sandraPage.ailleurs.sur')}</p>
    <h2 data-anime="lignes">${c.t('sandraPage.ailleurs.titre')} <em>${c.t('sandraPage.ailleurs.titreMot')}</em></h2>
  </div>
  <ul class="ailleurs-liste" data-anime="cascade">
    ${[1, 2, 3].map((n) => html`<li><svg viewBox="0 0 48 48" aria-hidden="true" data-visuel><path d="M24 44s14-12 14-24a14 14 0 0 0-28 0c0 12 14 24 14 24z M24 25a5 5 0 1 0 0-.1" fill="none" stroke="currentColor" stroke-width="2"/></svg><h3>${c.t(`sandraPage.ailleurs.a${n}t`)}</h3><p>${c.t(`sandraPage.ailleurs.a${n}`)}</p></li>`)}
  </ul>
</section>

<section class="huiles conteneur" id="huiles">
  <div class="tete-section">
    <p class="surtitre" data-anime>${c.t('sandraPage.huiles.sur')}</p>
    <h2 data-anime="lignes">${c.t('sandraPage.huiles.titre')} <em>${c.t('sandraPage.huiles.titreMot')}</em></h2>
  </div>
  <div class="huiles-grille" data-anime="cascade">
    <article class="huile-carte">
      ${c.media({ nom: 'grok/soins-ouverture', alt: c.s('soinsPage.tete.alt'), cadrage: '50% 62%', classe: 'huile-media', sizes: '(max-width: 760px) 90vw, 40vw' })}
      <h3>${c.t('sandraPage.huiles.doterra')}</h3>
      <p>${c.t('sandraPage.huiles.doterraTexte')}</p>
      <a class="lien-fleche" href="https://www.mydoterra.com/zenlavie/" target="_blank" rel="noopener">${c.t('sandraPage.huiles.doterraLien')}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a>
    </article>
    <article class="huile-carte">
      <div class="huile-media huile-dessin" data-visuel aria-hidden="true"><svg viewBox="0 0 200 160"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M100 150 C 96 110 70 60 40 30 C 70 46 96 90 104 150"/><path d="M104 150 C 104 100 110 50 128 14 C 122 56 116 100 110 150"/><path d="M110 150 C 120 112 146 80 176 64 C 150 90 128 118 118 150"/><path d="M96 150 C 86 120 58 104 26 96 C 56 112 80 128 90 150"/><path d="M60 150 H 150"/></g></svg></div>
      <h3>${c.t('sandraPage.huiles.forever')}</h3>
      <p>${c.t('sandraPage.huiles.foreverTexte')}</p>
      <a class="lien-fleche" href="https://410-000-089-713.fbo.foreverliving.com/che/fr-ch/home" target="_blank" rel="noopener">${c.t('sandraPage.huiles.foreverLien')}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a>
    </article>
  </div>
</section>

<section class="devise-bande" id="devise">
  <div class="devise-logo" data-fx="zoom" data-visuel aria-hidden="true"><img src="/assets/images/logo-marque-clair-320.webp" alt="" width="320" height="203" loading="lazy"></div>
  <blockquote class="conteneur devise-grande" data-anime="mots"><p>«&nbsp;${c.t('sandraPage.devise')}&nbsp;»</p></blockquote>
</section>

${appelFinal(c, { id: 'rendez-vous-sandra' })}
`;
};
