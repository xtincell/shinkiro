'use strict';
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const normalize = (s) =>
  s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[-_]/g, ' ').trim();
const includes = (el, q) =>
  normalize(el.textContent + ' ' + (el.dataset.key || '')).includes(normalize(q.value));
const menu = $('#menu'),
  nav = $('#mainnav'),
  docs = $('.dropdown'),
  dialog = $('dialog'),
  query = $('#query');
function toggle(on) {
  menu.setAttribute('aria-expanded', String(on));
  nav.classList.toggle('on', on);
  if (!on) docs.open = false;
}
menu.onclick = () => toggle(!nav.classList.contains('on'));
document.addEventListener('click', (e) => {
  if (!nav.contains(e.target) && !menu.contains(e.target)) toggle(false);
});
$('#search').onclick = () => {
  toggle(false);
  dialog.showModal();
  query.select();
};
$('#close').onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (e.target === dialog || e.target.closest('a')) dialog.close();
};
query.oninput = () => {
  const hits = $$('.results a').filter((a) => !(a.hidden = !includes(a, query)));
  $('dialog output').textContent = hits.length ? '' : 'Aucun résultat';
  $('.results').scrollTop = 0;
};
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !dialog.open) {
    if (docs.open) {
      docs.open = false;
      $('.dropdown summary').focus();
    } else if (nav.classList.contains('on')) {
      toggle(false);
      menu.focus();
    }
  }
  if (
    e.key === '/' &&
    !e.altKey &&
    !e.ctrlKey &&
    !e.metaKey &&
    !e.target.matches('input,select,textarea')
  ) {
    e.preventDefault();
    $('#search').click();
  }
  if (e.target === query && ['Enter', 'ArrowDown'].includes(e.key)) {
    e.preventDefault();
    const a = $('.results a:not([hidden])');
    if (e.key === 'Enter') a?.click();
    else a?.focus();
  }
});
const tabs = ['.frames a', '.offerlist a', '.families a'];
function reveal() {
  const id = location.hash.slice(1);
  const el = document.getElementById(id);
  if ($('.track')) {
    const current = Math.max(
      0,
      $$('.frames a').findIndex((a) => a.hash === location.hash),
    );
    $('.track small').textContent = '0' + (current + 1) + ' / 04';
    $('.track').style.setProperty('--step', current);
  }
  for (const set of tabs) {
    const links = $$(set);
    const selected = links.find((a) => a.hash === location.hash) || links[0];
    for (const a of links) {
      const active = a === selected;
      a.setAttribute('aria-current', active ? 'step' : 'false');
      $(a.hash).hidden = !active;
    }
  }
  if (el) {
    for (let parent = el; parent; parent = parent.parentElement)
      if (parent.matches('details')) parent.open = true;
  }
}
reveal();
window.addEventListener('hashchange', reveal);
for (const link of $$(tabs.join(',')))
  link.onclick = (e) => {
    if (e.ctrlKey || e.shiftKey || e.altKey || e.metaKey) return;
    e.preventDefault();
    if (location.protocol !== 'file:') history.replaceState(null, '', link.hash);
    else location.hash = link.hash;
    reveal();
    const panel = $(link.hash);
    if (innerWidth < 820 && link.closest('.offerlist,.frames'))
      panel.scrollIntoView({ block: 'nearest' });
  };
if ($('.scan')) {
  $('.scan').onclick = () => {
    const art = $('#prototype');
    art.hidden = !art.hidden;
    $('.scan').setAttribute('aria-pressed', String(!art.hidden));
    $('.scan span').textContent = art.hidden ? 'Voir le robot' : 'Voir l’atelier';
  };
}
if ($('#cherche')) {
  let layer = '';
  const q = $('#cherche'),
    m = $('#status'),
    kind = $('#kind');
  function filter() {
    $$('.atlas [data-layer]').forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.layer === layer)),
    );
    const count = $$('.entries .entry').filter(
      (a) =>
        !(a.hidden =
          !includes(a, q) ||
          (layer && a.dataset.cat !== layer) ||
          (m.value && a.dataset.status !== m.value) ||
          (kind.value && a.dataset.kind !== kind.value)),
    ).length;
    $('#total').textContent = count ? count + ' composant' + (count === 1 ? '' : 's') : 'Aucun résultat';
    const btn = $('.filters [data-layer="' + layer + '"]');
    $('.meter .tag').textContent = layer ? btn.textContent : 'Système complet';
    $('.meter p').textContent = btn.dataset.note || 'Choisissez un repère pour isoler une couche.';
  }
  $$('.atlas [data-layer]').forEach(
    (b) =>
      (b.onclick = () => {
        layer = layer === b.dataset.layer ? '' : b.dataset.layer;
        filter();
      }),
  );
  q.oninput = m.onchange = kind.onchange = filter;
  $('#reset').onclick = () => {
    layer = q.value = m.value = kind.value = '';
    filter();
  };
  filter();
}
if ($('.review')) {
  let v = '1',
    votes = {};
  const art = $('.print img');
  function update() {
    art.src = 'visuels/' + (v === '1' ? 'phase-execution' : 'atelier') + '.webp';
    art.alt =
      v === '1' ? 'Le robot en cours d’assemblage' : 'Le concepteur trace les plans devant le robot';
    $('#current').textContent = '/ V' + v;
    $$('[data-ver]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.ver === v)));
    $$('[data-vote]').forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.vote === votes[v])),
    );
    const yes = votes[v] === 'yes';
    $('#explain').textContent = !votes[v]
      ? 'Compare les deux versions. Chaque décision reste liée à son visuel.'
      : v === '1'
        ? yes
          ? 'Piste retenue. Le geste du concepteur manque encore au brief. Compare avec la V2.'
          : 'À revoir. La V1 montre la machine seule. Observe le changement sur la V2.'
        : yes
          ? 'Piste retenue. Le geste et le robot sont visibles. La production devra encore valider le BAT.'
          : 'À revoir. La V2 réunit les deux éléments du brief. Quel détail reste à préciser ?';
  }
  $$('[data-ver]').forEach(
    (b) =>
      (b.onclick = () => {
        v = b.dataset.ver;
        update();
      }),
  );
  $$('[data-vote]').forEach(
    (b) =>
      (b.onclick = () => {
        votes[v] = b.dataset.vote;
        update();
      }),
  );
  $('#again').onclick = () => {
    v = '1';
    votes = {};
    update();
  };
  update();
}
if ($('.checklist')) {
  const rules = JSON.parse($('.checklist').dataset.rules);
  const boxes = $$('.checklist input');
  function total() {
    const req = rules[$('#support').selectedIndex];
    const keys = req[$('#timing').selectedIndex] || req[0];
    let count = 0;
    for (const box of boxes) {
      box.closest('label').hidden = !keys.includes(box.value);
      if (keys.includes(box.value) && box.checked) count++;
    }
    $('#checked').textContent =
      count + ' / ' + keys.length + (count === keys.length ? ' · Dossier complet' : ' pièces réunies');
  }
  $('#support').onchange = $('#timing').onchange = () => {
    boxes.forEach((b) => (b.checked = false));
    total();
  };
  boxes.forEach((b) => (b.onchange = total));
  $('#empty').onclick = () => {
    boxes.forEach((b) => (b.checked = false));
    total();
  };
  total();
}
if ($('#find')) {
  const find = $('#find');
  find.oninput = () => {
    const found = $$('.chapters>.fold').filter((ch) => !(ch.hidden = !includes(ch, find)));
    $('#matches').textContent = found.length ? '' : 'Aucun sujet trouvé.';
  };
}
if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
  const stage = $('.blueprint .machine');
  if (stage) {
    const art = stage.querySelector('img');
    stage.onpointermove = (e) => {
      if (e.pointerType === 'mouse') {
        const pos = stage.getBoundingClientRect();
        art.style.translate =
          ((e.clientX - pos.x) / pos.width - 0.5) * 14 +
          'px ' +
          ((e.clientY - pos.y) / pos.height - 0.5) * 10 +
          'px';
      }
    };
    stage.onpointerleave = () => (art.style.translate = '0 0');
  }
}

for (const box of $$('.table-enveloppe')) {
  box.tabIndex = 0;
  box.setAttribute('role', 'region');
  box.setAttribute('aria-label', 'Tableau défilant');
}
