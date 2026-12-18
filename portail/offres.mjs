// Le tarif et les correspondances viennent du portefeuille. Le modèle
// opératoire et les limites de mesure suivent docs/PROPOSITION-OFFRES.md.
const besoins = {
  '01': {
    choix: 'Savoir par où commencer',
    titre: 'Diagnostic',
    intro: 'Évaluer la maturité créative de votre équipe en vingt minutes.',
    geste:
      'Répondez au questionnaire ADVE à partir de vos pratiques actuelles. Conservez le bilan pour choisir un premier chantier.',
    preuve:
      'Le bilan repose sur les réponses de l’équipe. L’audit permet ensuite de les confronter au travail réel.',
    action: 'Faire le diagnostic',
    lien: 'https://xtincell.github.io/indice-maturite/',
  },
  '02': {
    choix: 'Repérer ce qui nous ralentit',
    titre: 'Audit',
    intro: 'Identifier les points de friction entre le brief et la livraison.',
    geste:
      'Avec ADVE, passez en revue huit piliers de votre organisation. Argos Studio permet ensuite de comparer vos campagnes à une sélection de références.',
    preuve: 'Un état des lieux partagé permet de fixer un point de départ avant de changer la méthode.',
    action: 'Explorer la méthode',
    lien: '../composants/adve-project.html',
  },
  '03': {
    choix: 'Tester une nouvelle méthode',
    titre: 'Pilote',
    intro: 'Essayer une autre façon de travailler sur une campagne réelle.',
    geste:
      'Choisissez une campagne et attribuez les responsabilités. La Barre rassemble les retours sur chaque version. Radar enregistre les décisions et les échéances.',
    preuve:
      'On observe les reprises et le délai entre brief et bon à tirer. Sans historique, le pilote établit la première mesure.',
    action: 'Essayer la revue',
    lien: '../la-barre.html',
  },
  '04': {
    choix: 'Produire plus de formats',
    titre: 'Production',
    intro: 'Installer chez vous un circuit de validation des déclinaisons.',
    geste:
      'Validez le visuel maître. Adaptez-le ensuite par marché, puis par format. Chaque bon à tirer porte une date et un responsable.',
    preuve:
      'L’équipe suit les volumes validés par semaine et par marché. L’intégration des outils et le mode opératoire restent à définir.',
    action: 'Préparer une livraison',
    lien: '../livrables.html#la-production-creative',
  },
  '05': {
    choix: 'Déléguer le suivi quotidien',
    titre: 'Pilotage',
    intro: 'Confier la coordination des demandes et garder la main sur les décisions.',
    geste:
      'Chaque demande prend place dans un dossier avec un responsable et une échéance. Les retours deviennent des tâches que l’équipe vérifie.',
    preuve:
      'Le premier mois sert de référence pour suivre la ponctualité, les délais et les reprises. Les critères d’acceptation restent à préciser.',
    action: 'Découvrir le suivi',
    lien: '../composants/radar.html',
  },
  '06': {
    choix: 'Déployer dans plusieurs pays',
    titre: 'Expansion',
    intro: 'Adapter une campagne à chaque marché en préservant son idée centrale.',
    geste:
      'Avant le premier dessin, précisez ce qui peut changer dans chaque pays. Langue, marque, référence produit et mentions légales guident les adaptations.',
    preuve:
      'Le visuel maître sert de référence. Chaque pays valide son propre bon à tirer. Le déploiement a couvert neuf pays. Le suivi avec Argos reste à construire.',
    action: 'Obtenir les gabarits',
    lien: '../livrables.html#le-deploiement-multi-marches',
  },
  '07': {
    choix: 'Repenser notre organisation',
    titre: 'Transformation',
    intro: 'Redéfinir les rôles et les décisions à l’échelle de la direction créative.',
    geste:
      'Partez du diagnostic de marque pour revoir la répartition du travail. Qui formule le brief, qui choisit la piste et qui engage la production ?',
    preuve:
      'La feuille de route relie chaque chantier à une décision, à un responsable et à un indicateur choisi avec l’équipe.',
    action: 'Explorer les outils',
    lien: '../suite.html',
  },
};
const arrow =
  '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 12h19m-8-8 8 8-8 8"/></svg>';
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const price = (p) =>
  p.num === '01'
    ? 'Gratuit · 20 min'
    : p.prix.includes('FCFA')
      ? p.prix
      : p.prix.replace('/mois', '') + ' FCFA' + (p.prix.includes('/mois') ? ' / mois' : '');
const cta = (url, label) => `<a class="of-cta" href="${url}">${label}${arrow}</a>`;

// Les figures représentent un geste, jamais une mesure. Les sept tracés
// partagent un canevas de 480 unités et un repère centré.
function gravure(ref) {
  const designs = {
    '01': () => `<g transform="rotate(-32)">
    ${repeat(17, (i) => `<ellipse cx="${i * 9 - 72}" cy="0" rx="${44 + i * 5}" ry="${79 + i * 8}" stroke-width="${1 + i * 0.32}"/>`)}
    <circle r="23" class="of-solid"/><path d="M-196 0H196M0-205v410" stroke-width="1.6"/>
    </g>`,
    '02': () =>
      repeat(
        8,
        (i) =>
          `<g transform="rotate(${45 * i})">${repeat(10, (j) => `<path d="M0 -34L${8 + j * 12} -158L68 -183Z" transform="rotate(${j * 0.79})" stroke-width="2.2"/>`)}</g>`,
      ),
    '03': () =>
      `<g transform="rotate(22)">${repeat(2, (i) => `<g transform="rotate(${180 * i})">${repeat(18, (j) => `<path transform="translate(${-j * 5},${j * 5}) rotate(${j * 2.7})" d="M-125 -20C-125 -220 135 -210 135 -20" stroke-width="${j * 0.34 + 1}"/>`)}</g>`)}</g>`,
    '04': () =>
      `<g transform="rotate(-36)">${repeat(21, (i) => `<path d="M-225 -109L-139 0L-225 109H-209L-123 0L-209 -109Z" transform="translate(${i * 20} 0) scale(${0.35 + 0.034 * i})" class="of-solid"/>`)}</g>`,
    '05': () =>
      repeat(
        55,
        (i) =>
          `<ellipse rx="54" ry="112" cx="101" stroke-width="2" transform="rotate(${(i * 360) / 55}) rotate(${(i * 180) / 55} 101 0)"/>`,
      ),
    '06': () => `<g transform="rotate(18)" stroke-width="2.4">
    <circle r="173"/>${repeat(12, (i) => `<ellipse rx="${Math.round(173 * Math.sin(((i + 1) * Math.PI) / 26))}" ry="173"/>`)}
    ${repeat(19, (i) => `<ellipse rx="${Math.round(Math.sqrt(173 ** 2 - ((i - 9) * 17) ** 2))}" ry="${18 - 1.6 * Math.abs(i - 9)}" cy="${(i - 9) * 17}"/>`)}
    <ellipse rx="230" ry="64" transform="rotate(-52)" stroke-width="4"/>
    <circle r="12" cx="-142" cy="181" class="of-solid"/></g>`,
    '07': () => `<g transform="scale(1 .93)">${repeat(15, (i) => `<g transform="translate(0 ${i * 15 - 105}) scale(1 .46) rotate(${i * 6 - 41})"><rect class="of-slab" x="-135" y="-135" width="270" height="270" stroke-width="6"/><circle r="106" stroke-width="3"/></g>`)}
   <g transform="translate(0 105) scale(1 .46)">${repeat(12, (i) => `<circle r="${i * 8}" stroke-width="4"/>`)}</g></g>`,
  };
  return `<div class="of-print of-print-${ref}" aria-hidden="true">
   <svg class="of-figure" viewBox="-240 -240 480 480" fill="none" stroke="currentColor">${designs[ref]()}</svg>
   <span>SK / ${ref}</span><b>${besoins[ref].titre}</b><i></i>
 </div>`;
}
export function catalogue({ products, corps, ech, extra }) {
  return `<div class="wrap offres">
 <div class="of-shop">
 <div class="of-index">
 <p class="of-kicker">Catalogue &nbsp;/&nbsp; ${products.length} offres</p>
 <h1>Votre priorité</h1>
 <nav class="of-picks" aria-label="Choisir un besoin">
 ${products.map((p) => `<a href="#offre-${p.num}" aria-controls="offre-${p.num}"><span>${p.num}</span>${besoins[p.num].choix}${arrow}</a>`).join('')}
 </nav>
 <select id="of-focus" aria-label="Choisir votre priorité">${products.map((p) => `<option value="offre-${p.num}">${p.num} · ${besoins[p.num].choix}</option>`).join('')}</select>
 </div>
 <div class="of-editions" aria-live="polite">
 ${products
   .map(
     (p) => `<section id="offre-${p.num}" class="of-edition">
 ${gravure(p.num)}
 <div class="of-description"><div><h2>${ech(p.nom)}</h2><p>${besoins[p.num].intro}</p></div>
 <div class="of-rate"><span>${ech(price(p))}</span>${cta('produits/' + p.num + '.html', 'Voir l’offre')}</div></div>
 </section>`,
   )
   .join('')}
 </div></div>
 <div class="of-notes"><p class="of-note">Tarifs indicatifs du programme au 18 novembre 2026, à confirmer sur devis.</p><a href="livrables.html">Voir les livrables ${arrow}</a></div>
 ${extra('Détail des offres et sources', corps, 'echelle')}
 </div>`;
}

export function produit({
  page,
  products,
  composantsDuProduit,
  byRepo,
  out,
  ech,
  summary,
  pathFor,
  ancre,
  inline,
  extra,
}) {
  const idx = products.findIndex((p) => p.num === page);
  const p = products[idx],
    next = products[(idx + 1) % products.length],
    entry = besoins[page];
  const [scope, limit] = p.livre.split('⚠');
  const cs = composantsDuProduit(page);
  const ff = out.familles.filter((f) => cs.some((c) => c.nom === byRepo[f.titre]));
  return `<div class="wrap offres">
 <nav class="of-route" aria-label="Parcours du catalogue"><a href="../catalogue.html#offre-${page}">← Catalogue</a><span>Offre ${page} / 0${products.length}</span></nav>
 <article class="of-file">
 <div class="of-bio"><p class="of-kicker">${ech(p.nom)}</p>
 <h1>${entry.choix}</h1>
 <p>${entry.geste}</p>
 <div class="of-basket"><div><span>Tarif indicatif</span><strong>${ech(price(p))}</strong></div>${cta(entry.lien, entry.action)}</div>
 </div>
 ${gravure(page)}
 </article>
 <div class="of-stats"><div><h2>Mesure et suivi</h2><p>${entry.preuve}</p></div>
 <div id="livre-par"><h2>Outils associés</h2>${cs.map((c) => `<a href="../${pathFor(c)}">${ech(summary(c)[0])}${arrow}</a>`).join('')}</div>
 <div id="livrables"><h2>Livrables possibles</h2>${ff.map((f) => `<a href="../livrables.html#${ancre(f.titre)}">${ech(f.titre)}${arrow}</a>`).join('') || '<p>À définir avec l’équipe au cadrage.</p>'}</div></div>
 ${extra('Périmètre de l’offre', `<p>${inline(scope)}${limit ? ' ' + ech(limit) : ''}</p><p>Les outils sont ceux du catalogue UPgraders. Les livrables indiqués dépendent des outils retenus et sont à confirmer au cadrage.</p>`, 'perimetre')}
 <a class="of-next" href="${next.num}.html"><span>Offre suivante / ${next.num}</span><b>${besoins[next.num].choix}</b>${arrow}</a>
 </div>`;
}

const image = (name, alt) => `<img src="visuels/orvelle/${name}.jpg" alt="${alt}">`;
function planche(index) {
  const sheets = [
    `<div class="of-layout">${image('affiche-ci', 'Affiche de Côte d’Ivoire')}${image('social-ci', 'Déclinaison au format carré')}${image('story-gh', 'Déclinaison verticale du Ghana')}</div>`,
    `<div class="of-book"><div>Orvelle <b>Guide de marque</b><i>01 / 03</i></div>${image('kv-master', 'Visuel maître de la campagne Orvelle')}</div>`,
    `<div class="of-markets">${['ci', 'sn', 'gh'].map((m, i) => `<div>${image('kv-' + m, 'Campagne Orvelle')}<b>${['Côte d’Ivoire', 'Sénégal', 'Ghana'][i]}</b></div>`).join('')}</div>`,
  ];
  return `<figure class="of-contact">
 <figcaption><span>Orvelle</span>Démo · Marque fictive</figcaption>
 ${sheets[index]}
 <a href="la-barre.html">Voir la revue dans La Barre ${arrow}</a>
 </figure>`;
}
function dossier(prod) {
  const rules = [...prod.regles.map((r) => r.exige), prod.regle_par_defaut].map((rule) =>
    [...rule.matchAll(/\[[^\]]*\]/g)].map((m) => JSON.parse(m[0])),
  );
  const titles = {
    asset: 'Visuel à valider',
    bat: 'Bon à tirer daté et signé',
    simulation: 'Simulation à l’échelle',
    situation: 'Mise en situation',
    storyboard: 'Storyboard',
    ouvert: 'Fichiers sources',
  };
  return `<div class="of-form">
 <label>Support<select id="support"><option>Production lourde</option><option>Réseaux sociaux / Visuel clé</option><option>Objet publicitaire</option><option selected>Autre support</option></select></label>
 <label>Étape<select id="timing"><option>Avant signature</option><option selected>Après signature</option></select></label>
 </div>
 <div class="of-checklist" data-rules='${JSON.stringify(rules)}'>
 ${prod.types.map((t) => `<label><input type="checkbox" value="${t.cle}"><span>${titles[t.cle] || t.nom}</span><small>${t.extensions}</small></label>`).join('')}</div>
 <div class="of-count"><output id="of-checked"></output><button type="button" id="of-clear">Tout décocher</button></div>
 <progress aria-label="Pièces réunies" value="0" max="4"></progress>`;
}
function csv(g, idx) {
  const file = encodeURIComponent(
    '\uFEFF' + g.colonnes.map((s) => '"' + s.replaceAll('"', '""') + '"').join(',') + '\r\n',
  );
  return `<a class="of-download" download="${g.fichier}" href="data:text/csv;charset=utf-8,${file}"><span>${['Briefs par projet', 'Cadrage par marché', 'Matrice de déploiement'][idx]}</span><small>CSV</small>${arrow}</a>`;
}
export function livraison({ out, corps, extra, ancre }) {
  const [prod, doc, march] = out.familles;
  const sections = corps.split(/<h2 id="[^"]+">[^<]+<\/h2>/).slice(1);
  const work = [
    dossier(prod),
    `<p>Choisissez le format selon l’usage du document.</p>${doc.formats.map((f, i) => `<div class="of-format"><b>${f.format}</b><span>${['Partager un manifeste, un guide de marque ou un audit.', 'Présenter un projet ou explorer un tableau de bord interactif.', 'Transmettre des données structurées à un autre outil.'][i]}</span></div>`).join('')}`,
    `<p>Identifiez ce qui change d’un pays à l’autre avant de décliner le visuel maître. Ces trois gabarits contiennent les en-têtes à remplir.</p>${march.gabarits.map(csv).join('')}`,
  ];
  return `<div class="wrap offres">
 <div class="of-header"><h1>Livrables</h1>
 <nav class="of-families" aria-label="Familles de livrables">
 ${out.familles.map((f, i) => `<a href="#${ancre(f.titre)}">${['Création', 'Stratégie', 'Multi-marchés'][i]}</a>`).join('')}
 </nav></div>
 ${out.familles
   .map(
     (f, i) => `<section class="of-family" id="${ancre(f.titre)}">
 <div class="of-desk"><div class="of-spec"><h2>${['Vérifier le dossier', 'Choisir le format', 'Préparer les marchés'][i]}</h2>${work[i]}</div>${planche(i)}</div>
 ${extra('Règles et formats · ' + f.titre, sections[i])}</section>`,
   )
   .join('')}
 </div>`;
}
