(() => {
  const desk = document.querySelector('.rv');
  if (!desk) return;
  const steps = [...desk.querySelectorAll('.rv-stage')];
  const links = [...desk.querySelectorAll('.rv-nav a')];
  const enlarge = desk.querySelector('.rv-enlarge');
  const canvas = enlarge.querySelector('.rv-canvas');
  const zoom = enlarge.querySelector('.rv-zoom');
  function changeSize(event) {
    const image = canvas.firstElementChild;
    const rect = image.getBoundingClientRect();
    const expand = zoom.getAttribute('aria-pressed') !== 'true';
    const x = event.target === image ? event.offsetX : rect.width / 2;
    const y = event.target === image ? event.offsetY : rect.height / 2;
    zoom.setAttribute('aria-pressed', String(expand));
    canvas.classList.toggle('rv-zoomed', expand);
    if (expand) {
      canvas.style.setProperty('--rv-width', rect.width * 2 + 'px');
      canvas.scrollTo(x * 2 - canvas.clientWidth / 2, y * 2 - canvas.clientHeight / 2);
    } else canvas.style.removeProperty('--rv-width');
  }
  zoom.addEventListener('click', changeSize);
  enlarge.addEventListener('click', (event) => {
    if (event.target === enlarge || event.target === canvas) enlarge.close();
    else if (event.target === canvas.firstElementChild) changeSize(event);
  });
  const changeStep = (focus = false) => {
    if (enlarge.open) enlarge.close();
    const active = steps.find((s) => '#' + s.id === location.hash) || steps[0];
    steps.forEach((s) => {
      s.hidden = s !== active;
    });
    links.forEach((a) => {
      if (a.hash === '#' + active.id) a.setAttribute('aria-current', 'step');
      else a.removeAttribute('aria-current');
    });
    if (focus) {
      const current = links.find((a) => a.hasAttribute('aria-current'));
      current.focus({ preventScroll: true });
      if (desk.getBoundingClientRect().top < 0) desk.scrollIntoView({ block: 'start' });
    }
  };
  window.addEventListener('hashchange', () => changeStep());
  changeStep();

  const slider = desk.querySelector('.rv-slider');
  const range = slider.querySelector('input');
  function adjust() {
    const position = Number(range.value);
    slider.style.setProperty('--split', position + '%');
    slider.classList.toggle('rv-single', position === 100 || position === 0);
    range.setAttribute(
      'aria-valuetext',
      position === 100
        ? 'V1 seule'
        : position === 0
          ? 'V2 seule'
          : 'V1 à gauche sur ' + position + ' %, V2 à droite',
    );
    desk.querySelectorAll('[data-split]').forEach((b) => {
      b.setAttribute(
        'aria-pressed',
        String(
          Number(b.dataset.split) === position ||
            (b.dataset.split === '49' && position > 0 && position < 100),
        ),
      );
    });
  }
  range.addEventListener('input', () => {
    slider.classList.remove('rv-motion');
    adjust();
  });
  adjust();

  desk.addEventListener('click', (e) => {
    const action = e.target.closest('a,button');
    if (!action) return;
    if (action.matches('a') && (e.ctrlKey || e.shiftKey || e.metaKey || e.altKey)) return;
    if (action.matches('.rv-shot') && enlarge.showModal) {
      e.preventDefault();
      const art = action.querySelector('img').cloneNode(false);
      canvas.replaceChildren(art);
      canvas.classList.remove('rv-zoomed');
      canvas.style.removeProperty('--rv-width');
      zoom.setAttribute('aria-pressed', 'false');
      enlarge.showModal();
    } else if (action.matches('a[href^="#"]') && steps.some((s) => '#' + s.id === action.hash)) {
      e.preventDefault();
      if (action.matches('#marches .rv-action')) {
        const country = desk.querySelector('#marches [data-country][aria-pressed="true"]').dataset
          .country;
        desk.querySelector('#bat [data-country="' + (country === 'sn' ? 'sn' : 'ci') + '"]').click();
      }
      if (location.hash !== action.hash) history.pushState(null, '', action.hash);
      changeStep(true);
    } else if (action.hasAttribute('data-split')) {
      slider.classList.add('rv-motion');
      range.value = action.dataset.split;
      adjust();
    } else if (action.hasAttribute('data-country')) {
      const stage = action.closest('.rv-stage');
      const id = action.dataset.country;
      stage
        .querySelectorAll('[data-country]')
        .forEach((b) => b.setAttribute('aria-pressed', String(b === action)));
      stage.querySelectorAll('[data-visual],[data-note]').forEach((el) => {
        el.hidden = (el.dataset.visual || el.dataset.note) !== id;
      });
    }
  });
})();
