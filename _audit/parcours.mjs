/* Parcours propres à Zen la vie : forfait à composer (totaux vérifiés par le calcul, total visible pendant les choix),
   onglets Elle / Lui, soin prérempli dans le formulaire de contact. */
export default async function ({ contexte, attendrePret, attendre, BASE, R, T }) {
  const taille = T('390×844');
  const { ctx, page } = await contexte({ taille });
  try {
    await page.goto(BASE + '/soins#forfait', { waitUntil: 'load' });
    await attendrePret(page);
    await attendre(600);
    const plus = (id) => page.locator(`[data-soin-forfait]:has(> .fl-nom:text-matches("${id}")) [data-plus]`);
    for (let i = 0; i < 3; i++) { await plus('Rose des Vents').click(); }
    for (let i = 0; i < 2; i++) { await plus('^Aromatouch').click(); }
    await attendre(900);
    const r = await page.evaluate(() => {
      const v = (s) => parseFloat(document.querySelector(`[data-sortie="${s}"]`).textContent);
      const t = document.querySelector('.forfait-total').getBoundingClientRect();
      return { normal: v('normal'), avec: v('avec'), eco: v('economie'), n: +document.querySelector('[data-sortie="nombre"]').textContent, visible: t.top >= 0 && t.bottom <= innerHeight };
    });
    if (r.n !== 5) R.echec('forfait', `nombre de séances ${r.n} au lieu de 5`, { page: '/soins', taille });
    if (r.normal !== 480 || r.avec !== 430 || r.eco !== 50) R.echec('forfait', `totaux ${r.normal} / ${r.avec} / ${r.eco} au lieu de 480 / 430 / 50`, { page: '/soins', taille });
    if (!r.visible) R.echec('forfait', 'le total n’est pas visible pendant qu’on choisit', { page: '/soins', taille });
    await page.locator('[name="tarif"][value="reduit"]').check();
    await attendre(900);
    const red = await page.evaluate(() => parseFloat(document.querySelector('[data-sortie="avec"]').textContent));
    if (red !== 3 * 75 + 2 * 65) R.echec('forfait', `total réduit ${red} au lieu de ${3 * 75 + 2 * 65}`, { page: '/soins', taille });

    await page.goto(BASE + '/pieds-beaute#epilation', { waitUntil: 'load' });
    await attendrePret(page);
    await page.locator('#onglet-lui').click();
    await attendre(300);
    const lui = await page.evaluate(() => !document.getElementById('panneau-lui').hidden && document.getElementById('panneau-elle').hidden);
    if (!lui) R.echec('onglets', 'l’onglet Lui ne montre pas ses tarifs', { page: '/pieds-beaute', taille });

    await page.goto(BASE + '/contact?soin=aromatouch#rendez-vous', { waitUntil: 'load' });
    await attendrePret(page);
    const soin = await page.evaluate(() => document.querySelector('select[name="soin"]').value);
    if (soin !== 'aromatouch') R.echec('formulaire', `soin prérempli « ${soin} » au lieu de aromatouch`, { page: '/contact', taille });
  } finally { await ctx.close(); }
}
