// One highlight that springs from link to link under the pointer or focus.
// After "Animated Background" in Motion Primitives (MIT, Julien Thibeaut),
// rebuilt on Motion's plain-JS API because this site ships no React.
//   data-glide="hover"   follows the pointer and fades out when it leaves
//   data-glide="active"  rests on the item with aria-pressed or aria-current "true"
import { animate } from 'motion';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll<HTMLElement>('[data-glide]').forEach((group) => {
  const items = [...group.querySelectorAll<HTMLElement>('[data-glide-item]')];
  if (!items.length) return;
  const light = document.createElement(group.matches('ul, ol') ? 'li' : 'span');
  light.className = 'glide';
  light.setAttribute('aria-hidden', 'true');
  light.setAttribute('role', 'presentation');
  group.append(light);
  let shown = false;

  const moveTo = (item: HTMLElement, instant = false) => {
    const origin = (light.offsetParent ?? document.body).getBoundingClientRect();
    const box = item.getBoundingClientRect();
    const to = { x: box.left - origin.left, y: box.top - origin.top, width: box.width, height: box.height };
    if (reduce || instant || !shown) {
      animate(light, to, { duration: 0 });
      animate(light, { opacity: 1 }, { duration: reduce ? 0 : 0.2 });
    } else {
      animate(light, { ...to, opacity: 1 }, { type: 'spring', stiffness: 420, damping: 36 });
    }
    shown = true;
  };

  if (group.dataset.glide === 'active') {
    const rest = (instant = false) => {
      const on = items.find((item) => item.getAttribute('aria-pressed') === 'true' || item.getAttribute('aria-current') === 'true');
      if (on) moveTo(on, instant);
    };
    new MutationObserver(() => rest()).observe(group, { subtree: true, attributeFilter: ['aria-pressed', 'aria-current'] });
    new ResizeObserver(() => rest(true)).observe(group);
    return;
  }

  const hide = () => { shown = false; animate(light, { opacity: 0 }, { duration: reduce ? 0 : 0.2 }); };
  for (const item of items) {
    item.addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse') moveTo(item); });
    item.addEventListener('focusin', () => { if (item.matches(':focus-visible, :has(:focus-visible)')) moveTo(item); });
  }
  group.addEventListener('pointerleave', hide);
  group.addEventListener('focusout', (event) => { if (!group.contains(event.relatedTarget as Node)) hide(); });
});
