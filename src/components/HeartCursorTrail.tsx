import { useEffect, useRef } from 'react';

interface TrailHeart {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
  rotation: number;
}

const TRAIL_COLORS = ['#f43f5e', '#fb7185', '#fda4af', '#be123c', '#e879f9'];

function drawMiniHeart(ctx: CanvasRenderingContext2D, size: number) {
  ctx.beginPath();
  const top = size * 0.3;
  ctx.moveTo(0, top);
  ctx.bezierCurveTo(0, 0, -size / 2, 0, -size / 2, top);
  ctx.bezierCurveTo(-size / 2, (size + top) / 2, 0, (size + top) / 1.15, 0, size);
  ctx.bezierCurveTo(0, (size + top) / 1.15, size / 2, (size + top) / 2, size / 2, top);
  ctx.bezierCurveTo(size / 2, 0, 0, 0, 0, top);
  ctx.closePath();
  ctx.fill();
}

export function HeartCursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let lastSpawn = 0;
    const hearts: TrailHeart[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const spawnHearts = (x: number, y: number, count: number) => {
      for (let i = 0; i < count; i += 1) {
        if (hearts.length > 42) {
          hearts.shift();
        }
        hearts.push({
          x: x + (Math.random() - 0.5) * 14,
          y: y + (Math.random() - 0.5) * 14,
          vx: (Math.random() - 0.5) * 1.1,
          vy: -0.7 - Math.random() * 0.85,
          size: 7 + Math.random() * 6,
          alpha: 0.78,
          color: TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)],
          rotation: (Math.random() - 0.5) * 0.5,
        });
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const now = performance.now();
      if (now - lastSpawn < 36) return;
      lastSpawn = now;
      spawnHearts(e.clientX, e.clientY, 1);
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        spawnHearts(e.clientX, e.clientY, 3);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = hearts.length - 1; i >= 0; i -= 1) {
        const h = hearts[i];
        h.x += h.vx;
        h.y += h.vy;
        h.alpha -= 0.022;
        h.size *= 0.992;

        if (h.alpha <= 0.02) {
          hearts.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = h.alpha;
        ctx.translate(h.x, h.y);
        ctx.rotate(h.rotation);
        ctx.fillStyle = h.color;
        ctx.translate(0, -h.size / 2);
        drawMiniHeart(ctx, h.size);
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-50"
      aria-hidden="true"
    />
  );
}
