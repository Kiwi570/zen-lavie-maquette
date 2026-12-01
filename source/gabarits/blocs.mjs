/* Blocs communs aux pages de Zen la vie : prix, statut du jour, ombres de feuillage, appel final. */
import { html, brut } from '../../outils/gabarit.mjs';

/* Prix à la suisse : 100.– */
export const prix = (n) => `${n}.–`;

/* Titre en deux temps : début sobre, mot en italique de couleur. */
export const titre = (debut, mot) => html`${debut} <em>${mot}</em>`;

/* Ombres de feuillage (texture rendue une fois, déplacée par transform dans site.js). */
export const feuillage = (classe = '') => html`<div class="feuillage ${classe}" data-effet="feuillage" aria-hidden="true"><span></span></div>`;

/* Statut du jour, calculé avant le premier affichage par zlStatut() (script en tête de page, heure de Font). */
export const statut = (c, classe = '', cle = true) => html`<p class="statut ${classe}" data-statut${cle ? brut(' data-info-cle') : ''}><span class="statut-point" aria-hidden="true"></span><span data-statut-texte>Lundi à mercredi : 8 h – 12 h et 14 h – 21 h</span></p><script>window.zlStatut&&zlStatut()</script>`;

/* Script du statut : horaires de donnees/horaires.json, jours fériés du canton de Fribourg. Écrit en tête de chaque page. */
export function statutScript(horaires) {
  const jours = JSON.stringify(horaires.jours.map((j) => ({ j: j.j, nom: j.nom, p: j.plages, i: !!j.incertain })));
  return `window.zlStatut=function(){var J=${jours};
var f=new Intl.DateTimeFormat('fr-CH',{timeZone:'Europe/Zurich',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()),o={};
f.forEach(function(p){o[p.type]=+p.value});
var y=o.year,m=o.month,d=o.day,min=o.hour*60+o.minute,jour=new Date(Date.UTC(y,m-1,d)).getUTCDay();
function paques(a){var b=a%19,c=Math.floor(a/100),e=a%100,g=Math.floor(c/4),h=c%4,i=Math.floor((c+8)/25),k=Math.floor((c-i+1)/3),l=(19*b+c-g-k+15)%30,n=Math.floor(e/4),q=e%4,r=(32+2*h+2*n-l-q)%7,s=Math.floor((b+11*l+22*r)/451),mo=Math.floor((l+r-7*s+114)/31),da=(l+r-7*s+114)%31+1;return Date.UTC(a,mo-1,da)}
function ferie(a,mo,da){var k=('0'+mo).slice(-2)+'-'+('0'+da).slice(-2);if(['01-01','08-01','08-15','11-01','12-08','12-25'].indexOf(k)>=0)return true;var t=Date.UTC(a,mo-1,da),p=paques(a),D=864e5;return [-2,1,39,50,60].some(function(x){return t===p+x*D})}
function hm(s){var a=s.split(':');return +a[0]*60+ +a[1]}
function fmt(v){var h=Math.floor(v/60),mi=v%60;return h+' h'+(mi?' '+('0'+mi).slice(-2):'')}
var J0=function(x){return J.filter(function(z){return z.j===x})[0]};
var txt,etat='ferme',aj=J0(jour);
if(ferie(y,m,d)){txt='Jour férié : réservez en ligne pour un autre jour'}
else if(aj.i){txt='Samedi : un sur deux, 8 h 30 – 13 h, appelez Sandra'}
else{var en=null,suiv=null;aj.p.forEach(function(p){var a=hm(p[0]),b=hm(p[1]);if(min>=a&&min<b)en=b;else if(min<a&&suiv===null)suiv=a});
if(en!==null){etat='ouvert';txt="Aujourd'hui, rendez-vous jusqu'à "+fmt(en)}
else if(suiv!==null){etat='bientot';txt="Aujourd'hui, rendez-vous dès "+fmt(suiv)}
else{for(var n=1;n<8;n++){var x=(jour+n)%7,z=J0(x);if(z.p.length&&!z.i){txt=(n===1?'Demain':z.nom)+', rendez-vous dès '+fmt(hm(z.p[0][0]));break}}}}
document.querySelectorAll('[data-statut]:not([data-statut-fait])').forEach(function(el){el.setAttribute('data-statut-fait','');el.setAttribute('data-etat',etat);var t=el.querySelector('[data-statut-texte]');if(t&&txt)t.textContent=txt});
document.querySelectorAll('[data-jour]').forEach(function(el){if(+el.getAttribute('data-jour')===jour)el.setAttribute('data-aujourdhui','')});};`;
}

/* Appel final : fond forêt, ombres de feuillage, statut du jour, réserver et appeler. image : nom d'une photo propre à la page (facultatif). */
export function appelFinal(c, { image, alt = '', id = 'rendez-vous-fin' } = {}) {
  const ct = c.site.contact;
  return html`<section class="appel ${image ? 'appel--photo' : 'appel--dessin'}" id="${id}">
  ${image ? c.media({ nom: image, alt, classe: 'appel-fond', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' }) : html`<svg class="appel-rose" viewBox="-100 -100 200 200" aria-hidden="true" data-visuel data-fx="trace"><circle r="92" fill="none" stroke="currentColor" stroke-width=".8"/><circle r="64" fill="none" stroke="currentColor" stroke-width=".6"/><path d="M0 -92 L8 -8 L0 0 L-8 -8 Z M92 0 L8 8 L0 0 L8 -8 Z M0 92 L-8 8 L0 0 L8 8 Z M-92 0 L-8 -8 L0 0 L-8 8 Z" fill="none" stroke="currentColor" stroke-width="1"/></svg>`}
  ${feuillage('feuillage--appel')}
  <div class="conteneur appel-contenu">
    <h2 class="appel-titre" data-anime="lignes">${c.t('commun.fin.titre')} <em>${c.t('commun.fin.titreMot')}</em></h2>
    <p class="appel-texte" data-anime>${c.t('commun.fin.texte')}</p>
    ${statut(c, 'statut--clair', false)}
    <p class="appel-actions" data-anime>
      ${rdv(c, { classe: 'bouton bouton--clair', texte: c.t('commun.fin.reserver'), attrs: 'data-survol="magnetique"' })}
      <a class="bouton bouton--contour" href="tel:${ct.telephoneLien}" data-survol="magnetique">${c.t('commun.fin.appeler')}</a>
    </p>
  </div>
</section>`;
}

export { html, brut };

/* Bouton Rendez-vous : avec JavaScript, il ouvre le tiroir (Réserver en ligne · Appeler · Message) ;
   sans JavaScript, le lien vers Contact prend sa place. attrs vaut pour les deux. */
export function rdv(c, { texte, classe = 'bouton', soin = '', attrs = '' } = {}) {
  const t = texte ?? c.t('commun.actionEntete');
  return html`<button type="button" class="${classe} avec-js" data-tiroir-rdv${soin ? brut(` data-soin="${soin}"`) : ''}${brut(attrs ? ' ' + attrs : '')}>${t}</button>${c.lien('contact', { ancre: 'rendez-vous', params: soin ? `soin=${soin}` : '', classe: `${classe} sans-js`, texte: t, attrs })}`;
}

/* Tiroir Rendez-vous, en fin de page : les trois façons de prendre rendez-vous, en un clic. */
export function tiroir(c) {
  const ct = c.site.contact, s = c.donnees.soins;
  const fiche = (x) => `${x.nom} · ${x.duree} · ${x.prix}.–`;
  const soins = Object.fromEntries([...s.massages, ...s.energetiques, s.forfaitPieds].map((x) => [x.id, fiche(x)])
    .concat([['pedicure', fiche(s.forfaitPieds)], ['epilation', 'Épilation à la cire orientale'], ['forfait', 'Forfait à la carte']]));
  return html`<div class="tiroir" id="tiroir-rdv" role="dialog" aria-modal="true" aria-labelledby="tiroir-titre" hidden data-recouvrement data-soins="${brut(JSON.stringify(soins).replace(/&/g, '&amp;').replace(/"/g, '&quot;'))}">
  <div class="tiroir-fond" data-tiroir-fermer></div>
  <div class="tiroir-panneau">
    <button type="button" class="tiroir-fermer" data-tiroir-fermer aria-label="${c.s('commun.tiroir.fermer')}"><span aria-hidden="true">×</span></button>
    <img class="tiroir-logo" src="/assets/images/logo-marque-160.webp" alt="" width="160" height="101">
    <p class="surtitre">${c.t('commun.tiroir.sur')}</p>
    <h2 id="tiroir-titre">${c.t('commun.tiroir.titre')}</h2>
    <p class="tiroir-soin" data-tiroir-soin hidden></p>
    ${statut(c, '', false)}
    <ul class="tiroir-choix">
      <li><a class="choix choix--principal" href="${ct.reservation}" target="_blank" rel="noopener"><span class="choix-titre">${c.t('commun.tiroir.enLigne')}</span><span class="choix-texte">${c.t('commun.tiroir.enLigneTexte')}</span><span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a></li>
      <li><a class="choix" href="tel:${ct.telephoneLien}"><span class="choix-titre">${c.t('commun.tiroir.appeler')}</span><span class="choix-texte">${ct.telephone}</span></a></li>
      <li><a class="choix" href="${c.url('contact', 'rendez-vous')}" data-tiroir-message data-libelle="${c.libelle('contact')}"><span class="choix-titre">${c.t('commun.tiroir.message')}</span><span class="choix-texte">${c.t('commun.tiroir.messageTexte')}</span></a></li>
    </ul>
    <p class="tiroir-note">${c.t('commun.tiroir.note')}</p>
  </div>
</div>`;
}
