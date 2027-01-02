// The colour band on the homepage imprint list. Its top and bottom edges ride
// two springs of different stiffness, so it stretches as it travels, and every
// row shows only the slice of band that crosses it. The edge springs follow
// "Flowing Menu" from React Bits (David Haz, MIT + Commons Clause).
// With a mouse the band goes to the hovered row; on touch screens it follows
// the row nearest the middle of the screen.
const list = document.querySelector<HTMLElement>('[data-flow]');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (list) {
  const rows = [...list.querySelectorAll<HTMLElement>('[data-flow-row]')].map((row) => ({
    row,
    band: row.querySelector<HTMLElement>('[data-flow-band]')!,
    track: row.querySelector<HTMLElement>('[data-flow-track]')!,
    x: 0,
  }));
  const band = { top: 0, bottom: 0, vTop: 0, vBottom: 0 };
  let target = 0;
  let frame = 0;
  let last = 0;
  let visible = false;
  const height = () => rows[0].row.offsetHeight;

  const tick = (time: number) => {
    frame = 0;
    const dt = Math.min(0.04, (time - last) / 1000);
    last = time;
    const h = height();
    const top = target * h;
    const bottom = top + h;
    if (reduce) Object.assign(band, { top, bottom, vTop: 0, vBottom: 0 });
    else {
      const down = top + bottom > band.top + band.bottom;
      const steps = 8;
      for (let i = 0; i < steps; i++) {
        const d = dt / steps;
        const wTop = down ? 11 : 21;
        const wBottom = down ? 21 : 11;
        band.vTop += (-wTop * wTop * (band.top - top) - 1.7 * wTop * band.vTop) * d;
        band.vBottom += (-wBottom * wBottom * (band.bottom - bottom) - 1.7 * wBottom * band.vBottom) * d;
        band.top += band.vTop * d;
        band.bottom += band.vBottom * d;
      }
    }
    rows.forEach((item, i) => {
      const from = Math.max(0, band.top - i * h);
      const to = Math.max(0, (i + 1) * h - band.bottom);
      const shown = from + to < h;
      item.band.style.clipPath = shown ? `inset(${from.toFixed(1)}px 0 ${to.toFixed(1)}px)` : 'inset(0 0 100%)';
      if (shown && !reduce) {
        const part = item.track.scrollWidth / 2;
        item.x = (item.x - dt * 46) % part;
        item.track.style.transform = `translate3d(${item.x.toFixed(2)}px, 0, 0)`;
      }
    });
    const settled = Math.abs(band.top - top) < 0.5 && Math.abs(band.vTop) < 2;
    if (visible && !(reduce && settled)) frame = requestAnimationFrame(tick);
  };
  const wake = () => { if (!frame && visible) { last = performance.now(); frame = requestAnimationFrame(tick); } };
  const aim = (i: number) => { target = i; wake(); };

  list.toggleAttribute('data-live', true);
  band.bottom = height();
  rows.forEach(({ row }, i) => {
    row.addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse') aim(i); });
    row.addEventListener('focusin', () => aim(i));
  });
  if (matchMedia('(hover: none)').matches) {
    addEventListener('scroll', () => {
      if (!visible) return;
      const y = innerHeight * 0.5 - list.getBoundingClientRect().top;
      aim(Math.min(rows.length - 1, Math.max(0, Math.floor(y / height()))));
    }, { passive: true });
  }
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake(); }).observe(list);
}

export {};
