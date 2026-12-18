const sequence = [
  [
    'method',
    'Brief',
    'Stratégie de marque',
    'Changer les habitudes.',
    'On boit Orvelle au déjeuner. Comment lui faire une place dès le matin ?',
    '« Le premier zeste du jour. »',
    'Méthode ADVE',
    'composants/adve-project.html',
  ],
  [
    'company',
    'Équipe',
    'UPgraders',
    'Qui a le dernier mot ?',
    'Je fixe la règle de création avec l’équipe. Dans chaque pays, le client signe le bon à tirer de son affiche.',
    '« La canette se lit à trois mètres. »',
    'Les offres',
    'catalogue.html',
  ],
  [
    'execution',
    'Production',
    'Galahad',
    'Une idée, trois marchés.',
    'Les agents de Galahad coordonnent les tâches. L’équipe adapte les formats et la langue pour la Côte d’Ivoire, le Sénégal et le Ghana.',
    'Le titre anglais attend encore une décision.',
    'Les livrables',
    'livrables.html',
  ],
  [
    'tools',
    'Revue',
    'La Barre',
    'Pourquoi refuser la V1 ?',
    'La canette est floue. À trois mètres, la marque disparaît. La V2 rétablit sa lisibilité et devient la référence des trois marchés.',
    'L’affiche du Sénégal attend encore sa signature.',
    'Comparer les versions',
    'la-barre.html#maitre',
  ],
];
const scenes = [
  `<img class="street" loading="lazy" src="visuels/abidjan.webp" alt="Simulation de l’affiche Orvelle sur un boulevard d’Abidjan">`,
  `<div class="proofs"><img loading="lazy" src="visuels/orvelle/affiche-sn.jpg" alt="">
  <figure><img loading="lazy" src="visuels/orvelle/affiche-ci.jpg" alt="Épreuve de l’affiche ivoirienne d’Orvelle"><figcaption>CI — 4 × 3 m <b>BAT signé</b></figcaption></figure></div>`,
  `<div class="formats"><img loading="lazy" src="visuels/orvelle/social-ci.jpg" alt="Publication carrée pour la Côte d’Ivoire"><div><img loading="lazy" src="visuels/orvelle/story-gh.jpg" alt="Story en anglais pour le Ghana"></div></div>`,
  `<a class="duo" href="la-barre.html#maitre" aria-label="Ouvrir la comparaison en grand dans La Barre"><img loading="lazy" src="visuels/orvelle/kv-master-v1.jpg" alt="V1, la canette est floue"><img loading="lazy" src="visuels/orvelle/kv-master.jpg" alt="V2 corrigée, la marque est lisible"><span>V1</span><span>V2</span></a>`,
];
export function accueil({ corps, lien, extra, ribbon, products, all }) {
  return `<section class="front">
 <div class="inkprint"><img class="drawing" src="visuels/encre.webp" width="1448" height="1086" fetchpriority="high" alt="Alexandre Djengue trace au stylet les lignes du robot Shinkiro."></div>
 <div class="wrap front-layout">
 <div class="front-copy">
 <div class="edition"><span aria-hidden="true"></span>UPgraders <i></i> Douala, Cameroun</div>
 <h1><img src="visuels/lettres.svg" width="687" height="146" alt="Shinkiro"></h1>
 <p>J’ai conçu cet atelier pour diriger les campagnes d’UPgraders en Afrique francophone, du brief au bon à tirer.</p>
 ${lien('#phase-method', 'Suivre une campagne', 'go descend')}
 </div>
 <div class="credit"><strong>Alexandre Djengue</strong>Directeur de la création</div>
 </div></section>
 <section class="sequence" id="les-quatre-couches" aria-label="La campagne Orvelle">
 <div class="wrap">
 <div class="seqhead"><h2>Orvelle</h2><span>Démonstration · Marque et données fictives</span>
 <nav aria-label="Étapes de campagne">${sequence.map(([id, label], i) => `<a href="#phase-${id}" aria-controls="phase-${id}" ${i === 0 ? 'aria-current="step"' : ''}><small>0${i + 1}</small>${label}</a>`).join('')}</nav></div>
 <div class="panels">${sequence
   .map(
     (
       [id, label, who, title, body, decision, cta, url],
       i,
     ) => `<article class="scene" id="phase-${id}" aria-label="${label}" ${i ? 'hidden' : ''}>
 <div class="artwork">${scenes[i]}</div>
 <div class="story"><div class="frame-id">0${i + 1} / 04 <i></i> ${who}</div>
 <h3>${title}</h3>
 <p>${body}</p>
 <p class="verdict">${decision}</p>
 <div class="turn">${i === 3 ? lien(url, cta) : lien('#phase-' + sequence[i + 1][0], ['L’équipe', 'La production', 'La revue'][i], 'go forward') + lien(url, cta, 'cross')}</div>
 </div></article>`,
   )
   .join('')}</div></div></section>
 <section class="wrap outlinks">
 <a href="suite.html" aria-label="Explorer les outils"><img loading="lazy" width="1122" height="1402" src="visuels/eclate.webp" alt=""></a><div>
 <div class="edition"><span aria-hidden="true"></span>Au sein d’UPgraders</div>
 <h2>Dans l’atelier</h2>
 ${ribbon('01', '', 'Explorer les ' + all.length + ' composants', 'suite.html')}
 ${ribbon('02', '', 'Comparer les ' + products.length + ' offres', 'catalogue.html')}
 ${ribbon('03', '', 'Préparer une livraison', 'livrables.html')}
 ${extra('À l’origine de Shinkiro', corps.replace(/<h2[^>]*>.*?<\/h2>/, ''), 'la-these')}
 </div></section>`;
}
