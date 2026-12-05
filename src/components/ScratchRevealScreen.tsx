import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';

interface ScratchRevealScreenProps {
  onContinue: () => void;
}

interface BurstHeart {
  id: number;
  x: number;
  y: number;
  scale: number;
  rotate: number;
  emoji: string;
}

const REVEAL_THRESHOLD = 0.55; // 55% scratched triggers automatic full reveal

const AMBIENT_CARD_HEARTS = [
  { top: '-12px', left: '10%', delay: 0, symbol: '💗' },
  { top: '20%', right: '-14px', delay: 0.35, symbol: '💖' },
  { bottom: '18%', left: '-14px', delay: 0.7, symbol: '💕' },
  { bottom: '-12px', right: '12%', delay: 0.2, symbol: '✨' },
];

function drawCanvasHeart(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  color: string,
  alpha: number,
) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.translate(cx, cy - size * 0.35);
  ctx.beginPath();
  const top = size * 0.3;
  ctx.moveTo(0, top);
  ctx.bezierCurveTo(0, 0, -size / 2, 0, -size / 2, top);
  ctx.bezierCurveTo(-size / 2, (size + top) / 2, 0, (size + top) / 1.15, 0, size);
  ctx.bezierCurveTo(0, (size + top) / 1.15, size / 2, (size + top) / 2, size / 2, top);
  ctx.bezierCurveTo(size / 2, 0, 0, 0, 0, top);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let currentLine = '';

  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) {
    lines.push(currentLine);
  }
  return lines;
}

export function ScratchRevealScreen({ onContinue }: ScratchRevealScreenProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const lastCheckTimeRef = useRef(0);
  const lastSizeRef = useRef<{ w: number; h: number }>({ w: 0, h: 0 });
  const unlockedRef = useRef(false);

  const [isCoverPainted, setIsCoverPainted] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [scratchProgress, setScratchProgress] = useState(0);
  const [burstHearts, setBurstHearts] = useState<BurstHeart[]>([]);

  const paintScratchLayer = useCallback((width: number, height: number) => {
    const canvas = canvasRef.current;
    if (!canvas || width <= 0 || height <= 0) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';

    // Opaque pink, rose & lavender metallic scratch gradient
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#f9a8d4');
    gradient.addColorStop(0.38, '#fb7185');
    gradient.addColorStop(0.72, '#f472b6');
    gradient.addColorStop(1, '#c084fc');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Subtle shimmer diagonal ribbons
    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
    for (let x = -height; x < width + height; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 18, 0);
      ctx.lineTo(x - height * 0.45 + 18, height);
      ctx.lineTo(x - height * 0.45, height);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Decorative mini hearts across the scratch cover
    const heartCoords = [
      { x: width * 0.12, y: height * 0.24, s: 13 },
      { x: width * 0.88, y: height * 0.22, s: 14 },
      { x: width * 0.15, y: height * 0.78, s: 12 },
      { x: width * 0.85, y: height * 0.78, s: 15 },
      { x: width * 0.5, y: height * 0.18, s: 10 },
    ];
    for (const h of heartCoords) {
      drawCanvasHeart(ctx, h.x, h.y, h.s, '#fff1f2', 0.45);
    }

    // Crisp scratch prompt label on top of the cover
    ctx.save();
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = 'rgba(136, 19, 55, 0.28)';
    ctx.shadowBlur = 8;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const fontSize = width < 320 ? 15 : 17;
    ctx.font = `600 ${fontSize}px "Plus Jakarta Sans", system-ui, sans-serif`;

    const lines = wrapCanvasText(
      ctx,
      'Scratch Here to Reveal Your Surprise ✨',
      Math.max(180, width - 48),
    );
    const lineHeight = fontSize * 1.4;
    const totalHeight = lines.length * lineHeight;
    const startY = height / 2 - totalHeight / 2 + lineHeight / 2;

    lines.forEach((line, idx) => {
      ctx.fillText(line, width / 2, startY + idx * lineHeight);
    });
    ctx.restore();

    lastSizeRef.current = { w: width, h: height };
    setIsCoverPainted(true);
  }, []);

  const triggerUnlockCelebration = useCallback(() => {
    if (unlockedRef.current) return;
    unlockedRef.current = true;
    setIsUnlocked(true);
    setScratchProgress(100);

    const emojis = ['❤️', '💖', '💗', '✨', '💕', '🌹'];
    const burst: BurstHeart[] = Array.from({ length: 14 }, (_, idx) => {
      const angle = (Math.PI * 2 * idx) / 14;
      const distance = 65 + (idx % 3) * 28;
      return {
        id: Date.now() + idx,
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance - 18,
        scale: 0.85 + (idx % 3) * 0.25,
        rotate: (idx % 2 === 0 ? 1 : -1) * (10 + idx * 4),
        emoji: emojis[idx % emojis.length],
      };
    });
    setBurstHearts(burst);
  }, []);

  const measureScratchedRatio = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || unlockedRef.current) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx || canvas.width === 0 || canvas.height === 0) return;

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;

    let cleared = 0;
    let sampled = 0;
    // Sample every 4th pixel for smooth 60fps performance
    const step = 16;
    for (let i = 3; i < data.length; i += step) {
      sampled += 1;
      if (data[i] < 128) {
        cleared += 1;
      }
    }

    const ratio = sampled > 0 ? cleared / sampled : 0;
    setScratchProgress(Math.min(100, Math.round((ratio / REVEAL_THRESHOLD) * 100)));

    if (ratio >= REVEAL_THRESHOLD) {
      triggerUnlockCelebration();
    }
  }, [triggerUnlockCelebration]);

  // Setup ResizeObserver for responsive canvas sizing
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleResize = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);
      if (w <= 0 || h <= 0) return;

      if (unlockedRef.current) return;

      const sizeChanged =
        Math.abs(w - lastSizeRef.current.w) > 4 ||
        Math.abs(h - lastSizeRef.current.h) > 4;

      if (sizeChanged || lastSizeRef.current.w === 0) {
        paintScratchLayer(w, h);
      }
    };

    handleResize();

    const observer = new ResizeObserver(handleResize);
    observer.observe(container);

    return () => {
      observer.disconnect();
    };
  }, [paintScratchLayer]);

  const getLocalCoords = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  const eraseAt = (x: number, y: number, prevPoint: { x: number; y: number } | null) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const brushRadius = 22;
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = brushRadius * 2;

    ctx.beginPath();
    if (prevPoint) {
      ctx.moveTo(prevPoint.x, prevPoint.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.arc(x, y, brushRadius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (unlockedRef.current) return;
    e.preventDefault();
    const canvas = canvasRef.current;
    if (canvas && !canvas.hasPointerCapture(e.pointerId)) {
      canvas.setPointerCapture(e.pointerId);
    }

    isDrawingRef.current = true;
    const pt = getLocalCoords(e.clientX, e.clientY);
    lastPointRef.current = pt;
    eraseAt(pt.x, pt.y, null);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || unlockedRef.current) return;
    e.preventDefault();

    const pt = getLocalCoords(e.clientX, e.clientY);
    eraseAt(pt.x, pt.y, lastPointRef.current);
    lastPointRef.current = pt;

    const now = performance.now();
    if (now - lastCheckTimeRef.current > 110) {
      lastCheckTimeRef.current = now;
      measureScratchedRatio();
    }
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;

    const canvas = canvasRef.current;
    if (canvas && canvas.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId);
    }

    measureScratchedRatio();
  };

  const handleResetScratch = () => {
    const container = containerRef.current;
    if (!container) return;

    unlockedRef.current = false;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    setIsUnlocked(false);
    setScratchProgress(0);
    setBurstHearts([]);
    setIsCoverPainted(false);

    const rect = container.getBoundingClientRect();
    paintScratchLayer(Math.round(rect.width), Math.round(rect.height));
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 22, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -18, scale: 0.96 }}
      transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
      className="glass-romantic-card relative w-full max-w-xl rounded-3xl px-5 py-8 text-center sm:px-10 sm:py-11"
    >
      {/* Floating heart decorations around outer card */}
      {AMBIENT_CARD_HEARTS.map((item, idx) => (
        <motion.span
          key={idx}
          animate={{ y: [0, -7, 0], opacity: [0.65, 1, 0.65] }}
          transition={{
            duration: 3.1,
            repeat: Infinity,
            delay: item.delay,
            ease: 'easeInOut',
          }}
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
            bottom: item.bottom,
          }}
          className="pointer-events-none absolute z-20 text-base select-none sm:text-lg"
          aria-hidden="true"
        >
          {item.symbol}
        </motion.span>
      ))}

      {/* CSS-Created Gift Illustration */}
      <div className="animate-float-gentle relative mx-auto mb-5 flex h-16 w-16 items-center justify-center" aria-hidden="true">
        <div className="absolute inset-0 rounded-full bg-rose-300/35 blur-xl" />
        <div className="relative flex flex-col items-center">
          {/* Ribbon Bow */}
          <div className="relative z-10 flex items-end justify-center">
            <span className="h-3.5 w-4 -rotate-12 rounded-full border-2 border-[#be123c] bg-rose-300/80" />
            <span className="z-10 -mx-1 h-2.5 w-2.5 rounded-full bg-[#be123c]" />
            <span className="h-3.5 w-4 rotate-12 rounded-full border-2 border-[#be123c] bg-rose-300/80" />
          </div>
          {/* Gift Lid */}
          <div className="relative z-10 -mt-0.5 h-3 w-12 rounded-md bg-gradient-to-r from-[#fb7185] via-[#f43f5e] to-[#e879f9] shadow-sm">
            <span className="absolute inset-y-0 left-1/2 w-2.5 -translate-x-1/2 bg-[#be123c]" />
          </div>
          {/* Gift Box Body */}
          <div className="relative h-8 w-10 rounded-b-lg bg-gradient-to-b from-[#fda4af] to-[#f472b6] shadow-md">
            <span className="absolute inset-y-0 left-1/2 w-2.5 -translate-x-1/2 bg-[#be123c]" />
          </div>
        </div>
      </div>

      <h1 className="font-display mx-auto max-w-md text-[clamp(2rem,4.6vw,3.15rem)] leading-[1.12] font-semibold tracking-tight text-[#381524]">
        One More Little Surprise ❤️
      </h1>

      <p className="font-body mx-auto mt-2.5 max-w-sm text-sm leading-relaxed text-[#74495b] sm:text-base">
        Scratch the card to discover something special...
      </p>

      {/* Scratch Card Area with Soft Glowing Border (single clean surface) */}
      <div className="mx-auto mt-6 w-full max-w-md">
        <div className="mb-2.5 flex items-center justify-between px-1">
          <span className="text-xs font-medium tabular-nums text-[#74495b]">
            {isUnlocked ? '100% revealed ✨' : `${scratchProgress}% revealed`}
          </span>

          <button
            type="button"
            onClick={handleResetScratch}
            aria-label="Reset scratch card"
            title="Reset scratch card"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-rose-200/80 bg-white/85 text-[#74495b] shadow-xs transition-all duration-200 hover:-rotate-45 hover:border-rose-300 hover:text-[#be123c] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#be123c]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div
          ref={containerRef}
          className="relative h-44 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#fff5f8] via-[#fdf2f8] to-[#f5f3ff] ring-2 ring-rose-300/65 shadow-[0_14px_38px_-10px_rgba(225,29,72,0.32)] sm:h-48"
        >
          {/* Hidden Romantic Message (invisible until canvas cover is painted & scratched) */}
          <div
            className={`flex h-full w-full flex-col items-center justify-center px-5 py-4 text-center transition-opacity duration-200 ${
              isCoverPainted || isUnlocked ? 'opacity-100' : 'opacity-0'
            }`}
            aria-hidden={!isUnlocked}
          >
            <motion.p
              initial={false}
              animate={isUnlocked ? { scale: [0.94, 1.03, 1] } : { scale: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[21px] leading-snug font-semibold text-[#381524] sm:text-2xl"
            >
              You are someone truly special. Never forget how wonderful you are! ❤️
            </motion.p>
          </div>

          {/* Celebration Burst Hearts on Unlock */}
          <AnimatePresence>
            {isUnlocked &&
              burstHearts.map((heart) => (
                <motion.span
                  key={heart.id}
                  initial={{ opacity: 0.95, x: 0, y: 0, scale: 0.4 }}
                  animate={{
                    opacity: 0,
                    x: heart.x,
                    y: heart.y,
                    scale: heart.scale,
                    rotate: heart.rotate,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                  className="pointer-events-none absolute top-1/2 left-1/2 z-30 -translate-x-1/2 -translate-y-1/2 text-lg select-none"
                  aria-hidden="true"
                >
                  {heart.emoji}
                </motion.span>
              ))}
          </AnimatePresence>

          {/* HTML5 Canvas Scratch Layer */}
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            className={`absolute inset-0 z-20 h-full w-full touch-none select-none transition-opacity duration-500 ${
              isUnlocked ? 'pointer-events-none opacity-0' : 'opacity-100'
            }`}
            aria-label="Scratchable romantic surprise card"
          />
        </div>
      </div>

      {/* Subtle Instruction */}
      <p className="font-body mt-3.5 text-xs text-[#74495b]/90 sm:text-sm">
        Use your finger or mouse to scratch the card.
      </p>

      {/* Unlocked Celebration Status & Continue Button */}
      <AnimatePresence>
        {isUnlocked && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 flex flex-col items-center gap-3"
          >
            <p className="font-display text-xl font-semibold text-[#be123c] sm:text-2xl">
              Surprise Unlocked! ❤️
            </p>
            <button
              type="button"
              onClick={onContinue}
              className="btn-romantic-glow inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#e11d48] via-[#f43f5e] to-[#be123c] px-8 py-3.5 text-base font-semibold whitespace-nowrap text-white shadow-[0_14px_30px_-8px_rgba(225,29,72,0.52)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-6px_rgba(225,29,72,0.64)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#be123c]"
            >
              <span>Continue My Surprise →</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
