const HIDE_DELAY = 900;
const EDGE = 20;
const MIN_LENGTH = 40;

const root = document.documentElement;
const bar = document.querySelector<HTMLElement>('[data-scroll-indicator]');

if (bar) {
  let hideTimer = 0;
  let nearEdge = false;
  let drag: { pointerY: number; scrollY: number } | null = null;

  const metrics = () => {
    const view = root.clientHeight;
    const range = root.scrollHeight - view;
    const length = Math.max(MIN_LENGTH, (view * view) / root.scrollHeight);
    return { range, length, travel: view - length };
  };

  const hideSoon = () => {
    window.clearTimeout(hideTimer);
    hideTimer = window.setTimeout(() => {
      if (!drag && !nearEdge) bar.classList.remove('is-visible');
    }, HIDE_DELAY);
  };

  const show = () => {
    const { range, length, travel } = metrics();
    if (range <= 0) {
      bar.classList.remove('is-visible');
      return;
    }
    const progress = Math.min(1, Math.max(0, window.scrollY / range));
    bar.style.height = `${length}px`;
    bar.style.transform = `translateY(${progress * travel}px)`;
    bar.classList.add('is-visible');
    hideSoon();
  };

  window.addEventListener('scroll', show, { passive: true });

  document.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    const near = event.clientX >= window.innerWidth - EDGE;
    if (near && !nearEdge) show();
    if (!near && nearEdge) hideSoon();
    nearEdge = near;
  }, { passive: true });

  root.addEventListener('pointerleave', () => {
    nearEdge = false;
    hideSoon();
  });

  bar.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    drag = { pointerY: event.clientY, scrollY: window.scrollY };
    bar.setPointerCapture(event.pointerId);
    bar.classList.add('is-dragging');
  });
  bar.addEventListener('pointermove', (event) => {
    if (!drag) return;
    const { range, travel } = metrics();
    if (travel <= 0) return;
    const top = drag.scrollY + ((event.clientY - drag.pointerY) / travel) * range;
    window.scrollTo({ top, behavior: 'instant' });
  });
  bar.addEventListener('lostpointercapture', () => {
    drag = null;
    bar.classList.remove('is-dragging');
    hideSoon();
  });
}
