/* Contact : le numéro en très grand sur fond forêt, horaires de la semaine en barres, réserver en ligne
   ou laisser un message (formulaire simulé, soin prérempli par ?soin=), accès sur une carte schématique du lac. */
import { html } from '../../outils/gabarit.mjs';
import { statut, feuillage } from '../gabarits/blocs.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'grok/contact-rive-1024.webp' };

const hm = (s) => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
const fmt = (s) => { const [h, m] = s.split(':').map(Number); return `${h} h${m ? ' ' + String(m).padStart(2, '0') : ''}`; };
const DEBUT = 7 * 60, FIN = 22 * 60;

export default (c) => {
  const ct = c.site.contact;
  const s = c.donnees.soins;
  const options = [...s.massages, ...s.energetiques].map((x) => [x.id, x.nom])
    .concat([['pedicure', 'Pédicure'], ['epilation', 'Épilation'], ['forfait', 'Forfait à la carte']]);
  const jours = [...c.donnees.horaires.jours.filter((j) => j.j !== 0), c.donnees.horaires.jours.find((j) => j.j === 0)];
  return html`
<section class="ouv ouv-numero" id="debut">
  ${feuillage('feuillage--numero')}
  <div class="conteneur ouv-numero-grille">
  <div class="ouv-numero-contenu">
    <p class="surtitre" data-anime="gsap" data-ouv-suite>${c.t('contactPage.tete.sur')}</p>
    <h1 class="ouv-titre" data-anime="gsap">
      <span class="ligne"><span class="ligne-in">${c.t('contactPage.tete.titre')}</span></span>
      <span class="ligne"><span class="ligne-in"><em>${c.t('contactPage.tete.titreMot')}</em></span></span>
    </h1>
    <p class="numero-bloc" data-anime="gsap" data-ouv-suite>
      <span class="numero-label">${c.t('contactPage.tete.telephoneLabel')}</span>
      <a class="numero-geant" href="tel:${ct.telephoneLien}" data-action-principale data-iris-centre aria-label="${c.s('contactPage.tete.appeler')} : ${ct.telephoneInternational}">${ct.telephone}</a>
    </p>
    <div class="ouv-bas" data-anime="gsap" data-ouv-suite>
      ${statut(c, 'statut--clair')}
      <a class="bouton bouton--clair" href="${ct.reservation}" target="_blank" rel="noopener">${c.t('commun.reserverEnLigne')}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a>
    </div>
    <p class="ouv-intro masque-ecran-bas" data-anime="gsap" data-ouv-suite>${c.t('contactPage.tete.texte')} <span class="sans-coupure">${ct.email}</span></p>
  </div>
  ${c.media({ nom: 'grok/contact-rive', alt: c.s('contactPage.acces.alt'), cadrage: '50% 60%', priorite: true, classe: 'ouv-numero-media', sizes: '(max-width: 760px) 100vw, 36vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
  </div>
</section>

<section class="horaires conteneur" id="horaires">
  <div class="tete-section">
    <p class="surtitre" data-anime>${c.t('contactPage.horaires.sur')}</p>
    <h2 data-anime="lignes">${c.t('contactPage.horaires.titre')} <em>${c.t('contactPage.horaires.titreMot')}</em></h2>
  </div>
  <div class="semaine" data-visuel>
    <div class="semaine-echelle" aria-hidden="true">${[8, 12, 14, 18, 21].map((h) => html`<span style="--x:${((h * 60 - DEBUT) / (FIN - DEBUT) * 100).toFixed(2)}%">${h} h</span>`)}</div>
    <ul class="semaine-liste" data-anime="cascade">
      ${jours.map((j) => html`<li class="jour" data-jour="${j.j}">
        <span class="jour-nom">${j.nom}<span class="jour-auj">${c.t('contactPage.horaires.aujourdhui')}</span></span>
        <span class="jour-barre" aria-hidden="true">${j.plages.map(([a, b]) => html`<i class="${j.incertain ? 'incertain' : ''}" style="--a:${((hm(a) - DEBUT) / (FIN - DEBUT) * 100).toFixed(2)}%;--l:${((hm(b) - hm(a)) / (FIN - DEBUT) * 100).toFixed(2)}%"></i>`)}</span>
        <span class="jour-heures">${j.plages.length ? j.plages.map(([a, b]) => `${fmt(a)} – ${fmt(b)}`).join(' · ') : 'Fermé'}${j.note ? html`<span class="jour-note">${j.note}</span>` : ''}</span>
      </li>`)}
    </ul>
  </div>
  <p class="texte-doux" data-anime>${c.t('contactPage.horaires.note')}</p>
</section>

<section class="rdv" id="rendez-vous">
  <div class="conteneur rdv-grille">
    <div class="rdv-gauche">
      <p class="surtitre" data-anime>${c.t('contactPage.rdv.sur')}</p>
      <h2 data-anime="lignes">${c.t('contactPage.rdv.titre')} <em>${c.t('contactPage.rdv.titreMot')}</em></h2>
      <p data-anime>${c.t('contactPage.rdv.enLigne')}</p>
      <p class="rdv-actions" data-anime>
        <a class="bouton" href="${ct.reservation}" target="_blank" rel="noopener" data-survol="magnetique">${c.t('commun.reserverEnLigne')}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a>
        <a class="bouton bouton--contour" href="tel:${ct.telephoneLien}">${c.t('commun.appeler')} ${ct.telephone}</a>
      </p>
      <p class="texte-doux" data-anime>${c.t('commun.paiement')}.</p>
      <svg class="rdv-dessin" viewBox="0 0 300 160" aria-hidden="true" data-visuel data-fx="trace"><path d="M10 150 C 60 120 90 60 150 50 S 250 80 290 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M150 50 C 130 30 132 12 150 4 C 168 12 170 30 150 50 Z M210 58 C 214 36 230 26 248 30 C 246 48 232 60 210 58 Z M90 92 C 72 80 66 62 76 48 C 92 56 98 74 90 92 Z" fill="none" stroke="currentColor" stroke-width="2"/></svg>
    </div>
    <form class="formulaire" data-formulaire data-anime>
      <h3>${c.t('contactPage.rdv.formulaireTitre')}</h3>
      <div class="champ"><label for="f-nom">${c.t('contactPage.rdv.nom')}</label><input id="f-nom" name="nom" autocomplete="name" required></div>
      <div class="champ-duo">
        <div class="champ"><label for="f-tel">${c.t('contactPage.rdv.telephone')}</label><input id="f-tel" name="telephone" type="tel" autocomplete="tel" required></div>
        <div class="champ"><label for="f-mail">${c.t('contactPage.rdv.email')}</label><input id="f-mail" name="email" type="email" autocomplete="email"></div>
      </div>
      <div class="champ"><label for="f-soin">${c.t('contactPage.rdv.soin')}</label>
        <select id="f-soin" name="soin"><option value="">${c.t('contactPage.rdv.soinIndifferent')}</option>${options.map(([v, n]) => html`<option value="${v}">${n}</option>`)}</select></div>
      <div class="champ"><label for="f-msg">${c.t('contactPage.rdv.message')}</label><textarea id="f-msg" name="message" rows="4"></textarea></div>
      <p class="mention-donnees">${c.t('contactPage.rdv.donnees')}</p>
      <button class="bouton" type="submit">${c.t('contactPage.rdv.envoyer')}</button>
      <p data-message-envoi data-texte="${c.s('contactPage.rdv.simule')}" hidden tabindex="-1"></p>
    </form>
  </div>
</section>

<section class="acces conteneur" id="acces">
  <div class="acces-grille">
    <div>
      <p class="surtitre" data-anime>${c.t('contactPage.acces.sur')}</p>
      <h2 data-anime="lignes">${c.t('contactPage.acces.titre')} <em>${c.t('contactPage.acces.titreMot')}</em></h2>
      <p class="acces-adresse" data-anime><strong>${c.t('contactPage.acces.adresse')}</strong><br>${ct.localite}</p>
      <p data-anime>${c.t('contactPage.acces.texte')}</p>
      <p data-anime><a class="lien-fleche" href="https://www.google.com/maps/search/?api=1&amp;query=Ch.%20du%20Visinant%2017%2C%201473%20Font" target="_blank" rel="noopener">${c.t('contactPage.acces.itineraire')}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a></p>
      
    </div>
    <figure class="carte-lac">
        <svg viewBox="0 0 520 340" role="img" aria-label="${c.s('contactPage.acces.carte')}" data-effet="rive">
          <path class="lac-eau" d="M20 250 C 150 180 330 90 500 20 L 512 70 C 470 110 330 210 240 255 C 160 295 100 320 60 322 C 30 320 14 290 20 250 Z"/>
          <path class="rive-trait" pathLength="1" d="M60 322 C 100 320 160 295 240 255 C 330 210 470 110 512 70"/>
          <path class="rive-trait rive-trait--nord" pathLength="1" d="M20 250 C 150 180 330 90 500 20"/>
          <text class="carte-lac-nom" x="250" y="196" transform="rotate(-27 250 196)" text-anchor="middle">${c.t('contactPage.acces.lac')}</text>
          <g class="ville"><circle cx="336" cy="226" r="6"/><text x="348" y="248">${c.t('contactPage.acces.estavayer')}</text></g>
          <g class="epingle"><path d="M258 230 C 258 214 270 204 282 204 C 294 204 306 214 306 230 C 306 246 282 268 282 268 C 282 268 258 246 258 230 Z"/><circle cx="282" cy="229" r="7" class="epingle-centre"/><text x="262" y="298" text-anchor="end">${c.t('contactPage.acces.font')}</text></g>
        </svg>
        <figcaption class="texte-doux">${c.t('contactPage.acces.schematique')}</figcaption>
      </figure>
  </div>
</section>
`;
};
