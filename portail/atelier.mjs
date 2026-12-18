import { ancre, inline } from './markdown.mjs';
const couches = {
  method: [
    'Méthode',
    'Cadrer',
    'Le diagnostic de marque fixe la direction du brief.',
    'ADVE-project',
    1,
  ],
  company: [
    'Entreprise',
    'Réunir',
    'UPgraders définit le périmètre et les responsabilités avec le client.',
    'galahad-landing',
    2,
  ],
  execution: [
    'Exécution',
    'Produire',
    'Galahad coordonne les agents. Radar suit les tâches.',
    'galahad',
    4,
  ],
  tools: [
    'Outils métier',
    'Décider',
    'Le directeur de création compare les pistes au brief et tranche dans La Barre.',
    'la-barre',
    3,
  ],
};
const fiches = {
  'ADVE-project': ['La Fusée', 'Relier le diagnostic de marque à la stratégie et aux opérations.', 1],
  'la-fusee-blueprint': ['La Fusée · Plans', 'Consulter les principes de conception de La Fusée.', 2],
  'indice-maturite': ['Indice ADVE', 'Évaluer sa maturité créative et conserver son bilan.', 1],
  'market-expansion-system': [
    'Multi-marchés',
    'Adapter une campagne à chaque pays en préservant la marque.',
    6,
  ],
  'galahad-landing': ['Galahad · Vitrine', 'Présenter les services de Galahad à un client.', 7],
  galahad: ['Galahad', 'Confier des procédures et des tâches de coordination à des agents.', 4],
  radar: ['Radar', 'Suivre les tâches et retrouver chaque événement du projet.', 2],
  talos: ['Talos', 'Surveiller l’installation et préparer les réparations.', 7],
  hulysse: ['Hulysse', 'Explorer les pistes d’amélioration de l’installation.', 6],
  danmem: ['Danmem', 'Partager le contexte et la mémoire entre les agents.', 9],
  'hermes-cockpit': ['Hermès', 'Piloter les services du serveur depuis un poste réservé.', 2],
  'la-barre': [
    'La Barre',
    'Examiner une version, préciser les corrections et signer le bon à tirer.',
    3,
  ],
  'Argos-studio': ['Argos Studio', 'Retrouver une campagne, ses créations et les preuves associées.', 1],
  'charadesign-generator': ['Atelier personnage', 'Passer de l’archétype au modèle et à ses vues.', 5],
  'generateur-approches': [
    'Approches publicitaires',
    'Explorer plusieurs angles pour une même campagne.',
    8,
  ],
  'character-engine': ['Moteur personnage', 'Définir les contraintes visuelles d’un personnage.', 7],
  datacollector: [
    'DataCollector',
    'Recueillir des observations publiques en conservant leur provenance.',
    9,
  ],
};
const offres = [
  ['Diagnostiquer', 'Repérer un premier levier de progrès.'],
  ['Auditer', 'Comparer les pratiques de création sur huit piliers.'],
  ['Tester', 'Mesurer le temps gagné sur une campagne pilote.'],
  ['Accélérer', 'Organiser une production à plus grande échelle.'],
  ['Opérer', 'Assurer la production continue des contenus.'],
  ['Étendre', 'Déployer une campagne dans plusieurs pays.'],
  ['Transformer', 'Repenser le fonctionnement de la direction créative.'],
];
const docs = {
  topologie: ['Déploiement', 'Où tourne chaque composant ?', 9],
  interfaces: ['Interfaces', 'Quelles données les outils échangent-ils ?', 4],
  maturite: ['Maturité', 'Quels outils étaient prêts à la clôture ?', 1],
  decisions: ['Décisions', 'Quels choix engagent plusieurs outils ?', 7],
  dispositif: ['Contrôles', 'Comment détecter les écarts entre code et documentation ?', 2],
  perimetre: ['Périmètre', 'Que couvre le programme ?', 6],
};
const num = (n) => String(n).padStart(2, '0');
const fleche =
  '<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>';
const lien = (url, txt, cl = 'go') => `<a class="${cl}" href="${url}">${txt}${fleche}</a>`;
const img = (src, alt = '', cl = '') => `<img class="${cl}" src="${src}.webp" alt="${alt}">`;
const tag = (t) => `<span class="tag">${t}</span>`;
const extra = (t, s, id = '') =>
  `<details class="fold" ${id ? 'id="' + id + '"' : ''}><summary>${t}</summary><div class="prose">${s}</div></details>`;
const head = (n, t, action = '') =>
  `<div class="heading"><div>${tag(n)}<h1>${t}</h1></div>${action}</div>`;

const cap = (label, title, sub) => `<div class="cap">${tag(label)}<h2>${title}</h2><p>${sub}</p></div>`;
const menus = [
  ['suite', 'La suite'],
  ['la-barre', 'La Barre'],
  ['catalogue', 'Catalogue'],
  ['livrables', 'Livrables'],
];
const phaseList = Object.keys(couches);
const pathFor = (c) => 'composants/' + ancre(c.nom) + '.html';
const summary = (c) => fiches[c.nom] || [c.nom, c.description.split('. ')[0], 8];
const stat = (c) =>
  ({ produit: 'Produit', utilisable: 'Utilisable', partiel: 'Partiel', 'a-qualifier': 'À qualifier' })[
    c.maturite
  ] || c.maturite;
const ribbon = (dir, index, title, url) =>
  `<a class="row" href="${url}"><small>${dir} ${index}</small><strong>${title}</strong>${fleche}</a>`;

export function presentation({
  fleet,
  lock,
  PRODUITS: products,
  LIVRABLES: out,
  ech,
  version,
  composantsDuProduit,
  DEPOT_DE_FAMILLE: byRepo,
}) {
  const all = fleet.composants;
  const data = [
    ['index.html', 'Shinkiro', 'Accueil'],
    ...menus.map(([url, n]) => [url + '.html', n, 'Navigation']),
    ...all.map((c) => [pathFor(c), summary(c)[0], couches[c.couche][0], c.nom + ' ' + summary(c)[1]]),
    ...products.map((p, i) => ['produits/' + p.num + '.html', p.nom, 'Catalogue', offres[i]?.join(' ')]),
    ...out.familles.map((f) => ['livrables.html#' + ancre(f.titre), f.titre, 'Livrables', f.quoi]),
    ...Object.entries(docs).map(([url, [n, t]]) => [url + '.html', n, 'Documentation', t]),
  ];

  return function render({ fichier, titre, sous, corps = '', profondeur = 0 }) {
    const base = '../'.repeat(profondeur),
      art = base + 'visuels/';
    const page = fichier.split('/').pop().slice(0, -5);
    const section = fichier.startsWith('composants/')
      ? 'suite'
      : fichier.startsWith('produits/')
        ? 'catalogue'
        : page;
    const module = (n) => img(art + 'module-' + n, '', 'object');
    const get = (k) => all.find((c) => c.nom === k);
    const item = (c, i) =>
      `<a class="entry" data-cat="${c.couche}" data-status="${c.maturite}" data-kind="${c.etage}" data-key="${ech(c.nom)}" href="${base + pathFor(c)}"><small>${num(i + 1)}</small>${module(summary(c)[2])}<div><strong>${summary(c)[0]}</strong><p>${summary(c)[1]}</p></div><span class="status ${c.maturite}">${stat(c)}</span>${fleche}</a>`;
    const brand = `<a href="${base}index.html" class="brand" aria-label="Shinkiro, accueil"><img src="${art}signe.svg" alt="" width="38" height="32">SHINKIRO</a>`;
    const listDocs = Object.entries(docs)
      .map(
        ([key, [n]]) =>
          `<a href="${base + key}.html" ${page === key ? 'aria-current="page"' : ''}>${n}</a>`,
      )
      .join('');
    function accueil() {
      return `<section class="cover">
 <img class="poster" src="${art}atelier.webp" width="1536" height="1024" fetchpriority="high" alt="Alexandre Djengue au dessin d’un robot dans l’atelier de Shinkiro.">
 <div id="prototype" hidden><div class="machine">${img(art + 'unite', 'Le prototype en pied, avec ses quatre parties assemblées')}</div><small>SHK—01 &nbsp; / &nbsp; Prototype</small></div><div class="coverin wrap">
 <div class="pitch">${tag('UPgraders  /  Direction de création')}
 <h1>Shinkiro</h1>
 <p>Du brief au bon à tirer, l’atelier de création d’UPgraders en Afrique francophone.</p>
 <div class="actions">${lien('suite.html', 'Explorer la suite')}${lien('la-barre.html', 'Essayer la revue', 'textlink')}</div></div>
 <button type="button" class="scan" aria-pressed="false" aria-controls="prototype"><svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="1.6" fill="none" aria-hidden="true"><path d="M2 8V3h6m8 0h6v5M2 16v5h6m8 0h6v-5M0 12h24"/><circle cx="12" cy="12" r="5"/></svg><span>Voir le robot</span></button></div>
 </section>
 <section class="wrap flow" id="les-quatre-couches"><div class="line"><h2>Le trajet du brief</h2><span class="track"><i></i><small>01 / 04</small></span></div>
 <div class="frames">${phaseList.map((key, i) => `<a href="#phase-${key}" aria-controls="phase-${key}">${img(art + 'phase-' + key)}<small>${num(i + 1)} / ${couches[key][0]}</small><strong>${couches[key][1]}${fleche}</strong></a>`).join('')}</div>
 <div aria-live="polite" class="notes">${phaseList.map((k) => `<div id="phase-${k}"><p>${couches[k][2]}</p>${lien(k === 'tools' ? 'la-barre.html' : pathFor(get(couches[k][3])), summary(get(couches[k][3]))[0], 'textlink')}</div>`).join('')}</div>
 </section>
 <section class="cream"><div class="wrap split"><div class="machine">${img(art + 'unite', 'Robot Shinkiro assemblé')}</div><div>
 ${cap('Dans l’atelier', 'Les rouages de Shinkiro', 'Une méthode de stratégie de marque, une équipe et des outils pour décider ensemble.')}
 ${ribbon('01', '/', all.length + ' composants', 'suite.html')}
 ${ribbon('02', '/', products.length + ' offres', 'catalogue.html')}
 ${ribbon('03', '/', 'Préparer une livraison', 'livrables.html')}
 </div></div></section>
 <div class="wrap last">${extra('La thèse du programme', corps.replace(/<h2[^>]*>.*?<\/h2>/, ''), 'la-these')}</div>`;
    }
    function suite() {
      const opts = (items) => items.map(([k, n]) => `<option value="${k}">${n}</option>`).join('');
      return `<div class="wrap">${head('Architecture  /  ' + all.length + ' composants', 'La suite', lien('#comparatif', 'Données techniques', 'textlink'))}
 <div class="atlas">
 <aside class="blueprint"><div class="line"><small>SHK — 01</small><small>Vue d’ensemble</small></div>
 <div class="machine">${img(art + 'unite', 'Vue en pied du robot Shinkiro')}
 ${phaseList.map((k, i) => `<button aria-label="${num(i + 1)} · ${couches[k][0]}" data-layer="${k}" aria-pressed="false">${num(i + 1)}</button>`).join('')}</div>
 <div class="meter" aria-live="polite">${tag('Système complet')}<p>Choisissez un repère pour isoler une couche.</p></div></aside>
 <section class="directory"><div class="tools">
 <input type="search" id="cherche" aria-label="Rechercher un composant" placeholder="Nom, outil ou fonction…">
 <select id="status" aria-label="Maturité">${opts([['', 'Maturité'], ...Array.from(new Set(all.map((c) => c.maturite))).map((k) => [k, stat({ maturite: k })])])}</select>
 <select id="kind" aria-label="Usage">${opts([
   ['', 'Usage'],
   ['reference', 'Autonome'],
   ['verse', 'Intégré'],
 ])}</select></div>
 <div class="switch filters"><button data-layer="" aria-pressed="true">Tous</button>${phaseList.map((k, i) => `<button data-layer="${k}" data-note="${couches[k][2]}" aria-pressed="false">${couches[k][0]}</button>`).join('')}</div>
 <div class="line count"><output id="total">${all.length} composants</output><button id="reset">Réinitialiser</button></div>
 <div class="entries">${all.map(item).join('')}</div></section>
 </div>
 <div class="last">${extra('Comparatif et ordre de construction', corps, 'comparatif')}</div></div>`;
    }
    function fiche() {
      const i = all.findIndex((c) => pathFor(c) === fichier),
        c = all[i],
        [name, desc, id] = summary(c),
        next = all[(i + 1) % all.length];
      const layers = all.filter((o) => o.couche === c.couche && o !== c).slice(0, 3);
      const prods = products.filter((p) => composantsDuProduit(p.num).includes(c));
      return `<div class="wrap"><div class="line crumb"><a href="../suite.html">← La suite</a><small>${num(i + 1)} / ${all.length}</small></div>
 <div class="spread"><div class="plate">${module(id)}<small>SHK / C–${num(i + 1)}</small></div>
 <div class="brief">${tag(couches[c.couche][0])}<h1>${name}</h1><p>${desc}</p>
 <dl><dt>Maturité</dt><dd>${stat(c)}</dd><dt>Usage</dt><dd>${c.etage === 'verse' ? 'Intégré à un autre outil' : 'Autonome'}</dd><dt>Déploiement</dt><dd>${ech(c.deploiement?.mode)}</dd></dl>
 ${page === 'la-barre' ? lien('../la-barre.html', 'Essayer la revue') : c.deploiement?.url ? lien(ech(c.deploiement.url), 'Accéder à l’outil') : lien('#reference', 'Consulter la fiche')}</div></div>
 <div class="related">${prods.length ? `<div><h2 id="offres">Offres associées</h2>${prods.map((p) => ribbon('', p.num, p.nom, '../produits/' + p.num + '.html')).join('')}</div>` : ''}
 <div><h2>${layers.length ? 'Dans la même couche' : 'Composant suivant'}</h2>${(layers.length ? layers : [next]).map((o, n) => ribbon('', num(n + 1), summary(o)[0], '../' + pathFor(o))).join('')}</div></div>
 <div class="last">${extra('Fiche technique · ' + ech(c.nom), corps, 'reference')}</div></div>`;
    }
    function catalogue() {
      return `<div class="wrap">${head('UPgraders  /  ' + products.length + ' offres', 'Catalogue', lien('livrables.html', 'Les livrables', 'textlink'))}
 <div class="offers"><div class="offerlist">${products.map((p, i) => `<a href="#offre-${p.num}"><small>${p.num}</small><span>${offres[i][0]}</span>${fleche}</a>`).join('')}</div>
 <div class="showcase">${products
   .map(
     (
       p,
       i,
     ) => `<section id="offre-${p.num}" class="exhibit"><div class="plate">${module(i + 1)}<small>UPG / ${p.num}</small></div>
 <div>${tag(p.prix)}<h2>${ech(p.nom)}</h2><p>${offres[i][1]}</p>${lien('produits/' + p.num + '.html', 'Voir l’offre')}</div></section>`,
   )
   .join('')}</div></div>
 <div class="last">${extra('Architecture commerciale et sources', corps, 'echelle')}</div></div>`;
    }
    function produit() {
      const i = products.findIndex((p) => p.num === page),
        p = products[i],
        next = products[(i + 1) % products.length],
        cs = composantsDuProduit(p.num);
      const families = out.familles.filter((f) => cs.some((c) => c.nom === byRepo[f.titre]));
      const [descr, limit] = p.livre.split('⚠');
      return `<div class="wrap"><div class="line crumb"><a href="../catalogue.html#offre-${page}">← Catalogue</a><small>${page} / ${num(products.length)}</small></div>
 <div class="spread"><div class="plate">${module(i + 1)}<small>UPG / ${page}</small></div>
 <div class="brief">${tag(offres[i][0])}<h1>${ech(p.nom)}</h1><p>${offres[i][1]}</p><strong class="price">${ech(p.prix)}</strong><p class="muted">${inline(descr)}</p>
 ${limit ? `<p class="warning">${ech(limit)}</p>` : ''}</div></div>
 <div class="related"><div><h2 id="livre-par">Outils mobilisés</h2>${cs.map(item).join('')}</div>
 <div><h2 id="livrables">Livrables associés</h2>${families.map((f) => ribbon('', '', f.titre, '../livrables.html#' + ancre(f.titre))).join('') || '<p>Livrables à préciser pour cette offre.</p>'}
 <p class="muted">Correspondances déduites des composants déclarés. Tarifs du catalogue de référence.</p></div></div>
 <div class="last">${ribbon('Suite', next.num, next.nom, next.num + '.html')}</div></div>`;
    }

    function revue() {
      return `<div class="wrap">${head('Direction de création  /  Démonstration', 'La Barre', lien('https://labarre.powerupgraders.com/', 'La Barre · Accès privé', 'textlink'))}
 <div class="review"><div class="workbench"><div class="line"><small>Atelier Shinkiro / Affiche</small><div class="switch"><button data-ver="1" aria-pressed="true">V1</button><button data-ver="2" aria-pressed="false">V2</button></div></div>
 <div class="workart"><div class="print">${img(art + 'phase-execution', 'Gros plan du robot en cours d’assemblage')}<b>Shinkiro</b><small>Studio UPgraders &nbsp; / &nbsp; Douala</small></div></div></div>
 <section class="verdict">${tag('Exercice de revue')}<h2>À toi de trancher.</h2>
 <h3>Brief</h3><p>Montrer le geste du concepteur et le robot sur une même affiche.</p>
 <h3>Décision <span id="current">/ V1</span></h3>
 <div class="actions"><button data-vote="no">À revoir</button><button data-vote="yes" class="go">Valider la piste</button></div>
 <p role="status" id="explain">Compare les deux versions. Chaque décision reste liée à son visuel.</p>
 <button class="clear" id="again">Recommencer</button></section></div>
 <div class="related"><div>${cap('Le poste de travail', 'Du brief au BAT', 'La Barre réunit la pièce, son contexte et les retours du client. Le bon à tirer reste une validation distincte.')}${lien('composants/la-barre.html', 'Fiche de La Barre', 'textlink')}</div><a href="visuels/la-barre.webp">${img(art + 'la-barre', 'Agrandir l’aperçu de la campagne fictive Orvelle')}</a></div>
 <div class="last">${extra('Responsabilités et limites de l’intégration', corps)}</div></div>`;
    }
    function livraison() {
      const [prod, doc, march] = out.familles;
      const sections = corps.split(/<h2 id="[^"]+">[^<]+<\/h2>/).slice(1);
      const names = ['Création', 'Stratégie', 'Multi-marchés'];
      const actions = ['Assembler le dossier', 'Choisir le format', 'Adapter la campagne'];
      const tasks = [...prod.regles.map((r) => r.exige), prod.regle_par_defaut].map((rule) =>
        [...rule.matchAll(/\[[^\]]*\]/g)].map((m) => JSON.parse(m[0])),
      );
      const work = [
        `<div class="tools"><select aria-label="Support" id="support"><option>Production lourde</option><option>Réseaux sociaux / Visuel clé</option><option>Objet publicitaire</option><option selected>Autre support</option></select>
 <select aria-label="Étape" id="timing"><option>Avant signature</option><option selected>Après signature</option></select></div>
 <div class="checklist" data-rules='${JSON.stringify(tasks)}'>${prod.types.map((t) => `<label><input type="checkbox" value="${t.cle}"><span><b>${t.cle === 'asset' ? 'Le visuel à valider' : t.cle === 'bat' ? 'Le bon à tirer' : t.nom}</b><small>${t.extensions}</small></span><span>${t.pour}</span></label>`).join('')}</div>
 <div class="line"><output id="checked"></output><button class="clear" id="empty">Tout décocher</button></div>`,
        doc.formats
          .map(
            (f, i) =>
              `<div class="format"><b>${f.format}</b><span>${['Manifestes, chartes et audits', 'Présentations et tableaux de bord', 'Calendriers et données structurées'][i]}</span></div>`,
          )
          .join(''),
        `<ol class="chain">${[...march.chaine.matchAll(/\d+\. \*\*(.*?)\*\*/g)].map((m) => `<li>${m[1]}</li>`).join('')}</ol>
 <h3>Gabarits à compléter</h3>${march.gabarits.map((g) => lien('data:text/csv;charset=utf-8,' + encodeURIComponent('\uFEFF' + g.colonnes.map((s) => '"' + s.replaceAll('"', '""') + '"').join(',') + '\r\n'), g.fichier, 'download').replace('<a ', '<a download="' + ech(g.fichier) + '" ')).join('')}`,
      ];
      return `<div class="wrap">${head('Livraison  /  UPgraders', 'Livrables')}
 <nav class="switch families">${out.familles.map((f, i) => `<a href="#${ancre(f.titre)}">${names[i]}</a>`).join('')}</nav>
 <div class="last">${out.familles.map((f, i) => `<section class="family" id="${ancre(f.titre)}"><div class="spread"><div class="plate">${module([8, 2, 6][i])}<small>LOT / ${num(i + 1)}</small></div><div class="deliver">${tag(f.titre)}<h2>${actions[i]}</h2>${work[i]}</div></div>${extra('Règles et formats · ' + f.titre, sections[i])}</section>`).join('')}</div></div>`;
    }
    function reference() {
      const [title, txt, obj] = docs[page];
      const strip = (s) => s.replace(/<[^>]+>/g, '').trim();
      const decision = page === 'decisions';
      const pattern = decision
        ? /<section id="([^"]+)">\s*<h1[^>]*>(.*?)<\/h1>/g
        : /<h2(?: id="([^"]+)")?>(.*?)<\/h2>/g;
      const parts = [...corps.matchAll(pattern)];
      const intro = corps.slice(0, parts[0]?.index).replace(/<h1[^>]*>.*?<\/h1>/, '');
      const findings = [
        'ADVE fournit la méthode. Galahad coordonne les agents. Shinkiro réunit l’ensemble.',
        'Argos Studio conserve les références. La Fusée les consulte depuis cette bibliothèque.',
        'Le rapprochement des moteurs concerne Talos et Hulysse. Galahad reste distinct.',
        'Un même écart peut avoir plusieurs causes. On le rattache à un projet et à un marché.',
        'Radar lit les décisions dans La Barre. Les retours restent privés.',
      ];
      const lines = parts.map(([match, key, label], i) => {
        const body = corps
          .slice(parts[i].index + match.length, parts[i + 1]?.index)
          .replace(/<\/section>\s*(<hr>)?\s*$/, '')
          .replace(/<hr>\s*$/, '');
        const id = key || ancre(strip(label));
        const detail = body.replace(
          /<h3 id="([^"]+)">(.*?)<\/h3>([\s\S]*?)(?=<h3 id=|$)/g,
          (_, anchor, topic, content) => extra(strip(topic), content, anchor),
        );
        const text = decision
          ? body.replace(/<h2[^>]*>.*?<\/h2>[\s\S]*/, '') +
            [...body.matchAll(/<h2[^>]*>(.*?)<\/h2>([\s\S]*?)(?=<h2|$)/g)]
              .map(([, t, s]) => extra(strip(t), s))
              .join('')
          : detail;
        return extra(
          `<span><small>${num(i + 1)}</small>${strip(label)}</span>`,
          (decision && findings[i] ? `<blockquote>${findings[i]}</blockquote>` : '') + text,
          id,
        );
      });
      const groups =
        page === 'maturite'
          ? ['produit', 'utilisable', 'partiel']
          : page === 'topologie'
            ? [...new Set(all.map((c) => c.deploiement.mode))]
            : [];
      const chart = groups
        .map((k) => {
          const subset = all.filter(
            (c) =>
              c[page === 'maturite' ? 'maturite' : 'deploiement'] === k ||
              (page === 'topologie' && c.deploiement.mode === k),
          );
          return extra(
            `<span><small>${num(subset.length)}</small>${k}<i style="--pct:${(100 * subset.length) / all.length}%"></i></span>`,
            subset.map(item).join(''),
          );
        })
        .join('');
      return `<div class="wrap library"><aside class="books">${tag('Documentation')}<nav>${listDocs}</nav>${module(obj)}</aside><section>
 ${head('Référence / ' + lock.releve_le, title)}
 <p class="question">${txt}</p>
 ${chart ? `<div class="chart">${chart}</div><h2>Notes de référence</h2>` : ''}
 <input type="search" id="find" placeholder="Filtrer les sujets…" aria-label="Filtrer les sujets">
 <div class="chapters">${lines.join('')}${extra(decision ? 'Règles de décision' : 'Contexte et sources', intro)}</div><output id="matches"></output>
 </section></div>`;
    }
    const view = fichier.startsWith('composants/')
      ? fiche
      : fichier.startsWith('produits/')
        ? produit
        : { index: accueil, suite, 'la-barre': revue, catalogue, livrables: livraison }[page] ||
          reference;
    return `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${ech(titre)} — Shinkiro</title><meta name="description" content="${ech(sous || titre)}">
<link rel="icon" href="${art}signe.svg"><link rel="stylesheet" href="${base}style.css?v=${version}">
<script defer src="${base}atelier.js?v=${version}"></script></head>
<body><a class="skip" href="#contenu">Aller au contenu</a>
<header><div class="wrap mast">${brand}<nav id="mainnav" aria-label="Navigation principale">
${menus.map(([url, n]) => `<a href="${base + url}.html" ${section === url ? 'aria-current="page"' : ''}>${n}</a>`).join('')}
<details class="dropdown"><summary>Documentation</summary><div>${listDocs}</div></details></nav>
<div class="utils"><button id="search" aria-label="Rechercher"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg><kbd>/</kbd></button><button id="menu" aria-expanded="false" aria-controls="mainnav">Menu</button></div></div></header>
<main id="contenu">${view()}</main>
<footer><div class="wrap line">${brand}<span>UPgraders · Programme clos le 18 novembre 2026</span><a href="#contenu">Retour en haut ↑</a></div></footer>
<dialog aria-label="Rechercher"><div class="line"><input aria-label="Rechercher dans Shinkiro" id="query" type="search" placeholder="Outil, offre, documentation…" autofocus><button aria-label="Fermer" id="close">×</button></div><div class="results">${data.map(([url, n, type, desc]) => `<a href="${base + url}" data-key="${ech(desc || '')}">${ech(n)}<small>${type}</small></a>`).join('')}</div><output></output></dialog>
</body></html>`;
  };
}
