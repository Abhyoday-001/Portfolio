import { useEffect, useRef } from 'react';

type Particle = { x: number; y: number; ox: number; oy: number; vx: number; vy: number; dx: number; dy: number; color: string; size: number; delay: number };

export default function ParticlePortrait({ enabled }: { enabled: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !enabled || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const context = canvas.getContext('2d');
    if (!context) return;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const image = new Image();
    let particles: Particle[] = [];
    let frame = 0;
    let visible = false;
    let disposed = false;
    let width = 0, height = 0;
    let last = 0;
    let formationStart = 0;
    let forming = false;
    let scrollProgress = 0;
    const pointer = { x: -1000, y: -1000 };
    const goldHex = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim().replace('#', '');
    const gold = [0, 2, 4].map(i => parseInt(goldHex.slice(i, i + 2), 16));
    function draw(time: number) {
      frame = 0;
      if (!context || !canvas || disposed) return;
      const dt = Math.min((time - last) / 16.67 || 1, 2); last = time;
      const elapsed = time - formationStart;
      context.clearRect(0, 0, width, height);
      context.globalAlpha = 1 - scrollProgress * .88;
      let moving = false;
      for (const p of particles) {
        if (forming) {
          const t = Math.max(0, Math.min(1, (elapsed - p.delay) / 1900));
          const eased = 1 - Math.pow(1 - t, 3);
          p.x = p.ox + (p.vx - p.ox) * (1 - eased);
          p.y = p.oy + (p.vy - p.oy) * (1 - eased);
          context.fillStyle = p.color; context.fillRect(p.x + p.dx * scrollProgress, p.y + p.dy * scrollProgress, p.size, p.size);
          continue;
        }
        const dx = p.x - pointer.x, dy = p.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        const radius = width < 500 ? 55 : 85;
        if (distance < radius) {
          const force = (1 - distance / radius) * .42;
          p.vx += dx / (distance || 1) * force * dt;
          p.vy += dy / (distance || 1) * force * dt;
        }
        p.vx = (p.vx + (p.ox - p.x) * .04 * dt) * Math.pow(.86, dt);
        p.vy = (p.vy + (p.oy - p.y) * .04 * dt) * Math.pow(.86, dt);
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (Math.abs(p.vx) + Math.abs(p.vy) > .01) moving = true;
        context.fillStyle = p.color;
        context.fillRect(p.x + p.dx * scrollProgress, p.y + p.dy * scrollProgress, p.size, p.size);
      }
      context.globalAlpha = 1;
      if (forming && elapsed >= 2500) { forming = false; for (const p of particles) { p.x = p.ox; p.y = p.oy; p.vx = 0; p.vy = 0; } }
      if (visible && !document.hidden && !media.matches && (forming || moving || pointer.x > 0)) frame = requestAnimationFrame(draw);
    }
    function wake() { if (!frame && visible && !document.hidden && !media.matches && particles.length) { last = performance.now(); frame = requestAnimationFrame(draw); } }
    function sample() {
      if (!canvas || !context || !image.complete || !image.naturalWidth || disposed) return;
      width = canvas.clientWidth; height = canvas.clientHeight;
      const dpr = Math.min(devicePixelRatio, 2);
      canvas.width = width * dpr; canvas.height = height * dpr;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const buffer = document.createElement('canvas'); buffer.width = Math.ceil(width); buffer.height = Math.ceil(height);
      const ctx = buffer.getContext('2d', { willReadFrequently: true }); if (!ctx) return;
      const scale = Math.min(width / image.width, height / image.height);
      ctx.drawImage(image, (width - image.width * scale) / 2, height - image.height * scale, image.width * scale, image.height * scale);
      const pixels = ctx.getImageData(0, 0, buffer.width, buffer.height).data;
      const step = width < 500 ? 3.2 : 2.7;
      particles = [];
      const scatterX = width * .55, scatterY = height * .45;
      for (let y = 0; y < height; y += step) for (let x = 0; x < width; x += step) {
        const i = (Math.floor(y) * buffer.width + Math.floor(x)) * 4;
        const alpha = pixels[i + 3] / 255 * Math.min(1, (height - y) / (height * .48));
        const lum = pixels[i] * .2126 + pixels[i + 1] * .7152 + pixels[i + 2] * .0722;
        if (alpha < .08 || lum < 12) continue;
        const rim = Math.min(1, Math.max(0, (pixels[i] - pixels[i + 2]) / 85));
        const rgb = gold.map(g => Math.round(lum * (1 - rim) + g * rim));
        particles.push({ x, y, ox: x, oy: y, vx: x + (Math.random() - .5) * scatterX, vy: y + (Math.random() - .5) * scatterY, dx: (Math.random() - .5) * width * .7, dy: -(0.15 + Math.random() * .75) * height, delay: Math.random() * 480, color: `rgba(${rgb.join(',')},${alpha})`, size: step * (.48 + lum / 650) });
      }
      forming = true; formationStart = performance.now();
      if (visible) wake();
    }
    const target = canvas.closest('section') || canvas;
    const move = (e: PointerEvent) => { const rect = canvas.getBoundingClientRect(); pointer.x = e.clientX - rect.left; pointer.y = e.clientY - rect.top; wake(); };
    const leave = () => { pointer.x = -1000; pointer.y = -1000; wake(); };
    const scroll = (event: Event) => { scrollProgress = (event as CustomEvent<number>).detail; wake(); };
    const visibility = () => { if (document.hidden) { cancelAnimationFrame(frame); frame = 0; } else wake(); };
    const reduced = () => { if (media.matches) { cancelAnimationFrame(frame); frame = 0; } else { forming = false; wake(); } };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) wake(); else { cancelAnimationFrame(frame); frame = 0; } });
    observer.observe(canvas);
    const resize = new ResizeObserver(sample); resize.observe(canvas);
    target.addEventListener('pointermove', move as EventListener, { passive: true });
    target.addEventListener('pointerleave', leave); target.addEventListener('pointerup', leave);
    document.addEventListener('visibilitychange', visibility); media.addEventListener('change', reduced);
    window.addEventListener('portrait-scroll', scroll);
    image.onload = sample; image.src = '/images/hero-portrait.png';
    return () => { disposed = true; cancelAnimationFrame(frame); observer.disconnect(); resize.disconnect(); target.removeEventListener('pointermove', move as EventListener); target.removeEventListener('pointerleave', leave); target.removeEventListener('pointerup', leave); document.removeEventListener('visibilitychange', visibility); media.removeEventListener('change', reduced); window.removeEventListener('portrait-scroll', scroll); };
  }, [enabled]);
  return <div className="portrait-wrap"><img src="/images/hero-portrait.png" alt="Portrait of Abhyoday Kumar" style={{ display: enabled && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'none' : undefined }} /><canvas ref={canvasRef} aria-hidden="true" /></div>;
}
