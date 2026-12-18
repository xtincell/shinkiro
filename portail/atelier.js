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
  dialog = $('#lookup'),
  query = $('#query');
function toggle(on) {
  menu.setAttribute('aria-expanded', String(on));
  nav.classList.toggle('on', on);
  if (!on) docs.open = false;
}
menu.onclick = () => toggle(!nav.classList.contains('on'));
document.addEventListener('click', (e) => {
  if (
    (nav.contains(e.target) && e.target.closest('a')) ||
    (!nav.contains(e.target) && !menu.contains(e.target))
  )
    toggle(false);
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
  const hits = $$('#lookup .results a').filter((a) => !(a.hidden = !includes(a, query)));
  $('#lookup output').textContent = hits.length ? '' : 'Aucun résultat';
  $('#lookup .results').scrollTop = 0;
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
    !document.querySelector('dialog[open]') &&
    !e.target.matches('input,select,textarea')
  ) {
    e.preventDefault();
    $('#search').click();
  }
  if (e.target === query && ['Enter', 'ArrowDown'].includes(e.key)) {
    e.preventDefault();
    const a = $('#lookup .results a:not([hidden])');
    if (e.key === 'Enter') a?.click();
    else a?.focus();
  }
});

function reveal() {
  const el = document.getElementById(location.hash.slice(1));
  if ($('.sequence')) {
    const current = el?.matches('.scene') ? el : $('.scene');
    for (const panel of $$('.scene')) panel.hidden = panel !== current;
    for (const a of $$('.seqhead a'))
      a.setAttribute('aria-current', a.hash === '#' + current.id ? 'step' : 'false');
    if (el === current) $('.sequence').scrollIntoView();
  }
  for (let parent = el; parent; parent = parent.parentElement)
    if (parent.matches('details')) parent.open = true;
  if (el?.closest('details')) el.scrollIntoView();
}
reveal();
window.addEventListener('hashchange', reveal);
for (const a of $$('.seqhead a,.forward,.descend'))
  a.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || location.protocol === 'file:') return;
    e.preventDefault();
    if (location.hash !== a.hash) history.pushState(null, '', a.hash);
    reveal();
    if (a.matches('.forward,.descend'))
      $('.seqhead a[aria-current=step]').focus({ preventScroll: true });
  });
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
    $('.meter p').textContent = btn.dataset.note || 'Sélectionnez un repère pour filtrer les outils.';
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
