/* Zen la vie : effets propres au client (le socle gère ouverture, voile, en-tête, défilement, bibliothèque d'effets).
   Effets du plan (data-effet) : feuillage, rose-des-vents, gouttes, trente-deux, empreintes, rive.
   Outils : forfait à composer (Les soins), onglets Elle / Lui (Pieds & beauté). */
import { demarrer, boucle, versObjet, quand } from './socle/index.js?v=1';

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
    tl.fromTo(bloc.querySelector('.gouttes-ligne'), { scaleY: 0 }, { scaleY: 1, ease: 'none', duration: 4 }, 0);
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
    const jauge = sortie('jauge');
    if (jauge) jauge.style.transform = `scaleX(${Math.min(1, n / 5)})`;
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
