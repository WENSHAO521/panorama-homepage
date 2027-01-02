// Small shared effects for the inner pages.
// After components in Motion Primitives (MIT) and React Bits (MIT + Commons
// Clause), rebuilt in plain JS because this site ships no React.
import { animate } from 'motion';

export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Runs `change`, then lets every item glide from its old place to its new one. */
export function reflow(items: HTMLElement[], change: () => void) {
  if (reduced) { change(); return; }
  const before = items.map((item) => (item.offsetParent ? item.getBoundingClientRect() : null));
  change();
  items.forEach((item, i) => {
    if (!item.offsetParent) return;
    const now = item.getBoundingClientRect();
    const was = before[i];
    // Off-screen moves cost frames and show nothing.
    if (now.top > innerHeight * 1.5 || now.bottom < -innerHeight / 2) return;
    if (!was) animate(item, { opacity: [0, 1], scale: [0.9, 1] }, { duration: 0.35 });
    else if (was.left !== now.left || was.top !== now.top) animate(item, { x: [was.left - now.left, 0], y: [was.top - now.top, 0] }, { type: 'spring', stiffness: 260, damping: 30 });
  });
}

// Pointer light: .fx-spot reads --mx and --my.
document.querySelectorAll<HTMLElement>('.fx-spot').forEach((el) => {
  el.addEventListener('pointermove', (event) => {
    const box = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${event.clientX - box.left}px`);
    el.style.setProperty('--my', `${event.clientY - box.top}px`);
  });
});

// Tilt: the element leans towards the pointer and springs back.
if (!reduced && matchMedia('(hover: hover)').matches) {
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
    const most = Number(el.dataset.tilt) || 10;
    el.addEventListener('pointermove', (event) => {
      const box = el.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      animate(el, { rotateY: x * most * 2, rotateX: y * -most * 2, scale: 1.03, transformPerspective: 900 }, { type: 'spring', stiffness: 300, damping: 26 });
    });
    el.addEventListener('pointerleave', () => animate(el, { rotateY: 0, rotateX: 0, scale: 1 }, { type: 'spring', stiffness: 220, damping: 18 }));
  });
}

/** Marks the block in view: calls `on` with the id or index of the current one. */
export function watchCurrent(blocks: HTMLElement[], on: (block: HTMLElement) => void, margin = '-35% 0px -60% 0px') {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) if (entry.isIntersecting) on(entry.target as HTMLElement);
  }, { rootMargin: margin });
  blocks.forEach((block) => observer.observe(block));
}
