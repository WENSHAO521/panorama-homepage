// Live line drawings for two imprint sites: ridges that lift under the pointer
// (Ridgeline) and strings that sound when it crosses them (Threnody). After
// "Threads" and "Waves" in React Bits (MIT + Commons Clause), drawn on a 2D
// canvas because this site ships no React. The <svg> behind stays as fallback.
import { reduced } from './effects';

document.querySelectorAll<HTMLCanvasElement>('canvas[data-field]').forEach((canvas) => {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const strings = canvas.dataset.field === 'strings';
  const rows = strings ? 9 : 26;
  const energy = new Float32Array(rows);
  const style = getComputedStyle(canvas);
  const ink = style.color;
  const ground = style.backgroundColor;
  const pointer = { x: -9999, y: -9999, near: 0, over: false };
  let width = 0;
  let height = 0;
  let frame = 0;

  const draw = (ms: number) => {
    const t = ms / 1000;
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = ink;
    ctx.fillStyle = ground;
    pointer.near += ((pointer.over ? 1 : 0) - pointer.near) * 0.06;
    for (let row = 0; row < rows; row += 1) {
      const depth = row / (rows - 1);
      const base = strings ? height * (0.12 + 0.76 * depth) : height * (0.5 + 0.58 * depth);
      energy[row] *= 0.982;
      ctx.beginPath();
      for (let x = -16; x <= width + 16; x += 8) {
        const u = x / width;
        let y = base;
        if (strings) {
          const held = Math.sin(Math.PI * Math.min(1, Math.max(0, u)));
          y += held * (2 + energy[row] * 26) * Math.sin(u * Math.PI * (2 + row) + t * (1.2 + energy[row] * 22));
        } else {
          const peak = Math.exp(-(((u - 0.3 - 0.1 * depth) / 0.14) ** 2)) * 0.34 + Math.exp(-(((u - 0.74 + 0.08 * depth) / 0.1) ** 2)) * 0.24;
          const grain = Math.sin(u * 34 + row * 0.9 + t * 0.35) * 5 + Math.sin(u * 79 - row * 1.3 - t * 0.2) * 2.5;
          const lift = Math.exp(-(((x - pointer.x) / 130) ** 2) - ((base - pointer.y - 40) / 130) ** 2) * 72 * pointer.near;
          y -= peak * 0.8 * height * Math.exp(-(((depth - 0.4) / 0.38) ** 2)) + grain + lift;
        }
        if (x > -16) ctx.lineTo(x, y); else ctx.moveTo(x, y);
      }
      if (!strings) {
        // Each ridge hides the ones behind it. The closing lines run off canvas.
        ctx.lineTo(width + 16, height + 8); ctx.lineTo(-16, height + 8);
        ctx.fill();
      }
      ctx.globalAlpha = strings ? 0.45 + Math.min(0.5, energy[row]) : 0.25 + 0.6 * Math.exp(-(((depth - 0.35) / 0.35) ** 2));
      ctx.lineWidth = strings ? 1 + energy[row] * 0.8 : 1.1;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
  };

  const loop = (ms: number) => { draw(ms); frame = requestAnimationFrame(loop); };
  new ResizeObserver(() => {
    const ratio = Math.min(2, devicePixelRatio);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw(4000);
  }).observe(canvas);
  canvas.parentElement?.classList.add('has-field');
  if (reduced) return;

  new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting) frame = requestAnimationFrame(loop);
  }).observe(canvas);

  const host = canvas.parentElement ?? canvas;
  host.addEventListener('pointermove', (event) => {
    const box = canvas.getBoundingClientRect();
    const y = event.clientY - box.top;
    if (strings && pointer.over) {
      for (let row = 0; row < rows; row += 1) {
        const at = height * (0.12 + (0.76 * row) / (rows - 1));
        if ((pointer.y - at) * (y - at) <= 0) energy[row] = 1;
      }
    }
    pointer.x = event.clientX - box.left;
    pointer.y = y;
    pointer.over = true;
  });
  host.addEventListener('pointerleave', () => { pointer.over = false; });
});
