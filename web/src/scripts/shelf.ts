// The homepage journal shelf: books stand side by side with their imprint-
// coloured spines showing, one is pulled out to face the reader, and the same
// books rearrange into a wall of covers. Motion supplies the springs.
// Without this script the list is a plain grid of covers.
import { animate } from 'motion';

type Pose = { x: number; y: number; a: number; s: number; o: number; c: number };
const ANGLE = 64;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const root = document.querySelector<HTMLElement>('[data-shelf]');
if (root) start(root);

function start(root: HTMLElement) {
  const stage = root.querySelector<HTMLElement>('[data-stage]')!;
  const books = [...stage.querySelectorAll<HTMLElement>('[data-book]')];
  const links = books.map((book) => book.querySelector<HTMLAnchorElement>('a')!);
  const pills = [...root.querySelectorAll<HTMLButtonElement>('[data-filter]')];
  const toggle = root.querySelector<HTMLButtonElement>('[data-wall]')!;
  const arrows = [...root.querySelectorAll<HTMLButtonElement>('[data-step]')];
  const card = root.querySelector<HTMLElement>('[data-card]')!;
  const fields = Object.fromEntries([...card.querySelectorAll<HTMLElement>('[data-field]')].map((el) => [el.dataset.field!, el]));

  let order = books.map((_, i) => i);      // books in view, in shelf order
  let slot = books.map((_, i) => i);       // position of each book in `order`, or -1
  let wall = false;
  let place = 0;                           // continuous position along the shelf
  let chosen = -1;                         // index into `order`
  let blend = 1;                           // 0 = old layout, 1 = current layout
  let from: Pose[] = [];
  let now: Pose[] = books.map(() => ({ x: 0, y: 0, a: 0, s: 1, o: 0, c: 0 }));
  let W = 0, cw = 0, full = 0, ch = 0, grow = 1, cols = 1, cell = 0, gapX = 0, gapY = 0, left = 0;
  let slide: { stop(): void } | undefined;
  let morph: { stop(): void } | undefined;

  const shelfHeight = () => ch * grow + 28;
  function measure() {
    W = stage.clientWidth;
    cw = clamp(W * 0.122, 104, W > 1640 ? 200 : 176);
    grow = W < 640 ? 1.75 : 1.46;
    ch = cw * 1.415;
    // Books are laid out at their largest size and scaled down, so the front cover stays sharp.
    full = cw * grow;
    stage.style.setProperty('--book', `${full}px`);
    // The wall keeps the page margins of the text above it.
    const column = root.querySelector('.hero__top')!;
    const pad = getComputedStyle(column);
    left = column.getBoundingClientRect().left - stage.getBoundingClientRect().left + parseFloat(pad.paddingLeft);
    const inner = column.clientWidth - parseFloat(pad.paddingLeft) - parseFloat(pad.paddingRight);
    gapX = W < 640 ? 14 : 24;
    gapY = W < 640 ? 100 : 98;
    cols = W < 640 ? 3 : W < 1024 ? 6 : 8;
    cell = (inner - gapX * (cols - 1)) / cols;
  }
  const wallHeight = () => Math.ceil(order.length / cols) * (cell * 1.415 + gapY) + 8;

  function pose(i: number): Pose {
    const at = slot[i];
    if (at < 0) return { ...now[i], s: 0.6, o: 0 };
    if (wall) {
      const s = cell / full;
      return { x: left + (at % cols) * (cell + gapX) + cell / 2, y: Math.floor(at / cols) * (cell * 1.415 + gapY) + cell * 1.415, a: 0, s, o: 1, c: 1 };
    }
    const d = at - place;
    const t = clamp(Math.abs(d), 0, 1);
    const reach = Math.min(Math.abs(d), 1) * cw * (grow / 2 + 0.44) + Math.max(Math.abs(d) - 1, 0) * cw * 0.63;
    return { x: W / 2 + Math.sign(d) * reach + t * cw * 0.07, y: shelfHeight() - 14, a: ANGLE * t, s: mix(1, 1 / grow, t), o: 1, c: 0 };
  }

  function paint() {
    books.forEach((book, i) => {
      const goal = pose(i);
      let p = goal;
      if (blend < 1 && from[i]) {
        const order01 = Math.max(slot[i], 0) / books.length;
        const k = clamp(blend * 1.5 - order01 * 0.5, 0, 1.1);
        const f = from[i];
        p = { x: mix(f.x, goal.x, k), y: mix(f.y, goal.y, k), a: mix(f.a, goal.a, k), s: mix(f.s, goal.s, k), o: clamp(mix(f.o, goal.o, k), 0, 1), c: clamp(mix(f.c, goal.c, k), 0, 1) };
      }
      now[i] = p;
      book.style.transform = `translate3d(${(p.x - full / 2).toFixed(2)}px, ${(p.y - full * 1.415).toFixed(2)}px, 0) perspective(1600px) rotateY(${p.a.toFixed(2)}deg) scale(${p.s.toFixed(4)})`;
      book.style.opacity = p.o.toFixed(3);
      book.style.visibility = p.o < 0.01 || p.x < -cw * 2 || p.x > W + cw * 2 ? 'hidden' : 'visible';
      book.style.zIndex = String(wall ? 1 : 100 - Math.round(Math.abs(slot[i] - place)));
      book.style.setProperty('--cap', p.c.toFixed(3));
      book.style.setProperty('--inv', (1 / p.s).toFixed(4));
    });
  }

  function choose(index: number) {
    index = clamp(index, 0, order.length - 1);
    arrows.forEach((b) => { b.disabled = wall || (b.dataset.step === '-1' ? index === 0 : index === order.length - 1); });
    const book = books[order[index]];
    if (index === chosen && book.hasAttribute('data-front')) return;
    chosen = index;
    books.forEach((b) => b.toggleAttribute('data-front', b === book));
    root.style.setProperty('--tint', `var(--imprint-${book.dataset.imprint})`);
    for (const key of ['imprint', 'name', 'status']) fields[key].textContent = book.querySelector(`[data-${key === 'imprint' ? 'label' : key}]`)!.textContent;
    (fields.link as HTMLAnchorElement).href = links[order[index]].href;
    if (!reduce) animate(card, { opacity: [0, 1], y: [8, 0], filter: ['blur(4px)', 'blur(0px)'] }, { duration: 0.32, ease: 'easeOut' });
  }

  function go(index: number, velocity = 0) {
    index = clamp(index, 0, order.length - 1);
    choose(index);
    slide?.stop();
    if (reduce) { place = index; paint(); return; }
    slide = animate(place, index, { type: 'spring', stiffness: 170, damping: 26, velocity, onUpdate: (v) => { place = v; paint(); } });
  }

  function relayout(instant = false) {
    from = now.map((p) => ({ ...p }));
    morph?.stop();
    stage.style.height = `${wall ? wallHeight() : shelfHeight()}px`;
    if (instant || reduce) { blend = 1; paint(); return; }
    blend = 0;
    morph = animate(0, 1, { type: 'spring', duration: 0.95, bounce: 0.14, onUpdate: (v) => { blend = v; paint(); }, onComplete: () => { blend = 1; paint(); } });
  }

  function filter(imprint: string) {
    pills.forEach((pill) => pill.setAttribute('aria-pressed', String(pill.dataset.filter === imprint)));
    order = books.map((_, i) => i).filter((i) => !imprint || books[i].dataset.imprint === imprint);
    slot = books.map((_, i) => order.indexOf(i));
    books.forEach((book, i) => { book.inert = slot[i] < 0; });
    slide?.stop();
    place = Math.floor((order.length - 1) / 2);
    chosen = -1;
    choose(place);
    relayout();
  }

  function setWall(on: boolean) {
    wall = on;
    root.toggleAttribute('data-open', on);
    toggle.setAttribute('aria-expanded', String(on));
    toggle.querySelector('span')!.textContent = on ? toggle.dataset.close! : toggle.dataset.open!;
    choose(chosen);
    relayout();
  }

  pills.forEach((pill) => pill.addEventListener('click', () => filter(pill.dataset.filter!)));
  toggle.addEventListener('click', () => setWall(!wall));
  arrows.forEach((button) => button.addEventListener('click', () => go(chosen + Number(button.dataset.step))));

  // Drag along the shelf; a click on a standing book pulls it out, a click on
  // the one in front follows its link.
  let drag: { x: number; place: number; front: number; t: number; lastX: number; v: number } | null = null;
  let moved = false;
  const step = () => cw * 0.63;
  stage.addEventListener('dragstart', (event) => event.preventDefault());
  stage.addEventListener('pointerdown', (event) => {
    moved = false;
    if (wall || event.button !== 0) return;
    drag = { x: event.clientX, place, front: chosen, t: event.timeStamp, lastX: event.clientX, v: 0 };
  });
  addEventListener('pointermove', (event) => {
    if (!drag) return;
    const dx = event.clientX - drag.x;
    if (!moved && Math.abs(dx) < 6) return;
    if (!moved) { moved = true; slide?.stop(); stage.setPointerCapture?.(event.pointerId); stage.toggleAttribute('data-dragging', true); }
    const dt = Math.max(1, event.timeStamp - drag.t);
    drag.v = mix(drag.v, (event.clientX - drag.lastX) / dt, 0.4);
    drag.t = event.timeStamp; drag.lastX = event.clientX;
    place = clamp(drag.place - dx / step(), -0.4, order.length - 0.6);
    choose(Math.round(place));
    paint();
  });
  const release = () => {
    if (!drag) return;
    const { v } = drag;
    drag = null;
    stage.removeAttribute('data-dragging');
    if (moved) go(Math.round(place - (v * 140) / step()), (-v * 1000) / step());
  };
  addEventListener('pointerup', release);
  addEventListener('pointercancel', release);

  links.forEach((link, i) => {
    let front = false;
    link.addEventListener('pointerdown', () => { front = wall || order[chosen] === i; });
    link.addEventListener('click', (event) => {
      const byKeyboard = event.detail === 0;
      if (moved && !byKeyboard) { event.preventDefault(); return; }
      if (!front && !byKeyboard) { event.preventDefault(); go(slot[i]); }
    });
    link.addEventListener('focus', () => { if (!wall && link.matches(':focus-visible')) go(slot[i]); });
    link.addEventListener('keydown', (event) => {
      const by = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!by || wall) return;
      event.preventDefault();
      links[order[clamp(slot[i] + by, 0, order.length - 1)]].focus({ preventScroll: true });
    });
    // The front cover leans towards the pointer (after "Tilt", Motion Primitives, MIT).
    const lean = link.querySelector<HTMLElement>('[data-lean]')!;
    link.addEventListener('pointermove', (event) => {
      if (reduce || event.pointerType !== 'mouse' || (!wall && order[chosen] !== i)) return;
      const box = link.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      lean.style.setProperty('--rx', `${(-y * 12).toFixed(2)}deg`);
      lean.style.setProperty('--ry', `${(x * 14).toFixed(2)}deg`);
      lean.style.setProperty('--gx', `${((x + 0.5) * 100).toFixed(1)}%`);
      lean.style.setProperty('--gy', `${((y + 0.5) * 100).toFixed(1)}%`);
    });
    link.addEventListener('pointerleave', () => { lean.style.setProperty('--rx', '0deg'); lean.style.setProperty('--ry', '0deg'); });
  });

  root.toggleAttribute('data-ready', true);
  measure();
  let width = W;
  const middle = books.findIndex((book) => book.hasAttribute('data-start'));
  if (reduce) { place = middle; choose(middle); relayout(true); }
  else {
    // Arrival: the shelf runs past once and stops at its middle.
    place = Math.max(0, middle - 7);
    choose(middle);
    relayout(true);
    slide = animate(place, middle, { type: 'spring', duration: 1.5, bounce: 0.08, onUpdate: (v) => { place = v; paint(); } });
  }
  new ResizeObserver(() => {
    if (stage.clientWidth === width) return;
    width = stage.clientWidth;
    measure();
    relayout(true);
  }).observe(stage);
}
