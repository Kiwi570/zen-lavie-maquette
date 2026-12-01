/* Zen la vie : effets propres au client (le socle gère ouverture, voile, en-tête, défilement, bibliothèque d'effets).
   Effets du plan (data-effet) : feuillage, rose-des-vents, gouttes, trente-deux, empreintes, rive.
   Outils : forfait à composer (Les soins), onglets Elle / Lui (Pieds & beauté). */
import { demarrer, boucle, versObjet, quand, bloquerDefilement, debloquerDefilement, suivre, lacher } from './socle/index.js?v=2';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const telephone = () => window.matchMedia('(max-width: 760px)').matches;

/* Ombres de feuillage : la texture dérive lentement avec le temps (vent) et glisse un peu au défilement. */
function feuillage() {
  $$('[data-effet="feuillage"]').forEach((el, i) => {
    const s = el.querySelector('span');
    if (!s) return;
    const ph = i * 1.9;
    let decal = 0;
    if (ST) ST.create({ trigger: el.parentElement, start: 'top bottom', end: 'bottom top', onUpdate: (st) => { decal = (st.progress - 0.5) * 60; } });
    boucle(el, (dt, t) => {
      const x = Math.sin(t * 0.42 + ph) * 34 + Math.sin(t * 1.1 + ph) * 8;
      const y = Math.cos(t * 0.33 + ph) * 22 + decal;
      const r = Math.sin(t * 0.27 + ph) * 2.6;
      s.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${r.toFixed(2)}deg)`;
    });
  });
}

/* Rose des vents : les aiguilles tournent au défilement et se posent sur le nord ; elles respirent ensuite doucement. */
function roseDesVents() {
  $$('[data-effet="rose-des-vents"]').forEach((svg) => {
    const g = svg.querySelector('.rose-aiguilles');
    if (!g || !gsap || !ST) return;
    gsap.fromTo(g, { rotation: -225, scale: 0.55, svgOrigin: '0 0' }, {
      rotation: 0, scale: 1, svgOrigin: '0 0', ease: 'none',
      scrollTrigger: { trigger: svg, start: 'top bottom', end: 'center 45%', scrub: 0.8 },
    });
    gsap.fromTo(svg.querySelector('.rose-cadre'), { rotation: 40, svgOrigin: '0 0' }, {
      rotation: -20, svgOrigin: '0 0', ease: 'none', scrollTrigger: { trigger: svg, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
}

/* Aromatouch : quatre étapes de deux gouttes, qui tombent l'une après l'autre au défilement. */
function gouttes() {
  $$('[data-effet="gouttes"]').forEach((bloc) => {
    if (!gsap || !ST) return;
    const items = $$('.goutte', bloc);
    const etapes = $$('.etape', bloc);
    const tl = gsap.timeline({ scrollTrigger: { trigger: bloc, start: 'top 80%', end: 'bottom 55%', scrub: 0.6 } });
    tl.fromTo(bloc.querySelector('.gouttes-ligne'), { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: 4 }, 0);
    items.forEach((g, i) => {
      tl.fromTo(g, { y: -46, opacity: 0, scale: 0.6 }, { y: 0, opacity: 1, scale: 1, ease: 'power2.in', duration: 0.42 }, i * 0.5);
    });
    etapes.forEach((e, i) => tl.fromTo(e, { '--plein': 0 }, { '--plein': 1, duration: 0.6 }, i));
  });
}

/* Access Bars : les 32 points de la tête s'allument l'un après l'autre. */
function trenteDeux() {
  $$('[data-effet="trente-deux"]').forEach((svg) => {
    if (!gsap || !ST) return;
    const pts = $$('.point', svg);
    gsap.fromTo(pts, { opacity: 0.18, scale: 0.4, transformOrigin: '50% 50%' }, {
      opacity: 1, scale: 1, transformOrigin: '50% 50%', stagger: 0.05, ease: 'power2.out',
      scrollTrigger: { trigger: svg, start: 'top 85%', end: 'bottom 50%', scrub: 0.6 },
    });
    gsap.fromTo(svg.querySelector('.tete-contour'), { strokeDashoffset: 1 }, {
      strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: svg, start: 'top 90%', end: 'center 60%', scrub: 0.6 },
    });
  });
}

/* Empreintes de pas qui avancent au défilement. */
function empreintes() {
  $$('[data-effet="empreintes"]').forEach((svg) => {
    if (!gsap || !ST) return;
    const pas = $$('.pas', svg);
    gsap.fromTo(pas, { opacity: 0, scale: 0.7, transformOrigin: '50% 50%' }, {
      opacity: 1, scale: 1, transformOrigin: '50% 50%', stagger: 0.15, ease: 'power2.out',
      scrollTrigger: { trigger: svg, start: 'top 92%', end: 'bottom 40%', scrub: 0.5 },
    });
  });
}

/* Carte d'accès : la rive se trace, puis l'épingle de Font tombe. */
function rive() {
  $$('[data-effet="rive"]').forEach((svg) => {
    if (!gsap || !ST) return;
    const tl = gsap.timeline({ scrollTrigger: { trigger: svg, start: 'top 85%', end: 'center 50%', scrub: 0.6 } });
    $$('.rive-trait', svg).forEach((p) => tl.fromTo(p, { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0));
    tl.fromTo(svg.querySelector('.epingle'), { y: -40, opacity: 0 }, { y: 0, opacity: 1, ease: 'back.out(2)', duration: 0.4 }, 0.75);
  });
}

/* Forfait à la carte : dès 5 séances au total, chaque soin coûte 10.– de moins (prix de la carte des forfaits). */
function forfait() {
  const f = $('[data-forfait]');
  if (!f) return;
  const lignes = $$('[data-soin-forfait]', f);
  const fmt = (n) => `${n}.–`;
  const sortie = (s) => $(`[data-sortie="${s}"]`, f);
  let animTotal = null;
  const afficher = (el, v) => {
    if (!el) return;
    if (!gsap) { el.textContent = fmt(v); return; }
    const o = { v: +el.dataset.v || 0 };
    el.dataset.v = v;
    gsap.to(o, { v, duration: 0.45, ease: 'power2.out', onUpdate: () => { el.textContent = fmt(Math.round(o.v)); } });
  };
  function calculer() {
    const reduit = $('[name="tarif"]:checked', f)?.value === 'reduit';
    let n = 0, normal = 0, avec = 0;
    lignes.forEach((l) => {
      const q = +l.dataset.q || 0;
      const p = reduit ? +l.dataset.reduit : +l.dataset.prix;
      const pf = reduit ? +l.dataset.forfaitReduit : +l.dataset.forfait;
      n += q; normal += q * p; avec += q * pf;
      $('[data-q]', l).textContent = q;
      $('[data-ligne-prix]', l).textContent = fmt(p);
      $('[data-moins]', l).disabled = q === 0;
    });
    const atteint = n >= 5;
    afficher(sortie('normal'), normal);
    afficher(sortie('avec'), atteint ? avec : normal);
    afficher(sortie('economie'), atteint ? normal - avec : 0);
    sortie('nombre').textContent = n;
    const etat = sortie('etat');
    etat.textContent = n === 0 ? f.dataset.vide : atteint ? f.dataset.atteint : f.dataset.manque.replace('{n}', 5 - n);
    f.classList.toggle('forfait-atteint', atteint);
    tamponner(n);
  }
  /* Carte forfait : un tampon se pose dans chaque case remplie ; à 5, le sceau « −10.– par soin ». */
  const cases = $$('.ft-case', f), sceau = $('.ft-sceau', f), plus = sortie('plus');
  let avant = 0;
  function tamponner(n) {
    cases.forEach((cs, i) => {
      const t = cs.querySelector('.ft-tampon'), plein = i < n;
      cs.classList.toggle('pleine', plein);
      if (!gsap) return;
      if (plein && i >= avant) gsap.fromTo(t, { scale: 1.9, rotation: -24, opacity: 0 }, { scale: 1, rotation: -8, opacity: 1, duration: 0.42, ease: 'back.out(2.4)', delay: (i - avant) * 0.06 });
      else if (!plein && i < avant) gsap.to(t, { scale: 0.6, opacity: 0, duration: 0.2 });
    });
    if (plus) plus.textContent = n > 5 ? `+${n - 5}` : '';
    if (sceau && gsap) {
      if (n >= 5 && avant < 5) gsap.fromTo(sceau, { scale: 2.2, rotation: 18, opacity: 0 }, { scale: 1, rotation: -10, opacity: 1, duration: 0.5, ease: 'back.out(1.8)' });
      else if (n < 5 && avant >= 5) gsap.to(sceau, { opacity: 0, scale: 0.7, duration: 0.2 });
    } else if (sceau) sceau.style.opacity = n >= 5 ? 1 : 0;
    avant = n;
  }
  lignes.forEach((l) => {
    $('[data-plus]', l).addEventListener('click', () => { l.dataset.q = Math.min(20, (+l.dataset.q || 0) + 1); calculer(); });
    $('[data-moins]', l).addEventListener('click', () => { l.dataset.q = Math.max(0, (+l.dataset.q || 0) - 1); calculer(); });
  });
  $$('[name="tarif"]', f).forEach((r) => r.addEventListener('change', calculer));
  calculer();
}

/* Onglets Elle / Lui de l'épilation. */
function onglets() {
  $$('[data-onglets]').forEach((bloc) => {
    const btns = $$('[role="tab"]', bloc);
    const choisir = (b, focus) => {
      btns.forEach((x) => {
        const on = x === b;
        x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
        const p = document.getElementById(x.getAttribute('aria-controls'));
        if (p) p.hidden = !on;
      });
      if (focus) b.focus();
      if (ST) quand('pret', () => ST.refresh());
    };
    if (btns[0]) choisir(btns.find((b) => b.getAttribute('aria-selected') === 'true') || btns[0]);
    btns.forEach((b, i) => {
      b.addEventListener('click', () => choisir(b));
      b.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); choisir(btns[(i + (e.key === 'ArrowRight' ? 1 : btns.length - 1)) % btns.length], true); }
      });
    });
  });
}

/* Soin choisi par l'adresse (?soin=…) dans le formulaire de contact. */
function soinChoisi() {
  const sel = $('select[name="soin"]');
  const v = new URLSearchParams(location.search).get('soin');
  if (sel && v && [...sel.options].some((o) => o.value === v)) sel.value = v;
}

/* Ouverture de chaque page : titre en lignes, puis la suite ; mouvements propres à chaque ouverture. */
const ouvTitre = () => $$('.ouv-titre .ligne-in');
const ouvSuite = () => $$('[data-ouv-suite]');
function arriveeOuverture(tl, t0) {
  if (!gsap) return;
  if ($('.ouv-titre')) tl.set('.ouv-titre', { opacity: 1 }, t0);
  if (ouvTitre().length) tl.fromTo(ouvTitre(), { yPercent: 115, y: 0 }, { yPercent: 0, y: 0, duration: 0.85, stagger: 0.11, ease: 'power3.out' }, t0);
  if (ouvSuite().length) tl.fromTo(ouvSuite(), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.07, ease: 'power2.out' }, t0 + 0.12);
  /* Mouvements propres (hors de la durée de l'intro) : goutte qui tombe, nom géant, numéro. */
  tl.call(mouvementsOuverture, null, t0 + 0.1);
}
let mouvementsJoues = false;
function mouvementsOuverture() {
  if (mouvementsJoues || !gsap) return;
  mouvementsJoues = true;
  const g = $('.ouv-goutte');
  if (g) gsap.fromTo(g, { y: -120, opacity: 0, scaleY: 1.25 }, { y: 0, opacity: 1, scaleY: 1, duration: 0.9, ease: 'bounce.out' });
  const anneau = $('.ouv-onde');
  if (anneau) gsap.fromTo(anneau, { scale: 0.3, opacity: 0.9 }, { scale: 1.6, opacity: 0, duration: 1.6, ease: 'power2.out', delay: 0.7, repeat: 2, repeatDelay: 0.6 });
}
function etatFinalOuverture() {
  if (!gsap) return;
  if ($('.ouv-titre')) gsap.set('.ouv-titre', { opacity: 1 });
  if (ouvTitre().length) gsap.set(ouvTitre(), { yPercent: 0, y: 0 });
  if (ouvSuite().length) gsap.set(ouvSuite(), { y: 0, opacity: 1 });
  const g = $('.ouv-goutte');
  if (g) gsap.set(g, { y: 0, opacity: 1, scaleY: 1 });
  mouvementsJoues = true;
}

/* Tiroir Rendez-vous : Réserver en ligne · Appeler · Laisser un message, ouvert sur place depuis chaque bouton
   [data-tiroir-rdv] (le soin choisi s'affiche et suit jusqu'au message). Échap, clic sur le fond ou Fermer le referment. */
function tiroirRdv() {
  const t = $('#tiroir-rdv');
  if (!t) return;
  const html = document.documentElement;
  const panneau = $('.tiroir-panneau', t), fond = $('.tiroir-fond', t), soinEl = $('[data-tiroir-soin]', t), msg = $('[data-tiroir-message]', t);
  let soins = {};
  try { soins = JSON.parse(t.dataset.soins || '{}'); } catch {}
  const baseMsg = msg.getAttribute('href').split('#')[0].split('?')[0];
  let declencheur = null, ouvert = false;
  const focusables = () => $$('a[href], button:not([disabled])', panneau);
  function contexte(btn) {
    declencheur = btn;
    const soin = btn.dataset.soin || '';
    soinEl.hidden = !soins[soin]; soinEl.textContent = soins[soin] || '';
    msg.setAttribute('href', `${baseMsg}${soin ? `?soin=${encodeURIComponent(soin)}` : ''}#rendez-vous`);
  }
  function ouvrir(btn) {
    if (ouvert) {
      contexte(btn);
      if (gsap) gsap.fromTo(panneau, { x: telephone() ? 0 : 14, y: telephone() ? 14 : 0 }, { x: 0, y: 0, duration: 0.45, ease: 'back.out(3)' });
      return;
    }
    if (html.classList.contains('menu-ouvert')) $('[data-menu-bouton]')?.click();
    ouvert = true;
    contexte(btn);
    t.hidden = false; html.classList.add('tiroir-ouvert');
    bloquerDefilement('tiroir'); suivre(panneau);
    if (gsap) {
      const mobile = telephone();
      gsap.fromTo(fond, { opacity: 0 }, { opacity: 1, duration: 0.3 });
      gsap.fromTo(panneau, mobile ? { yPercent: 100, xPercent: 0 } : { xPercent: 100, yPercent: 0 }, { xPercent: 0, yPercent: 0, duration: 0.5, ease: 'power3.out' });
      gsap.fromTo($$('.choix', t), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.07, delay: 0.18, ease: 'power2.out' });
      gsap.fromTo($('.tiroir-logo', t), { scale: 0.5, rotation: -14, opacity: 0 }, { scale: 1, rotation: 0, opacity: 1, duration: 0.6, delay: 0.12, ease: 'back.out(2)' });
    }
    setTimeout(() => $('.choix', t)?.focus(), 60);
  }
  function fermer(rendre = true) {
    if (!ouvert) return;
    ouvert = false;
    const fin = () => { t.hidden = true; html.classList.remove('tiroir-ouvert'); lacher(panneau); debloquerDefilement('tiroir'); if (rendre && declencheur) declencheur.focus(); };
    if (gsap && rendre) {
      const mobile = telephone();
      gsap.to(fond, { opacity: 0, duration: 0.25 });
      gsap.to(panneau, { ...(mobile ? { yPercent: 100 } : { xPercent: 100 }), duration: 0.3, ease: 'power2.in', onComplete: fin });
    } else fin();
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-tiroir-rdv]');
    if (b) { e.preventDefault(); ouvrir(b); }
  });
  $$('[data-tiroir-fermer]', t).forEach((b) => b.addEventListener('click', () => fermer()));
  $$('.choix', t).forEach((a) => a.addEventListener('click', () => fermer(false)));
  t.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); fermer(); return; }
    if (e.key !== 'Tab') return;
    const f = focusables(), premier = f.at(0), dernier = f.at(-1);
    if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus(); }
    else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
  });
  window.addEventListener('pageshow', () => { if (ouvert) fermer(false); });
}

/* Boussole intérieure (accueil) : on tourne l'aiguille de la rose (ou on touche une envie) ; elle se cale sur
   la direction la plus proche et propose le soin qui va avec. */
function boussole() {
  const s = $('[data-boussole]');
  if (!s || !gsap) return;
  const svg = $('.rose-svg--jeu', s), aiguille = $('.rose-aiguille', s), indice = $('.boussole-indice', s);
  const envies = $$('.envie', s), props = $$('[data-proposition]', s);
  if (!svg || !aiguille) return;
  let angle = 0, touche = false;
  const poser = (a) => { angle = a; gsap.set(aiguille, { rotation: a, svgOrigin: '0 0' }); };
  function choisir(dir, anim = true) {
    const b = envies.find((x) => x.dataset.envie === dir);
    if (!b) return;
    const cible = +b.dataset.angle;
    let d = ((cible - angle) % 360 + 540) % 360 - 180;
    if (anim) gsap.to(aiguille, { rotation: angle + d, svgOrigin: '0 0', duration: 0.7, ease: 'back.out(1.6)', onUpdate() { angle = gsap.getProperty(aiguille, 'rotation'); } });
    else poser(angle + d);
    envies.forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    props.forEach((p) => {
      const on = p.dataset.proposition === dir;
      if (on && p.hidden) { p.hidden = false; gsap.fromTo(p, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out' }); }
      else if (!on) p.hidden = true;
    });
    if (ST) quand('pret', () => ST.refresh());
  }
  const premiereAction = () => { if (touche) return; touche = true; if (indice) gsap.to(indice, { opacity: 0, duration: 0.3 }); };
  props.forEach((p, i) => { p.hidden = i !== 0; });
  envies.forEach((b) => b.addEventListener('click', () => { premiereAction(); choisir(b.dataset.envie); }));
  /* Glisser l'aiguille : l'angle suit le pointeur autour du centre de la rose, puis se cale sur 0, 90, 180 ou 270. */
  let glisse = false, centre = null;
  const angleDe = (e) => Math.atan2(e.clientX - centre.x, -(e.clientY - centre.y)) * 180 / Math.PI;
  svg.addEventListener('pointerdown', (e) => {
    const r = svg.getBoundingClientRect();
    centre = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    glisse = true; premiereAction(); svg.setPointerCapture(e.pointerId); gsap.killTweensOf(aiguille);
    let a = angleDe(e), d = ((a - angle) % 360 + 540) % 360 - 180; poser(angle + d);
  });
  svg.addEventListener('pointermove', (e) => {
    if (!glisse) return;
    const a = angleDe(e), d = ((a - angle) % 360 + 540) % 360 - 180;
    poser(angle + d);
  });
  const lacherAiguille = () => {
    if (!glisse) return;
    glisse = false;
    const norm = ((angle % 360) + 360) % 360, q = Math.round(norm / 90) % 4;
    choisir(['n', 'e', 's', 'o'].at(q));
  };
  svg.addEventListener('pointerup', lacherAiguille);
  svg.addEventListener('pointercancel', lacherAiguille);
  /* Entrée : l'aiguille fait un tour et se pose sur le nord, une seule fois, quand la rose arrive à l'écran. */
  poser(-200);
  if (ST) ST.create({ trigger: svg, start: 'top 82%', once: true, onEnter: () => { if (!touche) gsap.to(aiguille, { rotation: 0, svgOrigin: '0 0', duration: 1.6, ease: 'elastic.out(1, 0.55)', onUpdate() { angle = gsap.getProperty(aiguille, 'rotation'); } }); } });
}

/* Arrivée sur une ancre (lien profond) : si les polices ou les images ont déplacé la cible pendant l'arrivée,
   on la recale sous l'en-tête, tant que le visiteur n'a pas défilé lui-même. */
function recalerAncre() {
  if (!location.hash || location.hash.length < 2) return;
  let cible = null;
  try { cible = document.querySelector(decodeURIComponent(location.hash)); } catch { return; }
  if (!cible) return;
  let touche = false;
  const stop = () => { touche = true; };
  ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((e) => window.addEventListener(e, stop, { once: true, passive: true }));
  const recaler = () => {
    if (touche) return;
    const h = document.querySelector('[data-entete]')?.getBoundingClientRect().height || 0;
    const ecart = cible.getBoundingClientRect().top - (h + 12);
    if (Math.abs(ecart) > 4) window.scrollTo({ top: Math.max(0, window.scrollY + ecart), behavior: 'instant' });
  };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => setTimeout(recaler, 60));
  window.addEventListener('load', () => setTimeout(recaler, 60), { once: true });
  quand('pret', () => { [0, 60, 160, 400, 800].forEach((t) => setTimeout(recaler, t)); });
}

demarrer({
  preparer() {
    recalerAncre();
    tiroirRdv();
    boussole();
    feuillage();
    roseDesVents();
    gouttes();
    trenteDeux();
    empreintes();
    rive();
    forfait();
    onglets();
    soinChoisi();
    /* Photo d'ouverture qui respire (zoom très lent), seulement à l'écran. */
    $$('.ouv-accueil .ouv-media, .ouv-404 .ouv-media').forEach((m) => {
      const img = m.querySelector('img');
      if (img) boucle(m, (dt, t) => { img.style.transform = `scale(${(1.045 + Math.sin(t * 0.22) * 0.035).toFixed(4)})`; });
    });
    /* L'anneau pointillé autour du portrait de Sandra tourne lentement. */
    $$('[data-effet="anneau"]').forEach((a) => boucle(a, (dt, t) => { a.style.transform = `rotate(${(t * 6) % 360}deg)`; }));
    /* La pastille tourne doucement (texte circulaire de l'accueil). */
    const p = $('.pastille-texte');
    if (p && gsap) gsap.to(p, { rotation: 360, duration: 40, repeat: -1, ease: 'none', transformOrigin: '50% 50%' });
  },
  /* Intro (2,3 s) : le feuillage s'écarte, le logo glisse vers l'objet d'ouverture, le panneau s'ouvre en cercle. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-logo', { opacity: 0 }, { opacity: 1, duration: 0.45 }, 0.05)
      .fromTo('.ouverture-nom, .ouverture-ligne', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.08 }, 0.15)
      .fromTo('.intro-feuillage--g', { xPercent: 0, opacity: 1 }, { xPercent: -55, opacity: 0, duration: 1.1, ease: 'power2.inOut' }, 0.6)
      .fromTo('.intro-feuillage--d', { xPercent: 0, opacity: 1 }, { xPercent: 55, opacity: 0, duration: 1.1, ease: 'power2.inOut' }, 0.6)
      .to('.ouverture-nom, .ouverture-ligne', { opacity: 0, y: -10, duration: 0.3 }, 0.8);
    versObjet(tl, { a: 1.0 });
    arriveeOuverture(tl, 1.5);
    return tl;
  },
  etatFinal() { etatFinalOuverture(); },
  arrivee() {
    if (!gsap) return;
    const tl = gsap.timeline({ delay: 0.12 });
    arriveeOuverture(tl, 0);
  },
});
