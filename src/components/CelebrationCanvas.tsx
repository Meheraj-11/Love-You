import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  color: string;
  kind: 'heart' | 'confetti';
  alpha: number;
  gravity: number;
  wobble: number;
  wobbleSpeed: number;
}

const PALETTE = ['#be123c', '#f43f5e', '#fb7185', '#fda4af', '#f9a8d4', '#ddd6fe', '#fbbf24'];

function drawHeart(ctx: CanvasRenderingContext2D, size: number) {
  ctx.beginPath();
  const topCurveHeight = size * 0.3;
  ctx.moveTo(0, topCurveHeight);
  ctx.bezierCurveTo(0, 0, -size / 2, 0, -size / 2, topCurveHeight);
  ctx.bezierCurveTo(-size / 2, (size + topCurveHeight) / 2, 0, (size + topCurveHeight) / 1.15, 0, size);
  ctx.bezierCurveTo(
    0,
    (size + topCurveHeight) / 1.15,
    size / 2,
    (size + topCurveHeight) / 2,
    size / 2,
    topCurveHeight,
  );
  ctx.bezierCurveTo(size / 2, 0, 0, 0, 0, topCurveHeight);
  ctx.closePath();
  ctx.fill();
}

export function CelebrationCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const updateCanvasSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);

    const particles: Particle[] = [];

    // Initial celebratory heart & confetti explosion from center
    const burstCount = Math.min(110, Math.max(65, Math.floor(width / 10)));
    for (let i = 0; i < burstCount; i++) {
      const angle = (Math.PI * 2 * i) / burstCount + (Math.random() - 0.5) * 0.35;
      const speed = 3.2 + Math.random() * 8.5;
      particles.push({
        x: width / 2,
        y: height * 0.42,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.5,
        size: 8 + Math.random() * 11,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.12,
        color: PALETTE[i % PALETTE.length],
        kind: i % 2 === 0 ? 'heart' : 'confetti',
        alpha: 0.95,
        gravity: 0.11 + Math.random() * 0.05,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.04 + Math.random() * 0.04,
      });
    }

    // Gentle falling heart & shimmer stream
    let frameCount = 0;

    const render = () => {
      frameCount += 1;
      ctx.clearRect(0, 0, width, height);

      if (frameCount % 9 === 0 && particles.length < 150) {
        particles.push({
          x: Math.random() * width,
          y: -20,
          vx: (Math.random() - 0.5) * 1.1,
          vy: 1.4 + Math.random() * 2.1,
          size: 9 + Math.random() * 9,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.05,
          color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
          kind: Math.random() > 0.35 ? 'heart' : 'confetti',
          alpha: 0.82,
          gravity: 0.01,
          wobble: Math.random() * Math.PI * 2,
          wobbleSpeed: 0.03,
        });
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.wobble += p.wobbleSpeed;
        p.vy += p.gravity;
        p.vx *= 0.992;
        p.x += p.vx + Math.sin(p.wobble) * 0.55;
        p.y += p.vy;
        p.rotation += p.vRot;

        if (p.y > height + 40) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.kind === 'heart') {
          ctx.translate(0, -p.size / 2);
          drawHeart(ctx, p.size);
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.52);
        }

        ctx.restore();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', updateCanvasSize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-20"
      aria-hidden="true"
    />
  );
}
