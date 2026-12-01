/* Page introuvable : le sentier qui s'arrête, portail ouvert. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="ouv ouv-404" id="debut">
  ${c.media({ nom: 'grok/404', alt: c.s('introuvable.alt'), cadrage: '60% 55%', priorite: true, classe: 'ouv-media', sizes: '100vw' })}
  <div class="conteneur ouv-texte" data-iris-centre>
    <h1 class="ouv-titre" data-anime="gsap"><span class="ligne"><span class="ligne-in">${c.t('introuvable.titre')}</span></span></h1>
    <p class="ouv-intro" data-anime="gsap" data-ouv-suite>${c.t('introuvable.texte')}</p>
    <p data-anime="gsap" data-ouv-suite>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}</p>
  </div>
</section>
`;
