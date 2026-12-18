// Source des décisions et des pièces : xtincell/la-barre, vitrine/demo/base-fictive.json
// et outils/vitrine-base.mjs. La démonstration est en lecture seule.
const arrow =
  '<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 12h19m-8-8 8 8-8 8"/></svg>';
const expand =
  '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 10V3h7m4 0h7v7m0 4v7h-7m-4 0H3v-7"/></svg>';

const works = {
  'kv-master-v1': 'Orvelle Zeste, V1. Canette sombre et floue au premier plan.',
  'kv-master': 'Orvelle Zeste, V2. La lumière fait ressortir la marque sur la canette verte.',
  'kv-ci': 'Visuel ivoirien en français, identique au visuel maître.',
  'kv-sn': 'Visuel sénégalais portant la mention « Boisson aromatisée — sans sucres ajoutés ».',
  'kv-gh': 'Visuel ghanéen. L’accroche est traduite en anglais, « First zest of the day ».',
  'affiche-ci': 'Affiche 4 × 3 de Côte d’Ivoire avec la canette de 33 cl.',
  'affiche-sn': 'Affiche 4 × 3 du Sénégal avec la mention « Boisson aromatisée — sans sucres ajoutés ».',
  'social-ci': 'Publication carrée ivoirienne, « Le premier zeste du jour ».',
  'social-gh': 'Publication carrée ghanéenne en anglais.',
  'story-gh': 'Story verticale pour le Ghana en anglais.',
};
const local = (key) => 'visuels/orvelle/' + key + '.jpg';
const shot = (key) => `<img src="${local(key)}" alt="${works[key]}" draggable="false">`;
const art = (key) =>
  `<a class="rv-shot" href="${local(key)}" target="_blank" rel="noopener" aria-label="Agrandir. ${works[key]}">${shot(key)}<span>${expand}</span></a>`;
const next = (href, title) => `<a class="rv-action" href="${href}">${title}${arrow}</a>`;
const countries = { ci: 'Côte d’Ivoire', sn: 'Sénégal', gh: 'Ghana' };
const countrySelect = (stage, keys) => `<div class="rv-choices" role="group" aria-label="Marché">
 ${keys.map((k, i) => `<button type="button" data-country="${k}" aria-controls="${stage}-${k}" aria-pressed="${!i}">${countries[k]}</button>`).join('')}
</div>`;
const scenes = [
  {
    key: 'maitre',
    name: 'Visuel maître',
    visual: `<div class="rv-slider" style="--split:49%">
     ${shot('kv-master')}${shot('kv-master-v1')}
     <span class="rv-guide" aria-hidden="true"><span><svg width="26" height="16" viewBox="0 0 26 16" fill="none" stroke="currentColor" stroke-width="2"><path d="m8 2-6 6 6 6m10-12 6 6-6 6"/></svg></span></span>
     <input aria-label="Comparer la V1 à gauche et la V2 à droite" type="range" min="0" max="100" value="49" aria-valuetext="Vue comparée">
    </div>
    <div class="rv-choices rv-versions" role="group" aria-label="Affichage">
      <button type="button" data-split="100" aria-pressed="false">V1 <span>À revoir</span></button>
      <button type="button" data-split="49" aria-pressed="true">Comparer</button>
      <button type="button" data-split="0" aria-pressed="false">V2 <span>Validée</span></button>
    </div>`,
    copy: `<div class="rv-chapter"><span class="rv-kicker">01 / Direction artistique</span>
      <h2>Lire Orvelle à&nbsp;trois mètres.</h2>
      <p>Sur la V1, le nom se perd dans l’ombre. En V2, l’équipe ajuste la netteté et éclaire la canette.</p>
      <dl class="rv-log">
        <div><dt>26 oct.</dt><dd>V1 à retravailler</dd></div>
        <div><dt>29 oct.</dt><dd>V2 validée pour les trois marchés</dd></div>
      </dl>
      ${next('#marches', 'Voir les adaptations')}
    </div>`,
  },
  {
    key: 'marches',
    name: 'Marchés',
    visual:
      ['ci', 'sn', 'gh']
        .map((k, i) => `<div data-visual="${k}" ${i ? 'hidden' : ''}>${art('kv-' + k)}</div>`)
        .join('') + countrySelect('marches', ['ci', 'sn', 'gh']),
    copy: `<div class="rv-chapter"><span class="rv-kicker">02 / Adaptation par marché</span>
      <h2>Une idée, trois marchés.</h2>
      <div class="rv-changes" aria-live="polite">
       <div id="marches-ci" data-note="ci">
        <p>La Côte d’Ivoire reprend le visuel maître tel quel. L’accroche et la référence produit restent inchangées.</p>
        <strong>Validé le 5 novembre</strong>
       </div>
       <div id="marches-sn" data-note="sn" hidden>
        <p>Pour le Sénégal, l’équipe ajoute la mention « Boisson aromatisée — sans sucres ajoutés ». La réglementation locale l’impose.</p>
        <strong>Validé le 5 novembre</strong>
       </div>
       <div id="marches-gh" data-note="gh" hidden>
        <p>Le brief ghanéen prévoyait de changer la référence produit. L’équipe a aussi traduit l’accroche en anglais.</p>
        <strong class="rv-pending">Traduction à faire valider</strong>
       </div>
      </div>
      ${next('#bat', 'Vérifier les bons à tirer')}
    </div>`,
  },
  {
    key: 'bat',
    name: 'Bon à tirer',
    visual:
      ['ci', 'sn']
        .map((k, i) => `<div data-visual="${k}" ${i ? 'hidden' : ''}>${art('affiche-' + k)}</div>`)
        .join('') + countrySelect('bat', ['ci', 'sn']),
    copy: `<div class="rv-chapter"><span class="rv-kicker">03 / Affiches 4 × 3</span>
      <h2>Feu vert pour l’impression&#8239;?</h2>
      <div class="rv-changes" aria-live="polite">
       <div id="bat-ci" data-note="ci">
        <p>Le visuel ivoirien est validé le 8 novembre. Margaux Tilleul signe le bon à tirer le lendemain.</p>
        <strong>BAT signé · Impression autorisée</strong>
       </div>
       <div id="bat-sn" data-note="sn" hidden>
        <p>Au Sénégal, le visuel est validé le 10 novembre. Le bon à tirer attend toujours une signature.</p>
        <strong class="rv-pending">Impression suspendue</strong>
       </div>
      </div>
      ${next('livrables.html', 'Voir les livrables')}
    </div>`,
  },
];

export function revue({ corps }) {
  return `<div class="wrap rv">
    <div class="rv-top">
      <h1>La Barre</h1>
      <div class="rv-client"><strong>Campagne Orvelle Zeste</strong><span>Démonstration · Marque et données fictives</span></div>
      <nav class="rv-nav" aria-label="Étapes de la revue">${scenes.map(({ key, name }, i) => `<a href="#${key}" ${i ? '' : 'aria-current="step"'}><span>0${i + 1}</span> ${name}</a>`).join('')}</nav>
    </div>
    ${scenes
      .map(
        (
          { key, name, visual, copy },
          i,
        ) => `<section class="rv-stage" id="${key}" aria-label="${name}" ${i ? 'hidden' : ''}>
      <div class="rv-view">${visual}</div>
      ${copy}
    </section>`,
      )
      .join('')}
    <div class="rv-more">
      <details>
        <summary>Formats sociaux</summary>
        <div class="rv-prints">
         ${[
           ['social-ci', 'Côte d’Ivoire · 1:1'],
           ['social-gh', 'Ghana · 1:1'],
           ['story-gh', 'Ghana · 9:16'],
         ]
           .map(([key, title]) => `<figure>${art(key)}<figcaption>${title}</figcaption></figure>`)
           .join('')}
        </div>
      </details>
      <details>
        <summary>Dans les coulisses de La Barre</summary>
        <div class="prose">${corps}</div>
      </details>
      <div class="rv-links">
       <a href="composants/la-barre.html">Fiche de La Barre ${arrow}</a>
       <a href="https://la-barre-vitrine.powerupgraders.com/vitrine/demo/index.html">Ouvrir la démonstration complète ${arrow}</a>
      </div>
    </div>
    <dialog class="rv-enlarge" aria-label="Visuel agrandi">
      <div class="rv-full">
        <button type="button" class="rv-zoom" aria-pressed="false">Zoom ×2 ${expand}</button>
        <form method="dialog"><button type="submit" autofocus>Fermer <svg aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" width="22" height="22" viewBox="0 0 24 24"><path d="M4 4L20 20M20 4L4 20"/></svg></button></form>
      </div>
      <div class="rv-canvas"></div>
    </dialog>
  </div>`;
}
