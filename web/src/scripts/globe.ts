// A dotted globe on canvas: it turns to the Group's offices when it comes into
// view and can be dragged. The globe idea is Aceternity UI's and cobe's; this one
// draws the site's own map data without WebGL.
import { animate } from 'motion';

const canvas = document.querySelector<HTMLCanvasElement>('[data-globe]');
const rad = Math.PI / 180;

if (canvas) {
  const context = canvas.getContext('2d')!;
  const dots: number[] = JSON.parse(canvas.dataset.globe!);
  const offices: { name: string; lon: number; lat: number; side: number }[] = JSON.parse(canvas.dataset.offices!);
  const labels = [...canvas.parentElement!.querySelectorAll<HTMLElement>('[data-office]')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const points = Array.from({ length: dots.length / 2 }, (_, i) => {
    const lon = dots[i * 2] * rad, lat = dots[i * 2 + 1] * rad;
    return [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)];
  });
  const HOME = { lon: 104, lat: 20 };
  const view = { lon: reduce ? HOME.lon : HOME.lon - 150, lat: HOME.lat, pulse: 0 };
  let size = 0, ratio = 1, visible = false, arrived = reduce, frame = 0;
  let motion: { stop(): void } | undefined;
  const style = getComputedStyle(canvas);

  const project = (p: number[]) => {
    const a = -view.lon * rad, b = view.lat * rad;
    const x = p[0] * Math.cos(a) + p[2] * Math.sin(a);
    const z0 = -p[0] * Math.sin(a) + p[2] * Math.cos(a);
    return { x, y: p[1] * Math.cos(b) - z0 * Math.sin(b), z: p[1] * Math.sin(b) + z0 * Math.cos(b) };
  };

  function draw() {
    const r = size * 0.48, c = size / 2;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, size, size);
    context.beginPath();
    context.arc(c, c, r, 0, Math.PI * 2);
    context.fillStyle = style.getPropertyValue('--globe-sea');
    context.fill();
    context.fillStyle = style.getPropertyValue('--globe-land');
    for (const point of points) {
      const p = project(point);
      if (p.z < 0.02) continue;
      context.globalAlpha = 0.25 + p.z * 0.75;
      context.beginPath();
      context.arc(c + p.x * r, c - p.y * r, size * 0.0042 * (0.5 + p.z * 0.6), 0, Math.PI * 2);
      context.fill();
    }
    offices.forEach((office, i) => {
      const lon = office.lon * rad, lat = office.lat * rad;
      const p = project([Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)]);
      const show = Math.max(0, Math.min(1, p.z * 3));
      const x = c + p.x * r, y = c - p.y * r;
      const accent = style.getPropertyValue('--globe-mark');
      const wave = (view.pulse + i * 0.5) % 1;
      if (!reduce) {
        context.globalAlpha = show * (1 - wave) * 0.7;
        context.strokeStyle = accent; context.lineWidth = 1.5;
        context.beginPath(); context.arc(x, y, size * (0.01 + wave * 0.045), 0, Math.PI * 2); context.stroke();
      }
      context.globalAlpha = show;
      context.fillStyle = accent;
      context.beginPath(); context.arc(x, y, size * 0.0105, 0, Math.PI * 2); context.fill();
      const label = labels[i];
      label.style.opacity = String(show);
      label.style.transform = `translate(${(x + size * 0.03).toFixed(1)}px, ${(y + office.side * size * 0.035).toFixed(1)}px) translateY(-50%)`;
    });
    context.globalAlpha = 1;
  }
  const loop = (time: number) => { view.pulse = (time / 2600) % 1; draw(); frame = visible && !reduce ? requestAnimationFrame(loop) : 0; };

  const turn = (to: { lon: number; lat: number }, duration: number) => {
    motion?.stop();
    const from = { ...view };
    if (reduce) { Object.assign(view, to); draw(); return; }
    motion = animate(0, 1, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: (k) => { view.lon = from.lon + (to.lon - from.lon) * k; view.lat = from.lat + (to.lat - from.lat) * k; } });
  };

  let grab: { x: number; y: number; lon: number; lat: number } | null = null;
  canvas.addEventListener('pointerdown', (event) => { motion?.stop(); grab = { x: event.clientX, y: event.clientY, lon: view.lon, lat: view.lat }; canvas.setPointerCapture(event.pointerId); });
  canvas.addEventListener('pointermove', (event) => {
    if (!grab) return;
    view.lon = grab.lon - ((event.clientX - grab.x) / size) * 150;
    view.lat = Math.max(-50, Math.min(60, grab.lat + ((event.clientY - grab.y) / size) * 110));
    if (reduce) draw();
  });
  const drop = () => { grab = null; };
  canvas.addEventListener('pointerup', drop);
  canvas.addEventListener('pointercancel', drop);

  new ResizeObserver(() => {
    size = canvas.clientWidth;
    ratio = Math.min(2, devicePixelRatio);
    canvas.width = canvas.height = size * ratio;
    draw();
  }).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !frame && !reduce) frame = requestAnimationFrame(loop);
    if (entry.intersectionRatio > 0.3 && !arrived) { arrived = true; turn(HOME, 2.4); }
  }, { threshold: [0, 0.35] }).observe(canvas);
}
