(() => {
  const root = document.querySelector('.offres');
  if (!root) return;
  const select = (s) => root.querySelector(s);
  const targets = [...root.querySelectorAll('.of-picks a,.of-families a')];
  const focus = select('#of-focus');
  function update(id) {
    const current = targets.find((a) => a.hash === '#' + id) || targets[0];
    for (const a of targets) {
      const chosen = a === current;
      document.getElementById(a.hash.slice(1)).hidden = !chosen;
      if (chosen) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    }
    if (focus) focus.value = current.hash.slice(1);
  }
  function activate(id) {
    update(id);
    if (location.protocol === 'file:') location.hash = id;
    else history.replaceState(history.state, '', '#' + id);
  }
  if (targets.length) {
    for (const link of targets)
      link.addEventListener('click', (event) => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        activate(link.hash.slice(1));
      });
    if (focus) focus.addEventListener('change', () => activate(focus.value));
    update(location.hash.slice(1));
    window.addEventListener('hashchange', () => update(location.hash.slice(1)));
  }
  const list = select('.of-checklist');
  if (!list) return;
  const rules = JSON.parse(list.dataset.rules);
  const boxes = [...list.querySelectorAll('input')];
  const timing = select('#timing'),
    support = select('#support');
  function tally() {
    const options = rules[support.selectedIndex];
    const keys = options[timing.selectedIndex] || options[0];
    const checked = boxes.filter((box) => {
      const required = keys.includes(box.value);
      box.closest('label').hidden = !required;
      return required && box.checked;
    }).length;
    select('progress').max = keys.length;
    select('progress').value = checked;
    select('#of-checked').textContent =
      checked +
      ' / ' +
      keys.length +
      (checked === keys.length
        ? ' · Dossier complet'
        : checked === 1
          ? ' · Pièce réunie'
          : ' · Pièces réunies');
  }
  function reset() {
    for (const box of boxes) box.checked = false;
    tally();
  }
  for (const box of boxes) box.onchange = tally;
  timing.onchange = support.onchange = select('#of-clear').onclick = reset;
  tally();
})();
