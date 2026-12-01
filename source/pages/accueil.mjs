/* Accueil de Zen la vie : direction « Sous les arbres ».
   Ouverture plein cadre (ombres de feuillage), trois familles de soins, le cabanon, la Rose des Vents,
   tous les prix, forfait et parrainage, pieds & beauté, Sandra, appel final. */
import { html, brut } from '../../outils/gabarit.mjs';
import { prix, feuillage, statut, appelFinal, rdv } from '../gabarits/blocs.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'grok/ouverture-accueil-1280.webp' };

/* Rose des vents dessinée (pas le logo du massage) : quatre branches longues, quatre courtes, graduations. */
export const roseSvg = (c, classe = 'rose-svg', aiguille = false) => html`<svg class="${classe}" viewBox="-110 -110 220 220" role="img" aria-label="Rose des vents" data-effet="rose-des-vents">
  <g class="rose-cadre" fill="none" stroke="currentColor">
    <circle r="100" stroke-width=".8" data-fx-trait/>
    <circle r="78" stroke-width=".5" stroke-dasharray="1.5 3.2"/>
    <circle r="40" stroke-width=".6" data-fx-trait/>
  </g>
  <g class="rose-aiguilles">
    <path d="M0 -96 L10 -10 L0 0 Z" class="r-clair"/><path d="M0 -96 L-10 -10 L0 0 Z" class="r-fonce"/>
    <path d="M96 0 L10 10 L0 0 Z" class="r-clair"/><path d="M96 0 L10 -10 L0 0 Z" class="r-fonce"/>
    <path d="M0 96 L-10 10 L0 0 Z" class="r-clair"/><path d="M0 96 L10 10 L0 0 Z" class="r-fonce"/>
    <path d="M-96 0 L-10 -10 L0 0 Z" class="r-clair"/><path d="M-96 0 L-10 10 L0 0 Z" class="r-fonce"/>
    <path d="M48 -48 L6 -2 L2 -6 Z" class="r-petit"/><path d="M48 48 L2 6 L6 2 Z" class="r-petit"/>
    <path d="M-48 48 L-6 2 L-2 6 Z" class="r-petit"/><path d="M-48 -48 L-2 -6 L-6 -2 Z" class="r-petit"/>
    <circle r="5" class="r-centre"/>
  </g>
  <g class="rose-lettres" font-size="15">
    <text x="0" y="-104" text-anchor="middle">${c.t('accueil.rose.nord')}</text>
    <text x="106" y="5" text-anchor="start">${c.t('accueil.rose.est')}</text>
    <text x="0" y="117" text-anchor="middle">${c.t('accueil.rose.sud')}</text>
    <text x="-106" y="5" text-anchor="end">${c.t('accueil.rose.ouest')}</text>
  </g>
  ${aiguille ? html`<g class="rose-aiguille" data-effet="aiguille"><path class="ai-nord" d="M0 -84 L8 -6 L0 4 L-8 -6 Z"/><path class="ai-sud" d="M0 70 L6 6 L0 -4 L-6 6 Z"/><circle class="ai-centre" r="7"/></g>` : ''}
</svg>`;

/* Empreintes de pas : deux files qui avancent en diagonale. */
export const empreintes = (classe = 'empreintes') => {
  const pas = [];
  for (let i = 0; i < 8; i++) {
    const x = 40 + i * 92, y = 210 - i * 22 + (i % 2 ? -26 : 26), a = -14;
    pas.push(`<g class="pas" style="--i:${i}" transform="translate(${x} ${y}) rotate(${a + 90}) scale(${i % 2 ? 1 : -1} 1)"><ellipse cx="0" cy="8" rx="10" ry="15"/><ellipse cx="2" cy="-14" rx="7" ry="8"/><circle cx="-8" cy="-27" r="3.4"/><circle cx="-1" cy="-30" r="3"/><circle cx="6" cy="-29" r="2.7"/><circle cx="11" cy="-25" r="2.4"/><circle cx="14" cy="-19" r="2.2"/></g>`);
  }
  return html`<svg class="${classe}" viewBox="0 0 780 300" aria-hidden="true" data-effet="empreintes" data-visuel>${brut(pas.join(''))}</svg>`;
};

const soinDe = (c, id) => {
  const s = c.donnees.soins;
  if (id === 'pedicure') return { ...s.forfaitPieds, texte: c.s('accueil.pieds.texte') };
  return [...s.massages, ...s.energetiques].find((x) => x.id === id);
};

export default (c) => {
  const s = c.donnees.soins;
  const tous = [...s.massages, ...s.energetiques];
  const rose = s.massages[0];
  return html`
<section class="ouv ouv-accueil" id="debut">
  ${c.media({ nom: 'grok/ouverture-accueil', alt: c.s('accueil.hero.alt'), cadrage: '62% 50%', cadrageMobile: '50% 70%', priorite: true, classe: 'ouv-media', sizes: '100vw' })}
  ${feuillage('feuillage--ouv')}
  <div class="conteneur ouv-texte">
    <h1 class="ouv-titre" data-anime="gsap">
      <span class="ligne"><span class="ligne-in">${c.t('accueil.hero.l1')}</span></span>
      <span class="ligne"><span class="ligne-in">${c.t('accueil.hero.l2')}</span></span>
      <span class="ligne"><span class="ligne-in"><em>${c.t('accueil.hero.l3')}</em></span></span>
    </h1>
    <p class="ouv-intro masque-ecran-bas" data-anime="gsap" data-ouv-suite>${c.t('accueil.hero.texte')}</p>
    <div class="ouv-bas" data-anime="gsap" data-ouv-suite>
      <p class="ouv-actions">
        ${rdv(c, { texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
        ${c.lien('soins', { classe: 'bouton bouton--contour', texte: c.t('accueil.hero.soins') })}
      </p>
      ${statut(c, 'statut--clair')}
    </div>
  </div>
  <div class="pastille" data-iris-centre="disque" aria-hidden="true">
    <svg class="pastille-texte" viewBox="0 0 200 200"><defs><path id="cercle-pastille" d="M100 100 m-78 0 a78 78 0 1 1 156 0 a78 78 0 1 1 -156 0"/></defs><text><textPath href="#cercle-pastille">ESPACE BIEN-ÊTRE · FONT · FACE AU LAC · </textPath></text></svg>
    <img src="/assets/images/logo-marque-clair-160.webp" alt="" width="160" height="101">
  </div>
</section>

<section class="familles conteneur" id="familles">
  <div class="tete-section">
    <p class="surtitre" data-anime>${c.t('accueil.familles.sur')}</p>
    <h2 data-anime="lignes">${c.t('accueil.familles.titre')} <em>${c.t('accueil.familles.titreMot')}</em></h2>
  </div>
  <div class="familles-grille" data-anime="cascade">
    <a class="famille" href="${c.url('soins', 'massages')}" data-libelle="${c.libelle('soins')}">
      ${c.media({ nom: 'grok/carte-massages', alt: '', classe: 'famille-media', sizes: '(max-width: 760px) 100vw, 33vw' })}
      <span class="famille-texte"><span class="famille-nom">${c.t('accueil.familles.massages')}</span><span class="famille-desc">${c.t('accueil.familles.massagesTexte')}</span><span class="famille-prix" data-prix>${c.t('commun.des')} ${prix(90)}</span></span>
    </a>
    <a class="famille" href="${c.url('soins', 'energetique')}" data-libelle="${c.libelle('soins')}">
      ${c.media({ nom: 'grok/carte-energetique', alt: '', classe: 'famille-media', sizes: '(max-width: 760px) 100vw, 33vw' })}
      <span class="famille-texte"><span class="famille-nom">${c.t('accueil.familles.energetique')}</span><span class="famille-desc">${c.t('accueil.familles.energetiqueTexte')}</span><span class="famille-prix" data-prix>${c.t('commun.des')} ${prix(50)}</span></span>
    </a>
    <a class="famille" href="${c.url('pieds-beaute')}" data-libelle="${c.libelle('pieds-beaute')}">
      ${c.media({ nom: 'grok/carte-pieds', alt: '', classe: 'famille-media', sizes: '(max-width: 760px) 100vw, 33vw' })}
      <span class="famille-texte"><span class="famille-nom">${c.t('accueil.familles.pieds')}</span><span class="famille-desc">${c.t('accueil.familles.piedsTexte')}</span><span class="famille-prix" data-prix>${c.t('commun.des')} ${prix(19)}</span></span>
    </a>
  </div>
</section>

<section class="cabanon" id="cabanon">
  ${c.media({ nom: 'grok/cabanon-lac', alt: '', classe: 'cabanon-fond', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="10"' })}
  ${feuillage('feuillage--cabanon')}
  <div class="conteneur cabanon-contenu">
    <p class="surtitre" data-anime>${c.t('accueil.cabanon.sur')}</p>
    <blockquote class="cabanon-citation" data-anime="mots"><p>${c.t('accueil.cabanon.citation')}</p></blockquote>
    <div class="cabanon-bas">
      <div class="cabanon-texte" data-anime>
        <p>${c.t('accueil.cabanon.texte')}</p>
        ${c.lien('sandra-cabanon', { ancre: 'cabanon', classe: 'lien-fleche', texte: c.t('accueil.cabanon.lien') })}
      </div>
      <div class="cabanon-vrais">
        ${c.media({ nom: 'cabanon-exterieur', alt: c.s('sandraPage.cabanon.exterieur'), classe: 'vrai vrai--1', sizes: '(max-width: 760px) 45vw, 18vw', legende: c.t('accueil.cabanon.vrai'), attrs: 'data-fx="vitesse" data-fx-force="2"' })}
        ${c.media({ nom: 'cabanon-interieur', alt: c.s('sandraPage.cabanon.interieur'), cadrage: '50% 60%', classe: 'vrai vrai--2', sizes: '(max-width: 760px) 45vw, 18vw', legende: c.t('accueil.cabanon.interieur'), attrs: 'data-fx="vitesse" data-fx-force="3"' })}
      </div>
    </div>
  </div>
  <svg class="lac-ligne" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true" data-fx="trace"><path d="M0 34 C 120 18 240 46 360 30 S 600 14 720 32 S 960 48 1080 28 S 1320 16 1440 30" fill="none" stroke="currentColor" stroke-width="2"/></svg>
  <p class="lac-nom" aria-hidden="true">${c.t('accueil.cabanon.lac')}</p>
</section>

<section class="rose conteneur" id="rose-des-vents" data-boussole>
  <div class="rose-visuel">
    ${c.media({ nom: 'grok/rose-des-vents', alt: c.s('accueil.rose.alt'), classe: 'rose-media', sizes: '(max-width: 760px) 90vw, 40vw', attrs: 'data-anime="rideau"' })}
    <div class="boussole-rose" data-grille="manipuler">
      ${roseSvg(c, 'rose-svg rose-svg--jeu', true)}
      <p class="boussole-indice" aria-hidden="true">${c.t('accueil.rose.tournez')}</p>
    </div>
  </div>
  <div class="rose-texte">
    <p class="surtitre" data-anime>${c.t('accueil.rose.sur')}</p>
    <h2 data-anime="lignes">${c.t('accueil.rose.titre')} <em>${c.t('accueil.rose.titreMot')}</em></h2>
    <p data-anime>${c.t('accueil.rose.consigne')}</p>
    <div class="envies" role="group" aria-label="${c.s('accueil.rose.envies')}" data-anime>
      ${c.donnees.boussole.map((b, i) => html`<button type="button" class="envie" data-envie="${b.dir}" data-angle="${b.angle}" aria-pressed="${i === 0 ? 'true' : 'false'}"><span class="envie-lettre" aria-hidden="true">${b.lettre}</span>${b.envie}</button>`)}
    </div>
    <div class="propositions" aria-live="polite">
      ${c.donnees.boussole.map((b) => { const x = soinDe(c, b.soin); return html`<article class="proposition" data-proposition="${b.dir}">
        <h3>${x.nom}</h3>
        <p>${x.texte}</p>
        <dl class="fiche-prix">
          <div><dt>${c.t('accueil.tarifs.colDuree')}</dt><dd>${x.duree}</dd></div>
          <div><dt>${c.t('accueil.tarifs.colPrix')}</dt><dd data-prix>${prix(x.prix)}</dd></div>
          ${x.reduit !== x.prix ? html`<div><dt>${c.t('commun.reduit')}</dt><dd data-prix>${prix(x.reduit)}</dd></div>` : ''}
        </dl>
        <p class="proposition-actions">${rdv(c, { texte: c.t('accueil.rose.reserver'), soin: b.soin })} ${c.lien(b.soin === 'pedicure' ? 'pieds-beaute' : 'soins', { ancre: b.soin === 'pedicure' ? 'pedicure' : b.soin, classe: 'lien-fleche', texte: c.t('accueil.rose.tous') })}</p>
      </article>`; })}
    </div>
  </div>
</section>

<section class="tarifs conteneur" id="tarifs">
  <div class="tete-section tete-section--ligne">
    <div>
      <p class="surtitre" data-anime>${c.t('accueil.tarifs.sur')}</p>
      <h2 data-anime="lignes">${c.t('accueil.tarifs.titre')} <em>${c.t('accueil.tarifs.titreMot')}</em></h2>
    </div>
    <svg class="goutte-deco" viewBox="0 0 60 80" aria-hidden="true" data-visuel data-fx="trace"><path d="M30 4 C 30 4 6 36 6 52 A 24 24 0 0 0 54 52 C 54 36 30 4 30 4 Z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M18 52 A 12 12 0 0 0 30 64" fill="none" stroke="currentColor" stroke-width="2"/></svg>
  </div>
  <div class="tarifs-entete" aria-hidden="true"><span>${c.t('accueil.tarifs.colSoin')}</span><span>${c.t('accueil.tarifs.colDuree')}</span><span>${c.t('accueil.tarifs.colPrix')}</span><span>${c.t('accueil.tarifs.colReduit')}</span></div>
  <ul class="tarifs-liste" data-anime="cascade">
    ${tous.map((x) => html`<li class="tarif">
      <a class="t-nom" href="${c.url('soins', x.id)}" data-libelle="${c.libelle('soins')}">${x.nom}</a>
      <span class="t-duree">${x.duree}</span>
      <span class="t-prix" data-prix>${prix(x.prix)}</span>
      <span class="t-reduit" data-prix><span class="t-label">${c.t('commun.reduit')} </span>${prix(x.reduit)}</span>
    </li>`)}
  </ul>
  <div class="tarifs-pied">
    <p class="texte-doux" data-anime>${c.t('accueil.tarifs.note')}</p>
    <p data-anime>${c.lien('soins', { classe: 'lien-fleche', texte: c.t('accueil.tarifs.tout') })}</p>
  </div>
</section>

<section class="pieds-teaser conteneur" id="pieds">
  <div class="pt-visuel">
    ${c.media({ nom: 'pied-vernis', alt: c.s('piedsPage.pedicure.legendeVrai'), cadrage: '40% 50%', classe: 'pt-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-fx="zoom" data-fx-force="12"' })}
    ${empreintes('empreintes empreintes--teaser')}
  </div>
  <div class="pt-texte">
    <p class="surtitre" data-anime>${c.t('accueil.pieds.sur')}</p>
    <h2 data-anime="lignes">${c.t('accueil.pieds.titre')} <em>${c.t('accueil.pieds.titreMot')}</em></h2>
    <p data-anime>${c.t('accueil.pieds.texte')}</p>
    <ul class="mini-prix" data-anime="cascade">
      <li><span>${c.t('accueil.pieds.p1')}</span><span data-prix>${prix(60)}</span></li>
      <li><span>${c.t('accueil.pieds.p2')}</span><span data-prix>${prix(80)}</span></li>
      <li><span>${c.t('accueil.pieds.p3')}</span><span data-prix>${c.t('commun.des')} ${prix(19)}</span></li>
    </ul>
    <p data-anime>${c.lien('pieds-beaute', { classe: 'lien-fleche', texte: c.t('accueil.pieds.lien') })}</p>
  </div>
</section>

<section class="offre" id="offres">
  <div class="conteneur offre-grille">
    <div class="offre-bloc" data-anime>
      <p class="surtitre">${c.t('accueil.offre.forfaitSur')}</p>
      <p class="offre-titre">${c.t('accueil.offre.forfaitTitre')} <strong class="offre-montant"><span data-compteur="10">10</span></strong> ${c.t('accueil.offre.forfaitApres')}</p>
      <p>${c.t('accueil.offre.forfaitTexte')}</p>
      ${c.lien('soins', { ancre: 'forfait', classe: 'bouton bouton--clair', texte: c.t('accueil.offre.forfaitLien'), attrs: 'data-survol="magnetique"' })}
    </div>
    <svg class="offre-feuille" viewBox="0 0 120 200" aria-hidden="true" data-visuel data-fx="trace"><path d="M60 196 C 60 140 58 80 60 6" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M60 150 C 20 140 6 110 10 80 C 40 84 58 110 60 150 Z M60 110 C 100 100 114 70 110 40 C 80 44 62 70 60 110 Z M60 70 C 30 62 22 40 26 18 C 48 24 60 44 60 70 Z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>
    <div class="offre-bloc" data-anime>
      <p class="surtitre">${c.t('accueil.offre.parrainSur')}</p>
      <p class="offre-titre">${c.t('accueil.offre.parrainTitre')} <span class="sans-coupure"><strong class="offre-montant"><span data-compteur="50">50</span></strong>&nbsp;%</span> ${c.t('accueil.offre.parrainApres')}</p>
      <p>${c.t('accueil.offre.parrainTexte')}</p>
      ${c.lien('soins', { ancre: 'pratique', classe: 'bouton bouton--contour', texte: c.t('soinsPage.pratique.parrainT') })}
    </div>
  </div>
</section>

<section class="sandra conteneur" id="sandra">
  ${c.media({ nom: 'portrait-sandra', alt: c.s('accueil.sandra.alt'), cadrage: '55% 40%', classe: 'sandra-media', sizes: '(max-width: 760px) 90vw, 38vw', attrs: 'data-anime="rideau"' })}
  <div class="sandra-texte">
    <p class="surtitre" data-anime>${c.t('accueil.sandra.sur')}</p>
    <h2 data-anime="lignes">${c.t('accueil.sandra.titre')} <em>${c.t('accueil.sandra.titreMot')}</em></h2>
    <p data-anime>${c.t('accueil.sandra.texte')}</p>
    <blockquote class="devise" data-anime="mots"><p>${c.t('accueil.sandra.devise')}</p></blockquote>
    <p data-anime>${c.lien('sandra-cabanon', { classe: 'lien-fleche', texte: c.t('accueil.sandra.lien') })}</p>
  </div>
</section>

${appelFinal(c, { image: 'grok/appel-feuillage', alt: '' })}
`;
};
