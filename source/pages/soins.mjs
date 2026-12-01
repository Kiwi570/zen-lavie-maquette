/* Les soins : ouverture scindée (titre, « dès 50 CHF » en grand, flacons d'ambre et goutte qui tombe),
   massages, Aromatouch (gouttes), soins énergétiques (32 points), forfait à composer, bon à savoir. */
import { html } from '../../outils/gabarit.mjs';
import { prix, statut, appelFinal } from '../gabarits/blocs.mjs';
import { roseSvg } from './accueil.mjs';

export const page = { cle: 'soins', fichier: 'soins', imagePartage: 'grok/soins-ouverture-1024.webp' };

const fiche = (c, x) => html`<dl class="fiche-prix">
  <div><dt>${c.t('accueil.tarifs.colDuree')}</dt><dd>${x.duree}</dd></div>
  <div><dt>${c.t('accueil.tarifs.colPrix')}</dt><dd data-prix>${prix(x.prix)}</dd></div>
  <div><dt>${c.t('commun.reduit')}</dt><dd data-prix>${prix(x.reduit)}</dd></div>
</dl>`;
const reserver = (c, x) => c.lien('contact', { ancre: 'rendez-vous', params: `soin=${x.id}`, classe: 'lien-fleche', texte: c.t('soinsPage.tete.reserver') });

/* Tête de profil (Access Bars) avec 32 points répartis sur le crâne. */
function tete32() {
  const pts = [];
  const cx = 150, cy = 150;
  for (let i = 0; i < 32; i++) {
    const rang = i < 12 ? 0 : i < 22 ? 1 : i < 28 ? 2 : 3;
    const n = [12, 10, 6, 4][rang], k = i - [0, 12, 22, 28][rang];
    const r = [96, 74, 50, 26][rang];
    const a = (-200 + (k + 0.5) * (220 / n)) * Math.PI / 180;
    pts.push(`<circle class="point" cx="${(cx + Math.cos(a) * r).toFixed(1)}" cy="${(cy + Math.sin(a) * r * 0.92).toFixed(1)}" r="5"/>`);
  }
  return pts.join('');
}

export default (c) => {
  const s = c.donnees.soins;
  const [rose, cinq, aroma] = s.massages;
  const [bars, ...autres] = s.energetiques;
  const lignesForfait = [...s.massages, ...s.energetiques, s.forfaitPieds];
  return html`
<section class="ouv ouv-scindee" id="debut">
  <div class="ouv-scindee-texte">
    <p class="surtitre" data-anime="gsap" data-ouv-suite>${c.t('soinsPage.tete.sur')}</p>
    <h1 class="ouv-titre ouv-titre--sombre" data-anime="gsap">
      <span class="ligne"><span class="ligne-in">${c.t('soinsPage.tete.titre')}</span></span>
      <span class="ligne"><span class="ligne-in"><em>${c.t('soinsPage.tete.titreMot')}</em></span></span>
    </h1>
    <p class="ouv-prix" data-anime="gsap" data-ouv-suite data-info-cle><span class="ouv-prix-des">${c.t('soinsPage.tete.des')}</span> <strong data-prix>${c.t('soinsPage.tete.montant')}</strong> <span class="ouv-prix-unite">${c.t('soinsPage.tete.unite')}</span></p>
    <p class="ouv-intro ouv-intro--sombre masque-ecran-bas" data-anime="gsap" data-ouv-suite>${c.t('soinsPage.tete.texte')}</p>
    <p class="ouv-actions" data-anime="gsap" data-ouv-suite>
      ${c.lien('contact', { ancre: 'rendez-vous', classe: 'bouton', texte: c.t('soinsPage.tete.reserver'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <a class="bouton bouton--contour" href="#forfait" data-sans-transition>${c.t('soinsPage.tete.forfait')}</a>
    </p>
  </div>
  <div class="ouv-scindee-visuel" data-iris-centre>
    ${c.media({ nom: 'grok/soins-ouverture', alt: c.s('soinsPage.tete.alt'), cadrage: '55% 60%', priorite: true, classe: 'ouv-scindee-media', sizes: '(max-width: 760px) 100vw, 46vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
    <svg class="ouv-goutte" viewBox="0 0 40 56" aria-hidden="true"><path d="M20 2 C 20 2 3 26 3 37 A 17 17 0 0 0 37 37 C 37 26 20 2 20 2 Z"/><path d="M11 38 A 9 9 0 0 0 19 46" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="2.4" stroke-linecap="round"/></svg>
    <span class="ouv-onde" aria-hidden="true"></span>
  </div>
</section>

<nav class="sommaire-soins conteneur" aria-label="${c.s('commun.sommaire')}" data-sommaire>
  <ul>
    <li><a href="#massages" data-sans-transition>${c.t('soinsPage.sommaire.massages')}</a></li>
    <li><a href="#energetique" data-sans-transition>${c.t('soinsPage.sommaire.energetique')}</a></li>
    <li><a href="#forfait" data-sans-transition>${c.t('soinsPage.sommaire.forfait')}</a></li>
    <li><a href="#pratique" data-sans-transition>${c.t('soinsPage.sommaire.pratique')}</a></li>
  </ul>
</nav>

<section class="massages conteneur" id="massages">
  <div class="tete-section">
    <p class="surtitre" data-anime>${c.t('soinsPage.massages.sur')}</p>
    <h2 data-anime="lignes">${c.t('soinsPage.massages.titre')} <em>${c.t('soinsPage.massages.titreMot')}</em></h2>
  </div>
  <article class="soin-grand" id="${rose.id}">
    <div class="rose-visuel">
      ${c.media({ nom: 'grok/rose-des-vents', alt: c.s('accueil.rose.alt'), classe: 'rose-media', sizes: '(max-width: 760px) 90vw, 40vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
      ${roseSvg(c)}
    </div>
    <div class="soin-texte">
      <h3 data-anime="lignes">${rose.nom}</h3>
      <p data-anime>${rose.texte}</p>
      <p data-anime class="texte-doux">${c.t('accueil.rose.texte2')}</p>
      <div data-anime>${fiche(c, rose)}${reserver(c, rose)}</div>
    </div>
  </article>
  <article class="soin-grand soin-grand--inverse" id="${cinq.id}">
    ${c.media({ nom: 'grok/carte-massages', alt: '', cadrage: '50% 60%', classe: 'soin-media', sizes: '(max-width: 760px) 90vw, 40vw', attrs: 'data-anime="rideau"' })}
    <div class="soin-texte">
      <h3 data-anime="lignes">${cinq.nom}</h3>
      <p data-anime>${cinq.texte}</p>
      <div data-anime>${fiche(c, cinq)}${reserver(c, cinq)}</div>
    </div>
  </article>
</section>

<section class="aromatouch" id="${aroma.id}">
  <div class="conteneur aroma-grille">
    <div class="soin-texte">
      <p class="surtitre" data-anime>${c.t('soinsPage.aromatouch.sur')}</p>
      <h2 data-anime="lignes">${c.t('soinsPage.aromatouch.titre')} <em>${c.t('soinsPage.aromatouch.titreMot')}</em></h2>
      <p data-anime>${c.t('soinsPage.aromatouch.texte')}</p>
      <p data-anime class="texte-doux">${aroma.texte}</p>
      <div data-anime>${fiche(c, aroma)}${reserver(c, aroma)}</div>
    </div>
    <div class="gouttes" data-effet="gouttes" data-visuel aria-hidden="true">
      <span class="gouttes-ligne"></span>
      ${[1, 2, 3, 4].map((n) => html`<div class="etape">
        <span class="etape-num">${c.t('soinsPage.aromatouch.etape')} ${n}</span>
        <span class="etape-gouttes"><svg class="goutte" viewBox="0 0 40 56"><path d="M20 2 C 20 2 3 26 3 37 A 17 17 0 0 0 37 37 C 37 26 20 2 20 2 Z"/></svg><svg class="goutte" viewBox="0 0 40 56"><path d="M20 2 C 20 2 3 26 3 37 A 17 17 0 0 0 37 37 C 37 26 20 2 20 2 Z"/></svg></span>
        <span class="etape-huiles">${c.t('soinsPage.aromatouch.huiles')}</span>
      </div>`)}
    </div>
  </div>
</section>

<section class="energetique conteneur" id="energetique">
  <div class="tete-section">
    <p class="surtitre" data-anime>${c.t('soinsPage.energetique.sur')}</p>
    <h2 data-anime="lignes">${c.t('soinsPage.energetique.titre')} <em>${c.t('soinsPage.energetique.titreMot')}</em></h2>
  </div>
  <article class="soin-grand" id="${bars.id}">
    <figure class="tete32" data-visuel>
      <svg viewBox="0 0 300 330" role="img" aria-label="${c.s('soinsPage.energetique.pointsTexte')}" data-effet="trente-deux">
        <path class="tete-contour" pathLength="1" d="M150 44 C 214 44 252 92 252 152 C 252 190 238 214 226 230 C 222 256 222 282 230 312 L 98 312 C 104 290 104 272 96 258 C 76 256 62 246 62 228 L 62 212 C 52 208 46 200 52 188 L 64 166 C 58 100 92 44 150 44 Z"/>
        <g class="points">${tete32()}</g>
      </svg>
      <figcaption><strong>${c.t('soinsPage.energetique.points')}</strong></figcaption>
    </figure>
    <div class="soin-texte">
      <h3 data-anime="lignes">${bars.nom}</h3>
      <p data-anime>${bars.texte}</p>
      <div data-anime>${fiche(c, bars)}${reserver(c, bars)}</div>
    </div>
  </article>
  <div class="cartes-soins">
    ${autres.map((x) => html`<article class="carte-soin" id="${x.id}" data-fx="vitesse" data-fx-force="1.5">
      <p class="badge">${c.t('soinsPage.energetique.habille')}</p>
      <h3>${x.nom}</h3>
      <p>${x.texte}</p>
      ${fiche(c, x)}
      ${reserver(c, x)}
    </article>`)}
  </div>
</section>

<section class="forfait" id="forfait">
  <div class="conteneur">
    <div class="tete-section">
      <p class="surtitre" data-anime>${c.t('soinsPage.forfait.sur')}</p>
      <h2 data-anime="lignes">${c.t('soinsPage.forfait.titre')} <em>${c.t('soinsPage.forfait.titreMot')}</em></h2>
      <p data-anime>${c.t('soinsPage.forfait.texte')}</p>
    </div>
    <div class="forfait-grille" data-visuel data-forfait data-vide="${c.s('soinsPage.forfait.vide')}" data-atteint="${c.s('soinsPage.forfait.atteint')}" data-manque="${c.s('soinsPage.forfait.manque')}">
      <div class="forfait-choix">
        <fieldset class="forfait-tarif">
          <legend>${c.t('soinsPage.forfait.choix')}</legend>
          <label><input type="radio" name="tarif" value="normal" checked> ${c.t('soinsPage.forfait.tarifNormal')}</label>
          <label><input type="radio" name="tarif" value="reduit"> ${c.t('soinsPage.forfait.tarifReduit')}</label>
        </fieldset>
        <ul class="forfait-liste" data-anime="cascade">
          ${lignesForfait.map((x) => html`<li class="forfait-ligne" data-soin-forfait data-q="0" data-prix="${x.prix}" data-reduit="${x.reduit}" data-forfait="${x.forfait}" data-forfait-reduit="${x.forfaitReduit}">
            <span class="fl-nom">${x.nom}<span class="fl-duree">${x.duree}</span></span>
            <span class="fl-prix" data-ligne-prix data-prix>${prix(x.prix)}</span>
            <span class="fl-pas">
              <button type="button" data-moins aria-label="${c.s('soinsPage.forfait.moins')} ${x.nom}">−</button>
              <output data-q aria-live="polite">0</output>
              <button type="button" data-plus aria-label="${c.s('soinsPage.forfait.plus')} ${x.nom}">+</button>
            </span>
          </li>`)}
        </ul>
      </div>
      <aside class="forfait-total" aria-label="${c.s('soinsPage.forfait.sur')}">
        <div class="ft-jauge" aria-hidden="true"><span data-sortie="jauge"></span>${[1, 2, 3, 4, 5].map(() => html`<i></i>`)}</div>
        <p class="ft-nombre"><strong data-sortie="nombre">0</strong> ${c.t('soinsPage.forfait.seances')}</p>
        <dl class="ft-montants">
          <div><dt>${c.t('soinsPage.forfait.sansForfait')}</dt><dd data-sortie="normal" data-prix>0.–</dd></div>
          <div class="ft-avec"><dt>${c.t('soinsPage.forfait.avecForfait')}</dt><dd data-sortie="avec" data-prix>0.–</dd></div>
          <div class="ft-eco"><dt>${c.t('soinsPage.forfait.economie')}</dt><dd data-sortie="economie" data-prix>0.–</dd></div>
        </dl>
        <p class="ft-etat" data-sortie="etat" aria-live="polite">${c.t('soinsPage.forfait.vide')}</p>
      </aside>
    </div>
    <div class="forfait-bas">
      <p class="texte-doux">${c.t('soinsPage.forfait.conditions')} ${c.t('soinsPage.forfait.illustratif')}</p>
      ${c.lien('contact', { ancre: 'rendez-vous', params: 'soin=forfait', classe: 'bouton', texte: c.t('soinsPage.forfait.reserver'), attrs: 'data-survol="magnetique"' })}
    </div>
  </div>
</section>

<section class="pratique conteneur" id="pratique">
  <div class="tete-section">
    <p class="surtitre" data-anime>${c.t('soinsPage.pratique.sur')}</p>
    <h2 data-anime="lignes">${c.t('soinsPage.pratique.titre')} <em>${c.t('soinsPage.pratique.titreMot')}</em></h2>
  </div>
  <div class="pratique-grille" data-anime="cascade">
    ${[['paiement', 'M6 14h36v22H6z M6 21h36 M12 30h8'], ['domicile', 'M8 24 24 10l16 14 M12 21v17h24V21 M21 38V28h6v10'], ['parrain', 'M17 20a6 6 0 1 0 0-.1 M31 20a6 6 0 1 0 0-.1 M6 38c2-7 7-10 11-10s9 3 11 10 M24 38c2-7 5-10 7-10 4 0 9 3 11 10'], ['enfants', 'M24 14a5 5 0 1 0 0-.1 M14 40c0-8 4-14 10-14s10 6 10 14 M24 26v14']].map(([k, d]) => html`<div class="pratique-carte">
      <svg viewBox="0 0 48 48" aria-hidden="true" data-visuel><path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <h3>${c.t(`soinsPage.pratique.${k}T`)}</h3>
      <p>${c.t(`soinsPage.pratique.${k}`)}</p>
    </div>`)}
  </div>
</section>

${appelFinal(c)}
`;
};
