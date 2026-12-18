// Chaque composant a une silhouette géométrique dérivée de sa fonction.
const shapes = [
  '',
  'M-100 -90H100V90H-100Z',
  'M0 -118 A118 118 0 1 1 -1 -118Z',
  'M0 -130 120 80 -120 80Z',
  'M-100 -80 110 0 -100 80Z',
  'M-105 -85H105L137 0 105 85H-105L-137 0Z',
  'M0 0H128A128 128 0 1 1 0 -128Z',
  'M-96 -55 0 -110 96 -55V55L0 110 -96 55Z',
  'M-20 -130 20 -130 20 -20 130 -20V20H20V130H-20V20H-130V-20H-20Z',
  'M-100 0A100 100 0 0 1 100 0 A100 100 0 0 1 -100 0Z',
  'M-122 -72H122V72H-122Z',
  '',
  '',
  'M-95 75Q-145 -104 0 -105T95 75L0 110Z',
  'M0 -128 110 0 0 128 -110 0Z',
  'M-110 -90 110 -90 48 0 110 90 -110 90 -48 0Z',
  'M-100 -95H100V95H-100Z',
];
export function gravure(i, name) {
  const n = 18 + (i % 5);
  const segments = Array.from({ length: n }, (_, j) => {
    const t = j / (n - 1),
      x = 240 + 134 * (t - 0.5),
      y = 185 - 94 * (t - 0.5);
    return `<path d="${shapes[i] || shapes[2]}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(t * (41 + 17 * (i % 6))).toFixed(1)}) scale(${(1 - 0.48 * t).toFixed(3)})" fill="${j === n - 1 ? 'var(--red)' : 'var(--ink)'}" stroke="var(--paper)" stroke-width="2"/>`;
  }).join('');
  return `<figure class="stamp"><svg aria-hidden="true" viewBox="0 0 480 370">${segments}</svg>
 <figcaption>${name}<span>SHK — ${String(i + 1).padStart(2, '0')}</span></figcaption></figure>`;
}
