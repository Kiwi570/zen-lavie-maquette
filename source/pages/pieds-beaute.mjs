/* Pieds & beauté : grand titre centré puis bandeau panoramique traversé par des empreintes,
   pédicure (tarifs et vraies photos), épilation à la cire orientale (ingrédients, onglets Elle / Lui). */
import { html } from '../../outils/gabarit.mjs';
import { prix, appelFinal } from '../gabarits/blocs.mjs';
import { empreintes } from './accueil.mjs';

export const page = { cle: 'pieds-beaute', fichier: 'pieds-beaute', imagePartage: 'grok/pieds-bandeau-1280.webp' };

const liste = (items) => html`<ul class="liste-prix">${items.map((x) => html`<li><span>${x.nom}${x.duree ? html`<span class="lp-duree">${x.duree}</span>` : ''}</span><span data-prix>${prix(x.prix)}</span></li>`)}</ul>`;

export default (c) => {
  const p = c.donnees.pieds;
  return html`
<section class="ouv ouv-bandeau" id="debut">
  <div class="conteneur ouv-bandeau-tete">
    <p class="surtitre" data-anime="gsap" data-ouv-suite>${c.t('piedsPage.tete.sur')}</p>
    <h1 class="ouv-titre ouv-titre--sombre" data-anime="gsap">
      <span class="ligne"><span class="ligne-in">${c.t('piedsPage.tete.titre')}</span></span>
      <span class="ligne"><span class="ligne-in"><em>${c.t('piedsPage.tete.titreMot')}</em></span></span>
    </h1>
    <p class="ouv-intro ouv-intro--sombre masque-ecran-bas" data-anime="gsap" data-ouv-suite>${c.t('piedsPage.tete.texte')}</p>
    <p class="ouv-actions" data-anime="gsap" data-ouv-suite>
      ${c.lien('contact', { ancre: 'rendez-vous', params: 'soin=pedicure', classe: 'bouton', texte: c.t('piedsPage.tete.reserver'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <span class="pastille-prix" data-info-cle>${c.t('accueil.pieds.p1')} · <strong data-prix>${prix(60)}</strong></span>
    </p>
  </div>
  <div class="bandeau" data-iris-centre>
    ${c.media({ nom: 'grok/pieds-bandeau', alt: c.s('piedsPage.tete.alt'), cadrage: '50% 60%', priorite: true, classe: 'bandeau-media', sizes: '100vw', attrs: 'data-fx="zoom" data-fx-force="10"' })}
  </div>
</section>

<section class="pedicure conteneur" id="pedicure">
  <div class="pedicure-grille">
    <div>
      <p class="surtitre" data-anime>${c.t('piedsPage.pedicure.sur')}</p>
      <h2 data-anime="lignes">${c.t('piedsPage.pedicure.titre')} <em>${c.t('piedsPage.pedicure.titreMot')}</em></h2>
      <p data-anime>${c.t('piedsPage.pedicure.texte')}</p>
      <div data-anime>${liste(p.pedicure)}</div>
      <p class="options-titre" data-anime>${c.t('piedsPage.pedicure.options')}</p>
      <ul class="puces" data-anime="cascade">${p.options.map((o) => html`<li>${o.nom} <strong data-prix>${prix(o.prix)}</strong></li>`)}</ul>
      <p class="texte-doux" data-anime>${c.t('piedsPage.pedicure.domicile')}</p>
    </div>
    <div class="pedicure-photos">
      ${c.media({ nom: 'pied-vernis', alt: c.s('piedsPage.pedicure.legendeVrai'), cadrage: '40% 50%', classe: 'pp-1', sizes: '(max-width: 760px) 90vw, 36vw', legende: c.t('piedsPage.pedicure.legendeVrai'), attrs: 'data-anime="rideau"' })}
      ${c.media({ nom: 'salle-pedicure', alt: c.s('piedsPage.pedicure.legendeSalle'), cadrage: '45% 55%', classe: 'pp-2', sizes: '(max-width: 760px) 60vw, 22vw', legende: c.t('piedsPage.pedicure.legendeSalle'), attrs: 'data-fx="vitesse" data-fx-force="2"' })}
    </div>
  </div>
  ${empreintes('empreintes empreintes--page')}
</section>

<section class="epilation" id="epilation">
  <div class="conteneur epil-grille">
    <div class="epil-visuel">
      ${c.media({ nom: 'grok/epilation', alt: c.s('piedsPage.epilation.alt'), cadrage: '50% 60%', classe: 'epil-media', sizes: '(max-width: 760px) 90vw, 42vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
      <ul class="ingredients" data-anime="cascade">
        <li><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M12 30 24 12l12 18z M14 30h20v6H14z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>${c.t('piedsPage.epilation.sucre')}</li>
        <li><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="14" fill="none" stroke="currentColor" stroke-width="2"/><path d="M24 10v28 M10 24h28 M14 14l20 20 M34 14 14 34" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>${c.t('piedsPage.epilation.citron')}</li>
        <li><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 8c0 0-12 15-12 23a12 12 0 0 0 24 0c0-8-12-23-12-23z" fill="none" stroke="currentColor" stroke-width="2"/></svg>${c.t('piedsPage.epilation.eau')}</li>
      </ul>
    </div>
    <div>
      <p class="surtitre" data-anime>${c.t('piedsPage.epilation.sur')}</p>
      <h2 data-anime="lignes">${c.t('piedsPage.epilation.titre')} <em>${c.t('piedsPage.epilation.titreMot')}</em></h2>
      <p data-anime>${c.t('piedsPage.epilation.texte')}</p>
      <div class="onglets" data-onglets data-anime>
        <div class="onglets-liste" role="tablist" aria-label="${c.s('piedsPage.epilation.onglets')}">
          <button type="button" role="tab" id="onglet-elle" aria-controls="panneau-elle" aria-selected="true">${c.t('piedsPage.epilation.elle')}</button>
          <button type="button" role="tab" id="onglet-lui" aria-controls="panneau-lui" aria-selected="false" tabindex="-1">${c.t('piedsPage.epilation.lui')}</button>
        </div>
        <div role="tabpanel" id="panneau-elle" aria-labelledby="onglet-elle">${liste(p.elle)}</div>
        <div role="tabpanel" id="panneau-lui" aria-labelledby="onglet-lui">${liste(p.lui)}</div>
      </div>
      <p class="texte-doux" data-anime>${c.t('piedsPage.epilation.supplement')} ${c.t('piedsPage.epilation.variation')} ${c.t('piedsPage.epilation.respect')}</p>
      <p data-anime>${c.lien('contact', { ancre: 'rendez-vous', params: 'soin=epilation', classe: 'bouton', texte: c.t('piedsPage.tete.reserver'), attrs: 'data-survol="magnetique"' })}</p>
    </div>
  </div>
</section>

${appelFinal(c, { id: 'rendez-vous-pieds' })}
`;
};
